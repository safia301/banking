import { AlertTriangle, CheckCircle2, ListTodo, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { incidents } from '@/app/lib/data';

export default function DashboardPage() {
  const totalIncidents = incidents.length;
  const pendingIncidents = incidents.filter(i => i.status === 'Pending').length;
  const inProgressIncidents = incidents.filter(i => i.status === 'In Progress').length;
  const resolvedIncidents = incidents.filter(i => i.status === 'Resolved').length;

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
        <p className="text-muted-foreground">
          A quick overview of security incidents.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Incidents</CardTitle>
            <ShieldAlert className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold">{totalIncidents}</div>
            <p className="text-xs text-muted-foreground">All reported incidents</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold text-destructive">{pendingIncidents}</div>
            <p className="text-xs text-muted-foreground">Incidents awaiting action</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <ListTodo className="h-4 w-4 text-accent-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold text-accent-foreground">{inProgressIncidents}</div>
            <p className="text-xs text-muted-foreground">Incidents actively being investigated</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold text-emerald-500">{resolvedIncidents}</div>
            <p className="text-xs text-muted-foreground">Successfully closed incidents</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
