'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin } from 'lucide-react';
import type { Coordinates } from '@/lib/types';

type RideBookingProps = {
  onPickupSelect: (coords: Coordinates) => void;
  onDestinationSelect: (coords: Coordinates) => void;
  onBookRide: () => void;
};

// A simple mock for autocomplete to demonstrate functionality
const mockAutocomplete = (input: string, callback: (coords: Coordinates) => void) => {
    if(input.toLowerCase().includes("sf")) {
        callback({ lat: 37.7749, lng: -122.4194 }); // San Francisco
    } else if (input.toLowerCase().includes("la")) {
        callback({ lat: 34.0522, lng: -118.2437 }); // Los Angeles
    }
}

export default function RideBooking({ onPickupSelect, onDestinationSelect, onBookRide }: RideBookingProps) {
  return (
    <Card className="shadow-2xl">
      <CardHeader>
        <CardTitle>Book a Ride</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pickup">Pickup Location</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="pickup" placeholder="Enter pickup location" className="pl-10" onChange={(e) => mockAutocomplete(e.target.value, onPickupSelect)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="destination">Destination</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="destination" placeholder="Enter destination" className="pl-10" onChange={(e) => mockAutocomplete(e.target.value, onDestinationSelect)} />
            </div>
          </div>
          <Button className="w-full" onClick={onBookRide}>Find Ride</Button>
        </div>
      </CardContent>
    </Card>
  );
}
