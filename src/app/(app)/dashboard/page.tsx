'use client';

import { useState } from 'react';
import { MapProvider } from './components/MapProvider';
import MapComponent from './components/Map';
import RideBooking from './components/RideBooking';
import SOSButton from './components/SOSButton';
import type { Coordinates } from '@/lib/types';
import RideStatus from './components/RideStatus';
import RideTracker from './components/RideTracker';

export type RideState = 'booking' | 'enroute' | 'completed' | 'deviated';

export default function DashboardPage() {
  const [pickup, setPickup] = useState<Coordinates | null>(null);
  const [destination, setDestination] = useState<Coordinates | null>(null);
  const [rideState, setRideState] = useState<RideState>('booking');
  const [driverLocation, setDriverLocation] = useState<Coordinates | null>(null);

  const handleBooking = () => {
    // Simulate booking process
    if(pickup && destination) {
        setRideState('enroute');
        // Simulate driver starting position near pickup
        setDriverLocation({ lat: pickup.lat + 0.001, lng: pickup.lng + 0.001 });
    }
  };

  const resetRide = () => {
    setPickup(null);
    setDestination(null);
    setRideState('booking');
    setDriverLocation(null);
  };

  return (
    <div className="h-[calc(100vh-theme(spacing.24))] w-full relative">
      <MapProvider>
        <MapComponent 
            pickup={pickup} 
            destination={destination}
            driverLocation={driverLocation} 
        />
        <div className="absolute top-4 left-4 z-10 w-full max-w-sm">
          {rideState === 'booking' && (
            <RideBooking
              onPickupSelect={setPickup}
              onDestinationSelect={setDestination}
              onBookRide={handleBooking}
            />
          )}
          {(rideState === 'enroute' || rideState === 'deviated' || rideState === 'completed') && (
            <RideStatus rideState={rideState} onCancel={resetRide} />
          )}
        </div>
        <SOSButton />
        {rideState === 'enroute' && pickup && (
             <RideTracker
                initialLocation={driverLocation!}
                onLocationUpdate={setDriverLocation}
                onDeviation={() => setRideState('deviated')}
                onComplete={() => setRideState('completed')}
            />
        )}
      </MapProvider>
    </div>
  );
}
