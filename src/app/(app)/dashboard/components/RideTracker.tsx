'use client';

import { useEffect, useRef, useState } from 'react';
import { routeDeviationAlert } from '@/lib/actions';
import { mockPlannedRoute, mockEmergencyContacts } from '@/lib/data';
import type { Coordinates } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

type RideTrackerProps = {
  initialLocation: Coordinates;
  onLocationUpdate: (location: Coordinates) => void;
  onDeviation: () => void;
  onComplete: () => void;
};

export default function RideTracker({ initialLocation, onLocationUpdate, onDeviation, onComplete }: RideTrackerProps) {
  const [currentLocation, setCurrentLocation] = useState(initialLocation);
  const routeIndex = useRef(0);
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate movement
      let nextLat, nextLng;

      // After moving along the route for a bit, simulate a deviation
      if (routeIndex.current > 2 && routeIndex.current < 5) {
          // Deviate
          nextLat = currentLocation.lat + 0.0005; // Move slightly off-route
          nextLng = currentLocation.lng - 0.0005;
      } else if (routeIndex.current < mockPlannedRoute.length - 1) {
          // Follow route
          routeIndex.current++;
          nextLat = mockPlannedRoute[routeIndex.current].latitude;
          nextLng = mockPlannedRoute[routeIndex.current].longitude;
      } else {
        // End of ride
        onComplete();
        clearInterval(interval);
        return;
      }
      
      const newLocation = { lat: nextLat, lng: nextLng };
      setCurrentLocation(newLocation);
      onLocationUpdate(newLocation);

      // Check for deviation
      checkDeviation(newLocation.lat, newLocation.lng);
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [currentLocation, onLocationUpdate, onDeviation, onComplete]);

  const checkDeviation = async (lat: number, lng: number) => {
    try {
      const result = await routeDeviationAlert({
        plannedRoute: mockPlannedRoute,
        currentLocation: { latitude: lat, longitude: lng },
        deviationThreshold: 0.1, // 100 meters
        emergencyContact: {
            name: mockEmergencyContacts[0].name,
            phoneNumber: mockEmergencyContacts[0].phone,
        }
      });

      if (result.isDeviated) {
        onDeviation();
        toast({
          variant: 'destructive',
          title: 'Route Deviation Alert!',
          description: `Your ride has deviated ${result.deviationDistance?.toFixed(2)}km from the planned route. An alert has been sent to your emergency contact.`,
        });
      }
    } catch (error) {
      console.error('Error checking route deviation:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not check route deviation.',
      });
    }
  };

  return null; // This is a logic component, it doesn't render anything.
}
