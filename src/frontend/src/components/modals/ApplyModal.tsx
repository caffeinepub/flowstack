import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import type { Currency } from '../../hooks/usePricingCurrency';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan?: string;
  currency: Currency;
  source: string;
  externalUrl?: string;
}

export function ApplyModal({ isOpen, onClose, plan, currency, source, externalUrl }: ApplyModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setName('');
      setEmail('');
    }
  }, [isOpen]);

  const isValid = name.trim().length > 0 && email.trim().length > 0 && email.includes('@');

  const handleConfirm = () => {
    if (!isValid) return;

    // Open external link if provided
    if (externalUrl) {
      window.open(externalUrl, '_blank', 'noopener,noreferrer');
    }

    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Apply for Strategy Session</DialogTitle>
          <DialogDescription>
            Fill in your details to continue with your application.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {plan && (
            <div className="p-3 rounded-lg bg-muted">
              <p className="text-sm text-muted-foreground">Selected Plan</p>
              <p className="font-semibold">{plan}</p>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Currency: <span className="font-semibold">{currency}</span></p>
            <p className="text-sm text-muted-foreground">Source: <span className="font-semibold">{source}</span></p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} disabled={!isValid}>
            Confirm
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
