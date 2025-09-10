import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { mockUsers } from '@/lib/data';
import type { HealthRecordType } from '@/lib/types';

const getBadgeVariant = (type: HealthRecordType) => {
  switch (type) {
    case 'Allergy': return 'destructive';
    case 'Prescription': return 'default';
    case 'Vaccination': return 'secondary';
    default: return 'outline';
  }
};

const editableRecordTypes: HealthRecordType[] = ['Allergy', 'Prescription', 'Vaccination', 'Vital', 'Other'];

export default function ViewRecordsPage() {
  const user = mockUsers[0];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline">Your Health Records</h1>
          <p className="text-muted-foreground">
            A complete history of your health records.
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/dashboard/user/records/new">
            <Plus className="mr-2 h-5 w-5" />
            Add New Record
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Records</CardTitle>
          <CardDescription>
            You have {user.healthRecords.length} records in total.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {user.healthRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>
                    <Badge variant={getBadgeVariant(record.type)}>{record.type}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{record.description}</TableCell>
                  <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                  <TableCell>{record.doctorName || 'N/A'}</TableCell>
                  <TableCell className="text-right">
                    {editableRecordTypes.includes(record.type) ? (
                      <div className="flex gap-2 justify-end">
                        <Button variant="ghost" size="icon" asChild>
                          <Link href={`/dashboard/user/records/edit/${record.id}`}>
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    ) : null}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
