
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Ban,
  Pill,
  Syringe,
  Stethoscope,
  HeartPulse,
  Plus,
  Bot,
  Share2,
} from 'lucide-react';
import { mockUsers } from '@/lib/data';

const recordTypes = [
  { type: 'Allergies', icon: Ban, link: '/dashboard/user/records' },
  { type: 'Prescriptions', icon: Pill, link: '/dashboard/user/records' },
  { type: 'Vaccinations', icon: Syringe, link: '/dashboard/user/records' },
  { type: 'Visits', icon: Stethoscope, link: '/dashboard/user/records' },
  { type: 'Vitals', icon: HeartPulse, link: '/dashboard/user/records' },
];

export default function UserDashboardPage() {
  const user = mockUsers[0];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline">Welcome, {user.name}!</h1>
          <p className="text-muted-foreground">Here is an overview of your health records.</p>
        </div>
        <Button asChild size="lg">
          <Link href="/dashboard/user/records/new">
            <Plus className="mr-2 h-5 w-5" />
            Add New Record
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {recordTypes.map(({ type, icon: Icon, link }) => {
          const count = user.healthRecords.filter(
            (r) => r.type.toLowerCase() === type.toLowerCase().slice(0, -1) || r.type.toLowerCase() === type.toLowerCase()
          ).length;

          return (
            <Card key={type}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">{type}</CardTitle>
                <Icon className="h-6 w-6 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">{count}</div>
                <p className="text-xs text-muted-foreground">
                  Total records
                </p>
                <Button variant="link" className="px-0 pt-4" asChild>
                  <Link href={link}>View all</Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">AI Chat Bot</CardTitle>
                <Bot className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <p className="text-xs text-muted-foreground pt-8 pb-4">
                    Chat with an AI to understand your health.
                </p>
                <Button variant="link" className="px-0 pt-4" asChild>
                    <Link href="/dashboard/user/chatbot">Start Chat</Link>
                </Button>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">Manage Doctor Access</CardTitle>
                <Share2 className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <p className="text-xs text-muted-foreground pt-8 pb-4">
                    Control which doctors can view your records.
                </p>
                <Button variant="link" className="px-0 pt-4" asChild>
                    <Link href="/dashboard/user/access">Manage Access</Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
