
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Bot, User, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type Message = {
  sender: 'user' | 'ai';
  text: string;
};

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: 'Hello! How can I help you today? You can ask me to summarize your records or ask general health questions.',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      const newMessages: Message[] = [...messages, { sender: 'user', text: input }];
      setMessages(newMessages);
      setInput('');

      // Mock AI response
      setTimeout(() => {
        setMessages([
          ...newMessages,
          {
            sender: 'ai',
            text: "This is a placeholder response. The AI functionality will be connected soon.",
          },
        ]);
      }, 500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
        <div className="mb-6">
            <h1 className="text-3xl font-bold font-headline">AI Chat Bot</h1>
            <p className="text-muted-foreground">
                Ask questions about your health records or get general health information.
            </p>
        </div>
      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <CardTitle>Conversation</CardTitle>
          <CardDescription>This is a conversation with an AI assistant. It is not a substitute for professional medical advice.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((message, index) => (
                 <div key={index} className={`flex items-start gap-4 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <Avatar className="w-10 h-10 border">
                        <AvatarImage src={message.sender === 'user' ? 'https://picsum.photos/seed/user1/100/100' : ''} alt={message.sender} />
                        <AvatarFallback>{message.sender === 'user' ? 'JD' : <Bot />}</AvatarFallback>
                    </Avatar>
                    <div className={`${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'} rounded-lg p-3 max-w-lg`}>
                        <p className="font-semibold">{message.sender === 'user' ? 'You' : 'CareHub AI'}</p>
                        <p className="text-sm">{message.text}</p>
                    </div>
                </div>
            ))}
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
