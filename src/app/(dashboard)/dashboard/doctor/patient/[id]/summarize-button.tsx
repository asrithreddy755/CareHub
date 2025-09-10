'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { getSummary } from './actions';
import { Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SummarizeButton({ records }: { records: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    setIsLoading(true);
    setIsOpen(true);

    const formData = new FormData();
    formData.append('records', records);

    const result = await getSummary(formData);
    if (result.success) {
      setSummary(result.summary);
    } else {
      setIsOpen(false);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Could not generate summary.',
      });
    }

    setIsLoading(false);
  };

  return (
    <>
      <Button onClick={handleSummarize} disabled={isLoading} className="w-full" size="lg">
        {isLoading ? (
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-5 w-5" />
        )}
        Summarize with AI
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="text-primary"/> AI-Generated Summary
            </DialogTitle>
            <DialogDescription>
              This is a summary of the patient's records. Always verify critical information with the source records.
            </DialogDescription>
          </DialogHeader>
          {isLoading ? (
             <div className="flex items-center justify-center h-48">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          ) : (
            <div className="prose prose-sm max-h-[60vh] overflow-y-auto rounded-md border p-4 text-sm">
                {summary.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
