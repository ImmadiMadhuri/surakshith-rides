'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Ride } from '@/lib/types';
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu';

export default function HistoryTable({ rides }: { rides: Ride[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Driver</TableHead>
          <TableHead>Route</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Cost</TableHead>
          <TableHead>Status</TableHead>
          <TableHead><span className="sr-only">Actions</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rides.map((ride) => (
          <TableRow key={ride.id}>
            <TableCell className="font-medium">
              <div className="flex items-center gap-3">
                <Avatar className="hidden h-9 w-9 sm:flex">
                    <AvatarImage src={ride.driver.avatarUrl} alt={ride.driver.name} />
                    <AvatarFallback>{ride.driver.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-0.5">
                    <span className='font-medium'>{ride.driver.name}</span>
                    <span className='text-muted-foreground text-xs'>{ride.driver.vehicle}</span>
                </div>
              </div>
            </TableCell>
            <TableCell>
                <div className="grid gap-0.5">
                    <span className='font-medium truncate max-w-xs'>{ride.pickup}</span>
                    <span className='text-muted-foreground truncate max-w-xs'>{ride.destination}</span>
                </div>
            </TableCell>
            <TableCell>{format(new Date(ride.date), 'MMM d, yyyy, h:mm a')}</TableCell>
            <TableCell>${ride.cost.toFixed(2)}</TableCell>
            <TableCell>
              <Badge
                variant={
                  ride.status === 'completed'
                    ? 'default'
                    : ride.status === 'cancelled'
                    ? 'destructive'
                    : 'secondary'
                }
                className={cn(ride.status === 'completed' && 'bg-green-500/20 text-green-700 border-green-500/20')}
              >
                {ride.status}
              </Badge>
            </TableCell>
            <TableCell>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Report Issue</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
