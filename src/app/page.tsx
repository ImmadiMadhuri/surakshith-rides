import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, MapPin, Bell, Route, AlertTriangle, History } from 'lucide-react';
import AppLogo from '@/components/AppLogo';
import Image from 'next/image';
import { placeholderImages } from '@/lib/data';

const features = [
  {
    icon: <MapPin className="h-8 w-8 text-primary" />,
    title: 'Ride Booking',
    description: 'Book rides easily with our intuitive interface, using Google Maps for accurate location services.',
  },
  {
    icon: <Shield className="h-8 w-8 text-primary" />,
    title: 'Real-Time Tracking',
    description: 'Track your ride in real-time on the map, ensuring you always know where you are.',
  },
  {
    icon: <Bell className="h-8 w-8 text-primary" />,
    title: 'Emergency Contacts',
    description: 'Notify your pre-selected emergency contacts with your ride details and live location with a single tap.',
  },
  {
    icon: <Route className="h-8 w-8 text-primary" />,
    title: 'Route Deviation Alerts',
    description: 'Our AI-powered system alerts you and your contacts if your driver deviates from the planned route.',
  },
  {
    icon: <AlertTriangle className="h-8 w-8 text-accent" />,
    title: 'SOS Button',
    description: 'A prominent SOS button to immediately alert emergency services and contacts when you need help.',
  },
  {
    icon: <History className="h-8 w-8 text-primary" />,
    title: 'Ride History',
    description: 'Access your complete ride history, including routes, costs, and driver details, anytime you want.',
  },
];

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <AppLogo />
            <span className="font-bold">Surakshith Rides</span>
          </Link>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="flex items-center space-x-2">
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="container relative px-4 md:px-6">
            <div className="flex flex-col items-center text-center">
              <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Your Safety, Our Priority
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl mt-4">
                Surakshith Rides offers a secure and reliable ride-booking experience with advanced safety features to ensure your peace of mind.
              </p>
              <div className="mt-6">
                <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Ride with Confidence</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We've integrated state-of-the-art safety features to provide a secure and trustworthy platform for all your travel needs.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              {features.map((feature) => (
                <Card key={feature.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Surakshith Rides. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
