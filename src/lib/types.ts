export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
};

export type EmergencyContact = {
  id: string;
  name: string;
  phone: string;
  relation: string;
};

export type Ride = {
  id: string;
  driver: {
    name: string;
    vehicle: string;
    rating: number;
    avatarUrl: string;
  };
  pickup: string;
  destination: string;
  date: string;
  cost: number;
  status: 'completed' | 'ongoing' | 'cancelled';
  route: { lat: number; lng: number }[];
};

export type Coordinates = {
  lat: number;
  lng: number;
};
