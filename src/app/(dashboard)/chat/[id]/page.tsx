
'use client';

import { useState, use } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, User, Bot, ArrowLeft } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { mockChatMessages, mockDoctors, mockUsers } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';

// In a real app, you'd get this from your auth context
const currentUserId = 'user1'; // This is the logged-in user (John Doe)
const currentUserRole = 'user'; // Can be 'user' or 'doctor'

export default function ChatPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const router = useRouter();

  const otherParty = 
    currentUserRole === 'user' 
    ? mockDoctors.find(d => d.id === params.id)
    : mockUsers.find(u => u.id === params.id);
  
  if (!otherParty) {
    notFound();
  }
  
  // Filter messages for the conversation between the current user and the other party
  const initialMessages = mockChatMessages.filter(
    (msg) =>
      (msg.senderId === currentUserId && msg.receiverId === otherParty.id) ||
      (msg.senderId === otherParty.id && msg.receiverId === currentUserId)
  );

  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      const newMessages = [...messages, { 
        id: `msg${messages.length + 1}`,
        senderId: currentUserId,
        receiverId: otherParty.id,
        text: input,
        timestamp: new Date().toISOString(),
      }];
      setMessages(newMessages);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const getSender = (senderId: string) => {
    if (senderId === currentUserId) {
        return currentUserRole === 'user' ? mockUsers[0] : mockDoctors[0];
    }
    return otherParty;
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <div className="mb-6">
        <Button variant="outline" size="sm" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-3xl font-bold font-headline">Chat with {otherParty.name}</h1>
        <p className="text-muted-foreground">
          This is your private conversation.
        </p>
      </div>
      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="w-12 h-12 border">
                <AvatarFallback className="text-xl">{otherParty.name.split(' ').map(c => c[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
                <CardTitle>{otherParty.name}</CardTitle>
                <CardDescription>{'specialization' in otherParty ? otherParty.specialization : 'Patient'}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message, index) => {
            const sender = getSender(message.senderId);
            const isCurrentUser = message.senderId === currentUserId;
            return (
              <div key={index} className={`flex items-start gap-4 ${isCurrentUser ? 'flex-row-reverse' : ''}`}>
                <Avatar className="w-10 h-10 border">
                  <AvatarFallback>{sender.name.split(' ').map(c => c[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className={`${isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted'} rounded-lg p-3 max-w-lg`}>
                  <p className="font-semibold">{sender.name}</p>
                  <p className="text-sm">{message.text}</p>
                   <p className="text-xs opacity-70 mt-1 text-right">{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
            );
          })}
        </CardContent>
        <div className="border-t p-4">
          <div className="flex items-center gap-2">
            <Input
              placeholder="Type your message..."
              className="flex-1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <Button size="icon" onClick={handleSend} disabled={!input.trim()}>
              <Send className="w-5 h-5" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
