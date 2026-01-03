'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Star, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { mockRideHistory, placeholderImages } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import type { RideState } from '../page';
import { useEffect, useState } from 'react';

type RideStatusProps = {
  rideState: RideState;
  onCancel: () => void;
};

export default function RideStatus({ rideState, onCancel }: RideStatusProps) {
  const driver = mockRideHistory[0].driver;
  const driverImage = placeholderImages.find(p => p.id === 'driver-avatar-1');
  const [progress, setProgress] = useState(10);
  
  useEffect(() => {
    if (rideState === 'enroute' || rideState === 'deviated') {
        const timer = setInterval(() => {
            setProgress(prev => (prev >= 90 ? 90 : prev + 10));
        }, 5000);
        return () => clearInterval(timer);
    }
     if (rideState === 'completed') {
        setProgress(100);
    }
  }, [rideState]);


  return (
    <Card className="shadow-2xl animate-in fade-in-50">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>
            {rideState === 'enroute' && 'Driver is on the way'}
            {rideState === 'deviated' && 'Route Deviation Detected!'}
            {rideState === 'completed' && 'Ride Completed'}
          </span>
          {rideState === 'deviated' && <Badge variant="destructive" className="gap-1"><AlertCircle className="h-4 w-4" />Alert</Badge>}
           {rideState === 'completed' && <Badge variant="default">Completed</Badge>}
        </CardTitle>
        <div className="text-sm text-muted-foreground">ETA: 5 minutes</div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            {driverImage && <AvatarImage src={driverImage.imageUrl} alt={driver.name} data-ai-hint={driverImage.imageHint}/>}
            <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-semibold">{driver.name}</div>
            <div className="text-sm text-muted-foreground">{driver.vehicle}</div>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
            <span className="font-semibold">{driver.rating}</span>
          </div>
        </div>
        <Progress value={progress} className={rideState === 'deviated' ? '[&>div]:bg-destructive' : ''} />
      </CardContent>
      <CardFooter>
        {rideState === 'completed' ? (
             <Button className="w-full" onClick={onCancel}>Book Another Ride</Button>
        ) : (
             <Button variant="outline" className="w-full" onClick={onCancel}>Cancel Ride</Button>
        )}
      </CardFooter>
    </Card>
  );
}
