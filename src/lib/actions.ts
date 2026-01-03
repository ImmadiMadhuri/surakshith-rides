
'use server';

import { routeDeviationAlert as routeDeviationAlertFlow, type RouteDeviationAlertInput, type RouteDeviationAlertOutput } from "@/ai/flows/route-deviation-alert";

export async function routeDeviationAlert(input: RouteDeviationAlertInput): Promise<RouteDeviationAlertOutput> {
  // In a real app, you would add authentication and authorization checks here
  // to ensure only authorized users can call this action.
  return await routeDeviationAlertFlow(input);
}
