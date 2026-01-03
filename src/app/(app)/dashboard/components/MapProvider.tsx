'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';

export function MapProvider({ children }: { children: React.ReactNode }) {
  const [apiKey, setApiKey] = useState<string | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setApiKey(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
  }, []);

  if (!isClient) {
    return null; // or a loading skeleton
  }

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-full bg-muted/50 rounded-lg border-2 border-dashed">
        <Card className="max-w-md shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="text-primary" /> Google Maps API Key Missing
            </CardTitle>
            <CardDescription>
              To enable map features, please provide a Google Maps API key.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Create a <code className="bg-muted p-1 rounded">.env.local</code> file in your project root and add:</p>
            <pre className="mt-2 p-3 bg-gray-800 text-white rounded-md text-sm overflow-x-auto">
              <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="YOUR_API_KEY"</code>
            </pre>
            <p className="mt-4 text-xs text-muted-foreground">
              You can get an API key from the Google Cloud Console. Make sure to enable the "Maps JavaScript API", "Directions API", and "Places API for Web".
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} libraries={['places', 'directions']}>
      {children}
    </APIProvider>
  );
}
