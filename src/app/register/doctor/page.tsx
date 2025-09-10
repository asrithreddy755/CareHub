import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const specializations = [
    'General Physician (Internal Medicine)',
    'Pediatrician',
    'Gynecologist/Obstetrician (OB-GYN)',
    'Cardiologist',
    'Orthopedic Surgeon',
    'Dermatologist',
    'Ophthalmologist',
    'ENT Specialist',
    'Neurologist',
    'Psychiatrist'
];

export default function DoctorRegisterPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Doctor Registration</CardTitle>
        <CardDescription>Join CareHub to connect with your patients.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Dr. Evelyn Reed" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="dr@example.com" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="specialization">Specialization</Label>
          <Select>
              <SelectTrigger id="specialization">
                <SelectValue placeholder="Select a specialization" />
              </SelectTrigger>
              <SelectContent>
                {specializations.map(spec => (
                    <SelectItem key={spec} value={spec.toLowerCase().replace(/\s/g, '-')}>{spec}</SelectItem>
                ))}
              </SelectContent>
            </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="license">License/ID</Label>
          <Input id="license" placeholder="DOC12345" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" required />
        </div>
        <Button type="submit" className="w-full" size="lg" asChild>
            <Link href="/login">Register as Doctor</Link>
        </Button>
        <div className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link href="/login" className="underline">
            Login
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
