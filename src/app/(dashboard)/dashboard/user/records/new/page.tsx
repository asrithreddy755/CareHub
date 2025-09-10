import Link from 'next/link';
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

export default function NewRecordPage() {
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
          <CardTitle>Add New Health Record</CardTitle>
          <CardDescription>
            Fill in the details of your new health record.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="record-type">Record Type</Label>
            <Select>
              <SelectTrigger id="record-type">
                <SelectValue placeholder="Select a record type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="allergy">Allergy</SelectItem>
                <SelectItem value="prescription">Prescription</SelectItem>
                <SelectItem value="vaccination">Vaccination</SelectItem>
                <SelectItem value="visit">Visit</SelectItem>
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
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="doctor-name">Doctor Name (optional)</Label>
              <Input
                id="doctor-name"
                placeholder="Dr. Evelyn Reed"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" asChild>
                <Link href="/dashboard/user/records">Cancel</Link>
            </Button>
            <Button type="submit" size="lg" asChild>
                <Link href="/dashboard/user/records">Save Record</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
