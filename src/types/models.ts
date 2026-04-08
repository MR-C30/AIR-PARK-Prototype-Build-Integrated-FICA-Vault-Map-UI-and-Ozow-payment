export type ParkingSpot = {
  id: string;
  host_id: string;
  title: string;
  address: string;
  description: string;
  image_urls: string[];
  price_hourly: number;
  price_daily: number;
  latitude: number;
  longitude: number;
  availability_notes: string | null;
  created_at: string;
};

export type Booking = {
  id: string;
  spot_id: string;
  driver_id: string;
  start_time: string;
  end_time: string;
  total_amount: number;
  status: "confirmed" | "cancelled";
  created_at: string;
};

export type Profile = {
  id: string;
  email: string;
  role: "host" | "driver";
  created_at: string;
};
