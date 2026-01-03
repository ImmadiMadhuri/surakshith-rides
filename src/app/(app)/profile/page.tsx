import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import ProfileForm from './components/ProfileForm';
import EmergencyContactForm from './components/EmergencyContactForm';

export default function ProfilePage() {
  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-2xl font-bold tracking-tight">Profile & Settings</h1>
            <p className="text-muted-foreground">Manage your account settings and emergency contacts.</p>
        </div>
        <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="profile">My Profile</TabsTrigger>
                <TabsTrigger value="emergency">Emergency Contacts</TabsTrigger>
            </TabsList>
            <TabsContent value="profile">
                <Card>
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>Update your personal details here.</CardDescription>
                    </CardHeader>
                    <ProfileForm />
                </Card>
            </TabsContent>
            <TabsContent value="emergency">
                <Card>
                    <CardHeader>
                        <CardTitle>Emergency Contacts</CardTitle>
                        <CardDescription>
                            These contacts will be notified in case of an emergency or route deviation.
                        </CardDescription>
                    </CardHeader>
                    <EmergencyContactForm />
                </Card>
            </TabsContent>
        </Tabs>
    </div>
  );
}
