
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockDoctors } from '@/lib/data';
import type { Doctor } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const specializations = [
    'all',
    'Cardiology',
    'General Practice',
    'Orthopedics',
    'Dermatology',
    'Pediatrics',
    'Neurology',
    'Gynecology',
    'Ophthalmology',
    'ENT',
    'Psychiatry',
];

export default function ManageAccessPage() {
    const [doctorAccess, setDoctorAccess] = useState<Record<string, boolean>>({
        'doc1': true, // Give Dr. Evelyn Reed access by default
    });
    const [specializationFilter, setSpecializationFilter] = useState('all');

    const handleAccessChange = (doctorId: string, checked: boolean) => {
        setDoctorAccess(prev => ({ ...prev, [doctorId]: checked }));
    };

    const filteredDoctors = mockDoctors.filter(doctor => 
        specializationFilter === 'all' || doctor.specialization === specializationFilter
    );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Manage Doctor Access</h1>
        <p className="text-muted-foreground">
          Control which doctors have permission to view your health records.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Doctor Permissions</CardTitle>
                <CardDescription>
                    Grant or revoke access for each doctor.
                </CardDescription>
            </div>
            <div className="w-full max-w-sm">
                 <Select value={specializationFilter} onValueChange={setSpecializationFilter}>
                    <SelectTrigger>
                        <SelectValue placeholder="Filter by specialization..." />
                    </SelectTrigger>
                    <SelectContent>
                        {specializations.map(spec => (
                            <SelectItem key={spec} value={spec}>
                                {spec === 'all' ? 'All Specializations' : spec}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {filteredDoctors.length > 0 ? filteredDoctors.map((doctor: Doctor) => (
            <div
              key={doctor.id}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                   <AvatarImage src={`https://picsum.photos/seed/${doctor.id}/100/100`} />
                  <AvatarFallback>{doctor.name.split(' ').map(c => c[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <Link href={`/dashboard/user/doctor/${doctor.id}`} className="hover:underline">
                    <p className="font-semibold">{doctor.name}</p>
                  </Link>
                  <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id={`access-${doctor.id}`}
                  checked={doctorAccess[doctor.id] || false}
                  onCheckedChange={(checked) => handleAccessChange(doctor.id, checked)}
                />
                <Label htmlFor={`access-${doctor.id}`} className="cursor-pointer">
                  {doctorAccess[doctor.id] ? 'Access Granted' : 'Access Revoked'}
                </Label>
              </div>
            </div>
          )) : (
            <div className="text-center text-muted-foreground py-12">
                No doctors found for the selected specialization.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
