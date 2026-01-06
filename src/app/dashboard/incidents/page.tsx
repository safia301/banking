import { incidents } from '@/app/lib/data';
import { IncidentsTable } from '@/components/IncidentsTable';

export default function IncidentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Incidents</h1>
        <p className="text-muted-foreground">
          View and manage all reported incidents.
        </p>
      </div>
      <IncidentsTable initialIncidents={incidents} />
    </div>
  );
}
