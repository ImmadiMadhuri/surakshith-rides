import type { User, Ride, EmergencyContact } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || `https://picsum.photos/seed/${id}/200/200`;

export const mockUser: User = {
  id: 'user-123',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: getImage('user-avatar-1'),
};

export const mockEmergencyContacts: EmergencyContact[] = [
  { id: 'ec-1', name: 'Jane Doe', phone: '+1-555-123-4567', relation: 'Spouse' },
  { id: 'ec-2', name: 'John Smith', phone: '+1-555-765-4321', relation: 'Friend' },
];

export const placeholderImages = PlaceHolderImages;

export const mockRideHistory: Ride[] = [
  {
    id: 'ride-001',
    driver: { name: 'Carlos Ray', vehicle: 'Toyota Prius (BC123D)', rating: 4.9, avatarUrl: getImage('driver-avatar-1') },
    pickup: '123 Main St, Anytown',
    destination: '456 Oak Ave, Anytown',
    date: '2024-07-20T10:30:00Z',
    cost: 15.75,
    status: 'completed',
    route: [
      { lat: 34.0522, lng: -118.2437 },
      { lat: 34.0525, lng: -118.2440 },
      { lat: 34.0530, lng: -118.2445 },
    ],
  },
  {
    id: 'ride-002',
    driver: { name: 'Maria Garcia', vehicle: 'Honda Civic (EF456G)', rating: 4.8, avatarUrl: getImage('driver-avatar-2') },
    pickup: '789 Pine Ln, Anytown',
    destination: '101 Maple Dr, Anytown',
    date: '2024-07-19T18:00:00Z',
    cost: 22.50,
    status: 'completed',
    route: [
      { lat: 34.0600, lng: -118.2500 },
      { lat: 34.0610, lng: -118.2550 },
      { lat: 34.0620, lng: -118.2600 },
    ],
  },
  {
    id: 'ride-003',
    driver: { name: 'Ben Carter', vehicle: 'Hyundai Elantra (HI789J)', rating: 4.7, avatarUrl: getImage('driver-avatar-3') },
    pickup: '210 Elm St, Anytown',
    destination: '321 Birch Rd, Anytown',
    date: '2024-07-18T09:15:00Z',
    cost: 12.00,
    status: 'cancelled',
    route: [],
  },
];

export const mockPlannedRoute: {latitude: number, longitude: number}[] = [
    { latitude: 37.7749, longitude: -122.4194 },
    { latitude: 37.7752, longitude: -122.4174 },
    { latitude: 37.7755, longitude: -122.4154 },
    { latitude: 37.7758, longitude: -122.4134 },
    { latitude: 37.7761, longitude: -122.4114 },
    { latitude: 37.7764, longitude: -122.4094 },
];
