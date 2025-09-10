

import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Medal, Verified, Users, CaseUpper } from 'lucide-react';
import { mockDoctors } from '@/lib/data';


export default function DoctorProfilePage() {
  // In a real app, you'd get the logged-in doctor's ID from session/auth
  const doctor = mockDoctors[0];

  if (!doctor) {
    notFound();
  }

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">Your Professional Profile</h1>
        <p className="text-muted-foreground">
          This is how users see your profile on CareHub.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader className="items-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={`https://picsum.photos/seed/${doctor.id}/200/200`} />
                <AvatarFallback className="text-3xl">
                  {doctor.name.split(' ').map(c => c[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-2xl">{doctor.name}</CardTitle>
              <CardDescription>{doctor.specialization}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm space-y-4">
                <div className="flex items-center gap-3 justify-center">
                    <Verified className="h-5 w-5 text-primary" />
                    <span>License: {doctor.licenseId}</span>
                </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Your Statistics</CardTitle>
              <CardDescription>
                An overview of your engagement and reputation.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-4 rounded-lg border p-4">
                    <Star className="h-10 w-10 text-yellow-400"/>
                    <div>
                        <p className="text-2xl font-bold">{doctor.rating.toFixed(1)}</p>
                        <p className="text-sm text-muted-foreground">Average Rating</p>
                    </div>
                </div>
                 <div className="flex items-center gap-4 rounded-lg border p-4">
                    <Medal className="h-10 w-10 text-primary"/>
                    <div>
                        <p className="text-2xl font-bold">{doctor.reviews}</p>
                        <p className="text-sm text-muted-foreground">Total Reviews</p>
                    </div>
                </div>
                 <div className="flex items-center gap-4 rounded-lg border p-4">
                    <Users className="h-10 w-10 text-primary"/>
                    <div>
                        <p className="text-2xl font-bold">5</p>
                        <p className="text-sm text-muted-foreground">Assigned Patients</p>
                    </div>
                </div>
                 <div className="flex items-center gap-4 rounded-lg border p-4">
                    <CaseUpper className="h-10 w-10 text-primary"/>
                    <div>
                        <p className="text-2xl font-bold">15+</p>
                        <p className="text-sm text-muted-foreground">Years of Experience</p>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
