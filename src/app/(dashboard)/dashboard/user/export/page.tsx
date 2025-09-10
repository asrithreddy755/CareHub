import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export default function ExportPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto text-center">
      <h1 className="text-3xl font-bold font-headline">Export Your Data</h1>
      <p className="text-muted-foreground">
        Download a copy of all your health records for your personal use or to
        share with a provider outside of CareHub.
      </p>

      <Card className="text-left">
        <CardHeader>
          <CardTitle>Download All Records</CardTitle>
          <CardDescription>
            Choose your preferred format to download a complete copy of your health data.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="w-full">
            <Download className="mr-2 h-5 w-5" />
            Download as PDF
          </Button>
          <Button size="lg" variant="secondary" className="w-full">
            <Download className="mr-2 h-5 w-5" />
            Download as CSV
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
