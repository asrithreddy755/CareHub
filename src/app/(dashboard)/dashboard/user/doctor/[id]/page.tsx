

'use client';

import { useState, use } from 'react';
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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ChevronLeft, Star, ThumbsUp, Verified, MessageSquare, Video } from 'lucide-react';
import { mockDoctors } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

function StarRating({ rating, onRate, readOnly = false }: { rating: number, onRate: (rating: number) => void, readOnly?: boolean }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-6 w-6 cursor-pointer ${
            star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'
          } ${readOnly ? 'cursor-default' : ''}`}
          onClick={() => !readOnly && onRate(star)}
        />
      ))}
    </div>
  );
}


export default function DoctorProfilePage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const doctor = mockDoctors.find((d) => d.id === params.id);
  const [userRating, setUserRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  // This would come from your auth/state management in a real app
  const hasAccess = params.id === 'doc1'; 
  const { toast } = useToast();


  if (!doctor) {
    notFound();
  }
  
  const handleSubmitRating = () => {
    if (userRating === 0) {
        toast({
            variant: 'destructive',
            title: 'No rating selected',
            description: 'Please select a star rating before submitting.',
        })
        return;
    }
    // In a real app, you would send this rating to your backend.
    console.log(`Submitted rating for ${doctor.name}: ${userRating}`);
    setSubmitted(true);
    toast({
        title: 'Rating Submitted!',
        description: `You gave ${doctor.name} a rating of ${userRating} stars.`,
    })
  };

  return (
    <div className="space-y-6">
      <Button variant="outline" asChild>
        <Link href="/dashboard/user/access" className="inline-flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Doctor List</span>
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader className="items-center">
              <Avatar className="h-24 w-24 mb-4">
                
                <AvatarFallback className="text-3xl">
                  {doctor.name.split(' ').map(c => c[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-2xl">{doctor.name}</CardTitle>
              <CardDescription>{doctor.specialization}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm space-y-4">
               <div className="flex items-center justify-center gap-2">
                    <StarRating rating={doctor.rating} onRate={() => {}} readOnly />
                    <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
               </div>
               <div className="flex items-center gap-3">
                    <Verified className="h-5 w-5 text-muted-foreground" />
                    <span>License: {doctor.licenseId}</span>
                </div>
            </CardContent>
          </Card>
           {hasAccess && (
            <Card>
              <CardHeader>
                <CardTitle>Communicate</CardTitle>
                <CardDescription>Connect with Dr. {doctor.name.split(' ').pop()}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Button asChild>
                  <Link href={`/chat/${doctor.id}`}>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Start Chat
                  </Link>
                </Button>
                <Button asChild variant="outline">
                   <Link href={`/video/${doctor.id}`}>
                    <Video className="mr-2 h-4 w-4" />
                    Start Video Call
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rate This Doctor</CardTitle>
              <CardDescription>
                Share your experience to help others.
              </CardDescription>
            </CardHeader>
            <CardContent>
                {submitted ? (
                    <div className="text-center p-8 rounded-lg bg-secondary">
                        <ThumbsUp className="h-12 w-12 text-primary mx-auto mb-4" />
                        <h3 className="text-xl font-semibold">Thank you for your feedback!</h3>
                    </div>
                ) : (
                    <div className="flex flex-col items-center space-y-4">
                        <p>How would you rate your experience with {doctor.name}?</p>
                        <StarRating rating={userRating} onRate={setUserRating} />
                        <Button onClick={handleSubmitRating} size="lg" className="w-full">
                            Submit Your Rating
                        </Button>
                    </div>
                )}
            </CardContent>
          </Card>
          <Card>
             <CardHeader>
                <CardTitle>About Dr. {doctor.name.split(' ').pop()}</CardTitle>
             </CardHeader>
             <CardContent className="text-muted-foreground space-y-4">
                <p>Dr. {doctor.name.split(' ').pop()} is a highly-rated {doctor.specialization.toLowerCase()} with over 15 years of experience in the field. Known for a patient-centric approach and dedication to providing the highest standard of care.</p>
                <p>
                    This is placeholder text. A real profile would include details about the doctor's education, affiliations, and professional philosophy.
                </p>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
