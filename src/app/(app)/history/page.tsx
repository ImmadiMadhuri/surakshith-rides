import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import HistoryTable from './components/HistoryTable';
import { mockRideHistory } from '@/lib/data';

export default function HistoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ride History</CardTitle>
        <CardDescription>
          A log of all your past rides with Surakshith.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <HistoryTable rides={mockRideHistory} />
      </CardContent>
    </Card>
  );
}
