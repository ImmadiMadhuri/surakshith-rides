'use client';

import { CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockEmergencyContacts } from '@/lib/data';
import { PlusCircle, Trash2 } from 'lucide-react';

export default function EmergencyContactForm() {
  return (
    <div>
        <CardContent className="space-y-6">
            {mockEmergencyContacts.map((contact, index) => (
                <div key={contact.id} className="space-y-4 rounded-lg border p-4">
                    <div className="flex justify-between items-center">
                        <Label>Contact #{index + 1}</Label>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor={`name-${contact.id}`}>Name</Label>
                            <Input id={`name-${contact.id}`} defaultValue={contact.name} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor={`relation-${contact.id}`}>Relation</Label>
                            <Input id={`relation-${contact.id}`} defaultValue={contact.relation} />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor={`phone-${contact.id}`}>Phone Number</Label>
                        <Input id={`phone-${contact.id}`} type="tel" defaultValue={contact.phone} />
                    </div>
                </div>
            ))}
             <Button variant="outline" className="w-full justify-start gap-2">
                <PlusCircle className="h-4 w-4" />
                Add another contact
            </Button>

        </CardContent>
        <CardFooter>
            <Button>Save Changes</Button>
        </CardFooter>
    </div>
  );
}
