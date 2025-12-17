'use client';

import { useEffect, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { handleLeadCapture } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit'}
    </Button>
  );
}

export function LeadCaptureModal() {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useActionState(handleLeadCapture, null);
  const { pending } = useFormStatus();

  useEffect(() => {
    const timer = setTimeout(() => {
        const hasSeenModal = localStorage.getItem('hasSeenLeadModal');
        if (!hasSeenModal) {
            setOpen(true);
            localStorage.setItem('hasSeenLeadModal', 'true');
        }
    }, 5000); // 5 seconds

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (state?.success) {
      // close dialog after 2 seconds on success
      setTimeout(() => setOpen(false), 2000);
    }
  }, [state]);

  if (state?.success) {
      return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
                 <DialogHeader>
                    <DialogTitle>Thank you!</DialogTitle>
                </DialogHeader>
                <p className="text-muted-foreground">{state.message}</p>
                 <DialogFooter>
                    <Button onClick={() => setOpen(false)}>Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]" onEscapeKeyDown={(e) => e.preventDefault()} onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Before you go...</DialogTitle>
          <DialogDescription>
            Interested in collaborating? Drop your details below, and I'll get in touch!
          </DialogDescription>
        </DialogHeader>
        <form action={formAction}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input id="name" name="name" className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input id="email" name="email" type="email" className="col-span-3" required />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">
                Phone
              </Label>
              <Input id="phone" name="phone" type="tel" className="col-span-3" />
            </div>
             {state?.error && (
                <p className="text-sm text-destructive col-span-4 text-center">{state.error}</p>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={pending}>
              Skip
            </Button>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
