'use server';

/**
 * @fileOverview Implements a route deviation alert flow that monitors a ride route and sends alerts if the driver deviates significantly from the planned route.
 *
 * - routeDeviationAlert - A function that initiates the route deviation monitoring and alerting process.
 * - RouteDeviationAlertInput - The input type for the routeDeviationAlert function, including route and current location data.
 * - RouteDeviationAlertOutput - The return type for the routeDeviationAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RouteDeviationAlertInputSchema = z.object({
  plannedRoute: z.array(z.object({
    latitude: z.number().describe('Latitude of the route point.'),
    longitude: z.number().describe('Longitude of the route point.'),
  })).describe('The planned route as an array of latitude and longitude coordinates.'),
  currentLocation: z.object({
    latitude: z.number().describe('Current latitude of the rider.'),
    longitude: z.number().describe('Current longitude of the rider.'),
  }).describe('The current location of the rider.'),
  deviationThreshold: z.number().default(0.1).describe('The threshold (in kilometers) for triggering a deviation alert.'),
  emergencyContact: z.object({
    name: z.string().describe('Name of the emergency contact'),
    phoneNumber: z.string().describe('Phone number of the emergency contact')
  }).describe('Emergency contact details for sending alerts.')
});
export type RouteDeviationAlertInput = z.infer<typeof RouteDeviationAlertInputSchema>;

const RouteDeviationAlertOutputSchema = z.object({
  isDeviated: z.boolean().describe('Indicates whether the rider has deviated from the planned route.'),
  alertSent: z.boolean().describe('Indicates whether an alert has been sent to the emergency contact.'),
  deviationDistance: z.number().optional().describe('The distance (in km) of the current location from the nearest point on the route, only populated when isDeviated is true.')
});
export type RouteDeviationAlertOutput = z.infer<typeof RouteDeviationAlertOutputSchema>;


export async function routeDeviationAlert(input: RouteDeviationAlertInput): Promise<RouteDeviationAlertOutput> {
  return routeDeviationAlertFlow(input);
}

// Helper function to calculate distance between two coordinates using Haversine formula
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
}

const routeDeviationAlertFlow = ai.defineFlow(
  {
    name: 'routeDeviationAlertFlow',
    inputSchema: RouteDeviationAlertInputSchema,
    outputSchema: RouteDeviationAlertOutputSchema,
  },
  async input => {
    let minDistance = Infinity;

    // Find the nearest point on the planned route to the current location
    for (const routePoint of input.plannedRoute) {
      const distance = calculateDistance(
        input.currentLocation.latitude,
        input.currentLocation.longitude,
        routePoint.latitude,
        routePoint.longitude
      );
      minDistance = Math.min(minDistance, distance);
    }

    const isDeviated = minDistance > input.deviationThreshold;
    let alertSent = false;

    if (isDeviated) {
      // Simulate sending an alert to the emergency contact
      console.log(`ALERT: Deviation detected! Distance from route: ${minDistance.toFixed(2)} km. Sending alert to ${input.emergencyContact.name} at ${input.emergencyContact.phoneNumber}`);
      alertSent = true; // In a real application, implement the SMS sending logic here
    }

    return {
      isDeviated,
      alertSent,
      deviationDistance: isDeviated ? minDistance : undefined,
    };
  }
);
