import { Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AppLogo({ className }: { className?: string }) {
  return <Shield className={cn('h-6 w-6 text-primary', className)} />;
}
