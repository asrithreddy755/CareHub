
'use client';
import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ChevronLeft } from 'lucide-react';
import { mockUsers } from '@/lib/data';

export default function EditRecordPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
    const params = use(paramsPromise);
    const user = mockUsers[0];
    const record = user.healthRecords.find(r => r.id === params.id);

    if (!record) {
        notFound();
    }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
        <Button variant="outline" asChild>
            <Link href="/dashboard/user/records" className="inline-flex items-center gap-2">
                <ChevronLeft className="h-4 w-4"/>
                <span>Back to Records</span>
            </Link>
        </Button>
      <Card>
        <CardHeader>
          <CardTitle>Edit Health Record</CardTitle>
          <CardDescription>
            Update the details of your health record.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="record-type">Record Type</Label>
            <Select defaultValue={record.type.toLowerCase()}>
              <SelectTrigger id="record-type">
                <SelectValue placeholder="Select a record type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="allergy">Allergy</SelectItem>
                <SelectItem value="prescription">Prescription</SelectItem>
                <SelectItem value="vaccination">Vaccination</SelectItem>
                <SelectItem value="visit" disabled>Visit</SelectItem>
                <SelectItem value="vital">Vital</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="e.g., Annual check-up, results were normal."
              defaultValue={record.description}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" defaultValue={record.date} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="doctor-name">Doctor Name (optional)</Label>
              <Input
                id="doctor-name"
                placeholder="Dr. Evelyn Reed"
                defaultValue={record.doctorName}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" asChild>
                <Link href="/dashboard/user/records">Cancel</Link>
            </Button>
            <Button type="submit" size="lg" asChild>
                <Link href="/dashboard/user/records">Save Changes</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
