
'use client';

import { useState, useEffect, useRef, use } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Video, VideoOff, Mic, MicOff } from 'lucide-react';
import { notFound, useRouter } from 'next/navigation';
import { mockDoctors, mockUsers } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';


// In a real app, you'd get this from your auth context
const currentUserRole = 'user'; // Can be 'user' or 'doctor'

export default function VideoCallPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const router = useRouter();
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);


  const otherParty = 
    currentUserRole === 'user' 
    ? mockDoctors.find(d => d.id === params.id)
    : mockUsers.find(u => u.id === params.id);

  if (!otherParty) {
    notFound();
  }

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera and microphone permissions in your browser settings.',
        });
      }
    };

    getCameraPermission();

    // Clean up the stream when the component unmounts
    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  const toggleMute = () => setIsMuted(!isMuted);
  const toggleCamera = () => setIsCameraOff(!isCameraOff);


  return (
    <div className="space-y-6">
      <Button variant="outline" size="sm" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>
      <Card>
        <CardHeader>
          <CardTitle>Video Call with {otherParty.name}</CardTitle>
          <CardDescription>
            Ensure you have a stable internet connection for the best experience.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {hasCameraPermission === false && (
             <Alert variant="destructive">
              <AlertTitle>Camera and Mic Access Required</AlertTitle>
              <AlertDescription>
                Please allow camera and microphone access to use the video call feature. Check your browser settings if you've previously denied it.
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {/* Local Video */}
            <div className="relative aspect-video bg-muted rounded-md flex items-center justify-center">
                <video ref={videoRef} className={`w-full h-full object-cover rounded-md ${isCameraOff ? 'hidden' : 'block'}`} autoPlay muted />
                {(isCameraOff || hasCameraPermission === null) && (
                    <div className="absolute flex flex-col items-center gap-4 text-muted-foreground">
                        <Avatar className="w-24 h-24">
                           <AvatarFallback className="text-3xl">JD</AvatarFallback>
                        </Avatar>
                        <p>Your camera is off</p>
                    </div>
                )}
            </div>

            {/* Remote Video Placeholder */}
            <div className="aspect-video bg-secondary rounded-md flex items-center justify-center text-secondary-foreground">
              <div className="text-center">
                 <p className="text-2xl font-bold">Connecting...</p>
                 <p>Waiting for {otherParty.name} to join.</p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-4 mt-4">
            <Button variant={isMuted ? 'destructive' : 'secondary'} size="icon" onClick={toggleMute} className="w-16 h-16 rounded-full">
                {isMuted ? <MicOff /> : <Mic />}
                <span className="sr-only">{isMuted ? 'Unmute' : 'Mute'}</span>
            </Button>
            <Button variant={isCameraOff ? 'destructive' : 'secondary'} size="icon" onClick={toggleCamera} className="w-16 h-16 rounded-full">
                {isCameraOff ? <VideoOff /> : <Video />}
                <span className="sr-only">{isCameraOff ? 'Turn Camera On' : 'Turn Camera Off'}</span>
            </Button>
             <Button variant="destructive" size="lg" className="rounded-full" onClick={() => router.back()}>
                End Call
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
