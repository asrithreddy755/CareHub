import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Bell, Plus, Trash2 } from 'lucide-react';
import { mockReminders } from '@/lib/data';

export default function RemindersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Reminders</h1>
        <p className="text-muted-foreground">
          Stay on top of your medications and appointments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Upcoming Reminders</h2>
          {mockReminders.map((reminder) => (
            <Card key={reminder.id} className="flex items-center p-4 justify-between">
              <div className="flex items-center gap-4">
                <Bell className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold">{reminder.description}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(reminder.date).toDateString()} at {reminder.time}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <Trash2 className="h-5 w-5 text-destructive" />
              </Button>
            </Card>
          ))}
           {mockReminders.length === 0 && (
            <p className="text-muted-foreground text-center py-8">You have no upcoming reminders.</p>
           )}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Add New Reminder</CardTitle>
              <CardDescription>Set a new reminder for yourself.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" placeholder="e.g., Take Vitamin D" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input id="time" type="time" />
                </div>
              </div>
              <Button className="w-full" size="lg">
                <Plus className="mr-2 h-5 w-5" />
                Add Reminder
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
