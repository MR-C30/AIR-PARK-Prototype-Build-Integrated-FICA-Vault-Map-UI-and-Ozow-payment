-- ==========================================
-- AIR PARK MVP CONTEXT (FOR AI/CURSOR)
-- ==========================================
-- 1. Profiles: Auto-created on signup via trigger.
-- 2. Role Enforcement: Host role required to list spots.
-- 3. Conflict Prevention: Uses 'btree_gist' to prevent double-bookings.
-- 4. Branding: Purple (#6B00C2) and Gold (#FFD700) logic in UI.
-- ==========================================

-- Enable specialized extensions
create extension if not exists "uuid-ossp";
create extension if not exists "btree_gist"; -- Required for double-booking prevention

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null check (role in ('host', 'driver')) default 'driver',
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

-- 2. PARKING SPOTS TABLE
create table if not exists public.parking_spots (
  id uuid primary key default uuid_generate_v4(),
  host_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  address text not null,
  description text not null,
  image_urls text[] not null default '{}',
  price_hourly numeric not null check (price_hourly >= 0),
  price_daily numeric not null check (price_daily >= 0),
  latitude double precision not null,
  longitude double precision not null,
  is_available boolean default true,
  created_at timestamptz not null default now()
);

-- 3. BOOKINGS TABLE (With Double-Booking Protection)
create table if not exists public.bookings (
  id uuid primary key default uuid_generate_v4(),
  spot_id uuid not null references public.parking_spots(id) on delete cascade,
  driver_id uuid not null references public.profiles(id) on delete cascade,
  start_time timestamptz not null,
  end_time timestamptz not null,
  total_amount numeric not null check (total_amount >= 0),
  status text not null default 'confirmed' check (status in ('confirmed','cancelled', 'completed')),
  created_at timestamptz not null default now(),
  
  -- Logic: Start must be before End
  constraint duration_check check (end_time > start_time),
  
  -- GENIUS MOVE: Exclude overlapping time ranges for the same spot
  -- This prevents two people from booking the same spot at the same time.
  exclude using gist (
    spot_id with =,
    tstzrange(start_time, end_time) with &&
  ) where (status = 'confirmed')
);

-- 4. SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.parking_spots enable row level security;
alter table public.bookings enable row level security;

-- Policies
create policy "Profiles visible to all users" on public.profiles for select using (true);
create policy "Users manage own profile" on public.profiles for update using (auth.uid() = id);

create policy "Public can view spots" on public.parking_spots for select using (true);
create policy "Hosts can manage spots" on public.parking_spots for all using (
  auth.uid() = host_id AND 
  (select role from public.profiles where id = auth.uid()) = 'host'
);

create policy "Users can book spots" on public.bookings for insert with check (
  auth.uid() = driver_id AND
  not exists (select 1 from public.parking_spots where id = spot_id and host_id = auth.uid())
);

create policy "Involved parties view bookings" on public.bookings for select using (
  auth.uid() = driver_id OR 
  exists (select 1 from public.parking_spots where id = spot_id and host_id = auth.uid())
);

-- 5. AUTO-PROFILE TRIGGER
create or replace function public.handle_new_user()
returns trigger security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, role, full_name, avatar_url)
  values (
    new.id, 
    new.email, 
    coalesce(new.raw_user_meta_data->>'role', 'driver'),
    new.raw_user_meta_data->>'full_name', 
    new.raw_user_meta_data->>'avatar_url'
  ) on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute procedure public.handle_new_user();
