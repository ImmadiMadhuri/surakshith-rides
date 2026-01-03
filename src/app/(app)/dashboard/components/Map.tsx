'use client';

import { Map, Marker } from '@vis.gl/react-google-maps';
import type { Coordinates } from '@/lib/types';
import { useEffect, useState } from 'react';

type MapComponentProps = {
  pickup: Coordinates | null;
  destination: Coordinates | null;
  driverLocation: Coordinates | null;
};

function RoutePolyline({ route }: { route: google.maps.LatLngLiteral[] }) {
    const [polyline, setPolyline] = useState<google.maps.Polyline | null>(null);

    useEffect(() => {
        if (window.google) {
            const p = new google.maps.Polyline({
                path: route,
                strokeColor: '#00BFFF',
                strokeOpacity: 0.8,
                strokeWeight: 5,
            });
            setPolyline(p);

            return () => {
                p.setMap(null);
            };
        }
    }, [route]);

    useEffect(() => {
        if (polyline) {
            polyline.setPath(route);
        }
    }, [route, polyline]);

    return null;
}

export default function MapComponent({ pickup, destination, driverLocation }: MapComponentProps) {
    const [route, setRoute] = useState<google.maps.LatLngLiteral[]>([]);
    
    useEffect(() => {
        if (pickup && destination && window.google) {
            const directionsService = new google.maps.DirectionsService();
            directionsService.route(
                {
                    origin: pickup,
                    destination: destination,
                    travelMode: google.maps.TravelMode.DRIVING,
                },
                (result, status) => {
                    if (status === google.maps.DirectionsStatus.OK && result) {
                        const path = result.routes[0].overview_path.map(p => ({lat: p.lat(), lng: p.lng()}));
                        setRoute(path);
                    } else {
                        console.error(`error fetching directions ${result}`);
                    }
                }
            );
        }
    }, [pickup, destination]);

  return (
    <Map
      style={{ width: '100%', height: '100%' }}
      defaultCenter={{ lat: 37.7749, lng: -122.4194 }}
      defaultZoom={12}
      gestureHandling={'greedy'}
      disableDefaultUI={true}
      mapId="surakshith_map_style"
    >
      {pickup && <Marker position={pickup} title="Pickup" />}
      {destination && <Marker position={destination} title="Destination" />}
      {driverLocation && <Marker position={driverLocation} title="Driver" icon={{
          path: window.google?.maps.SymbolPath.FORWARD_CLOSED_ARROW,
          scale: 5,
          strokeColor: '#00BFFF',
          rotation: 0
      }} />}
      {route.length > 0 && <RoutePolyline route={route} />}
    </Map>
  );
}
