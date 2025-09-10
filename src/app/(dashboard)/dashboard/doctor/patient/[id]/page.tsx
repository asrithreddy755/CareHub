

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
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ChevronLeft, Mail, Phone, MessageSquare, Video } from 'lucide-react';
import { mockUsers } from '@/lib/data';
import type { HealthRecordType } from '@/lib/types';
import SummarizeButton from './summarize-button';

const getBadgeVariant = (type: HealthRecordType) => {
  switch (type) {
    case 'Allergy': return 'destructive';
    case 'Prescription': return 'default';
    case 'Vaccination': return 'secondary';
    default: return 'outline';
  }
};

export default function PatientDetailPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const patient = mockUsers.find((p) => p.id === params.id);

  if (!patient) {
    notFound();
  }

  const recordsString = patient.healthRecords
    .map(r => `[${r.date}] ${r.type}: ${r.description} (Doctor: ${r.doctorName || 'N/A'})`)
    .join('\n');

  return (
    <div className="space-y-6">
      <Button variant="outline" asChild>
        <Link href="/dashboard/doctor" className="inline-flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Patient List</span>
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader className="items-center">
              <Avatar className="h-24 w-24 mb-4">
                
                <AvatarFallback className="text-3xl">
                  {patient.name.split(' ').map(c => c[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-2xl">{patient.name}</CardTitle>
              <CardDescription>
                <Badge variant="secondary">{patient.gender}, {patient.age} years old</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm space-y-4">
                <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <span>{patient.email}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <span>Emergency: {patient.emergencyContact}</span>
                </div>
            </CardContent>
          </Card>
           <Card>
             <CardHeader>
                <CardTitle>Communication</CardTitle>
                <CardDescription>
                    Connect with your patient.
                </CardDescription>
             </CardHeader>
             <CardContent className="flex flex-col gap-2">
                <Button asChild>
                    <Link href={`/chat/${patient.id}`}>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Start Chat
                    </Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href={`/video/${patient.id}`}>
                        <Video className="mr-2 h-4 w-4" />
                        Start Video Call
                    </Link>
                </Button>
             </CardContent>
          </Card>
          <Card>
             <CardHeader>
                <CardTitle>AI Assistant</CardTitle>
                <CardDescription>
                    Quickly understand the patient's history.
                </CardDescription>
             </CardHeader>
             <CardContent>
                <SummarizeButton records={recordsString} />
             </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Health Records</CardTitle>
              <CardDescription>
                Complete medical history for {patient.name}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Recorded By</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patient.healthRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        <Badge variant={getBadgeVariant(record.type)}>{record.type}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{record.description}</TableCell>
                      <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                      <TableCell>{record.doctorName || 'Patient'}</TableCell>
                    </TableRow>
                  ))}
                  {patient.healthRecords.length === 0 && (
                     <TableRow>
                        <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                            No health records found.
                        </TableCell>
                     </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
