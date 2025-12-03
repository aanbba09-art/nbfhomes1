'use client';

import { Phone, MessageCircle, Share2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { toast } from 'sonner';

interface ContactActionsProps {
  contactNumber: string;
  title: string;
}

export function ContactActions({ contactNumber, title }: ContactActionsProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: `Check out this property: ${title}`,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback to copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        toast.success('Link copied to clipboard');
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        toast.error('Failed to copy link');
      }
    }
  };

  // Format phone number for WhatsApp (remove spaces, ensure country code if needed)
  // Assuming contactNumber comes in a usable format or we strip non-digits
  const whatsappNumber = contactNumber.replace(/\D/g, '');

  return (
    <div className="grid grid-cols-3 gap-3 w-full">
      <Button
        asChild
        variant="outline"
        className="flex flex-col items-center justify-center h-auto py-3 gap-1 border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 transition-all"
      >
        <a href={`tel:${contactNumber}`}>
          <Phone className="w-5 h-5 text-neutral-900" />
          <span className="text-xs font-semibold uppercase tracking-wide text-neutral-600">Call</span>
        </a>
      </Button>

      <Button
        asChild
        variant="outline"
        className="flex flex-col items-center justify-center h-auto py-3 gap-1 border-green-200 bg-green-50/50 hover:bg-green-100 hover:border-green-300 transition-all"
      >
        <a
          href={`https://wa.me/${whatsappNumber}?text=Hi, I saw your property "${encodeURIComponent(title)}" on NBF Homes. I am interested and would like to know more details.`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="w-5 h-5 text-green-600" />
          <span className="text-xs font-semibold uppercase tracking-wide text-green-700">WhatsApp</span>
        </a>
      </Button>

      <Button
        variant="outline"
        className="flex flex-col items-center justify-center h-auto py-3 gap-1 border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 transition-all"
        onClick={handleShare}
      >
        {copied ? (
          <Check className="w-5 h-5 text-green-600" />
        ) : (
          <Share2 className="w-5 h-5 text-neutral-900" />
        )}
        <span className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
          {copied ? 'Copied' : 'Share'}
        </span>
      </Button>
    </div>
  );
}
