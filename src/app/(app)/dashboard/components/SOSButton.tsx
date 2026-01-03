'use client';

import { Button } from '@/components/ui/button';
import { AlertTriangle, Phone } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';

export default function SOSButton() {
    const { toast } = useToast();

    const handleSos = () => {
        toast({
            title: "SOS Activated",
            description: "Emergency services and your contacts have been notified with your location.",
            variant: "destructive",
        })
    }
  return (
    <AlertDialog>
        <AlertDialogTrigger asChild>
            <Button
                variant="destructive"
                size="icon"
                className="absolute bottom-6 right-6 z-10 h-16 w-16 rounded-full shadow-2xl animate-pulse bg-accent hover:bg-accent/90"
            >
                <AlertTriangle className="h-8 w-8 text-accent-foreground" />
                <span className="sr-only">SOS</span>
            </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Activate SOS?</AlertDialogTitle>
            <AlertDialogDescription>
                This will immediately alert emergency services and your emergency contacts with your current location. Are you sure you want to proceed?
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleSos} className="bg-accent hover:bg-accent/90">
                <Phone className="mr-2 h-4 w-4" /> Yes, send alert
            </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
  );
}
