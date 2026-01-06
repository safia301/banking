import { ReportIncidentForm } from '@/components/ReportIncidentForm';

export default function ReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Report a New Incident</h1>
        <p className="text-muted-foreground">
          Fill out the form below to report a security incident.
        </p>
      </div>
      <ReportIncidentForm />
    </div>
  );
}
