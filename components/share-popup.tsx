'use client';

import { useState, useEffect } from 'react';
import { X, Share2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function SharePopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const checkAndShowPopup = () => {
            const lastDismissed = localStorage.getItem('sharePopupLastDismissed');
            const now = Date.now();

            if (!lastDismissed) {
                // First time user or never dismissed - Show after 10 seconds
                const timer = setTimeout(() => setIsOpen(true), 10000);
                return () => clearTimeout(timer);
            }

            const timeSinceDismissal = now - parseInt(lastDismissed);
            const delayNeeded = 30 * 60 * 1000; // 30 minutes

            if (timeSinceDismissal >= delayNeeded) {
                setIsOpen(true);
            } else {
                // Check again when the remaining time passes
                const remainingTime = delayNeeded - timeSinceDismissal;
                const timer = setTimeout(() => setIsOpen(true), remainingTime);
                return () => clearTimeout(timer);
            }
        };

        const cleanup = checkAndShowPopup();
        return () => {
            if (typeof cleanup === 'function') cleanup();
        };
    }, []);

    const handleClose = () => {
        setIsOpen(false);
        localStorage.setItem('sharePopupLastDismissed', Date.now().toString());
    };

    const shareUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const shareText = "🏠 Looking for a Room or Tenant? NBF Homes connects Owners & Tenants directly! Zero Brokerage. 100% Verified. Check it out: ";

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
            setCopied(true);
            toast.success('Link copied to clipboard!');
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            toast.error('Failed to copy link');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-0 relative animate-in zoom-in-95 duration-300 overflow-hidden">
                {/* Header Pattern */}
                <div className="h-24 bg-gradient-to-r from-blue-600 to-indigo-700 flex items-center justify-center relative">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                    <div className="bg-white p-3 rounded-full shadow-lg z-10">
                        <Share2 className="w-8 h-8 text-blue-600" />
                    </div>
                    <button
                        onClick={handleClose}
                        className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors bg-black/20 hover:bg-black/40 rounded-full p-1"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 text-center">
                    <h2 className="text-2xl font-bold text-neutral-900 mb-2">Spread the Word! 📢</h2>
                    <p className="text-neutral-600 text-sm mb-6 leading-relaxed">
                        Know someone looking for a home or a tenant? <br />
                        <span className="font-semibold text-blue-600">Help them connect directly!</span>
                    </p>

                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6 text-left">
                        <p className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">Why Share?</p>
                        <ul className="space-y-2 text-sm text-neutral-700">
                            <li className="flex items-center gap-2">
                                <span className="text-green-600">✓</span>
                                <span><strong>Tenants:</strong> Find verified rooms, Zero Brokerage.</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-green-600">✓</span>
                                <span><strong>Owners:</strong> List property for FREE & get tenants fast.</span>
                            </li>
                        </ul>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                        <Button
                            asChild
                            className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white flex items-center justify-center gap-2 h-12 text-base font-medium shadow-md hover:shadow-lg transition-all"
                        >
                            <a
                                href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="inline-block">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                </svg>
                                Share on WhatsApp
                            </a>
                        </Button>

                        <Button
                            asChild
                            className="w-full bg-[#1877F2] hover:bg-[#166FE5] text-white flex items-center justify-center gap-2 h-12 text-base font-medium shadow-md hover:shadow-lg transition-all"
                        >
                            <a
                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="inline-block">
                                    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.971.956-2.971 3.035v.938h4.028l-.676 3.667h-3.352v7.98h-5.844z" />
                                </svg>
                                Share on Facebook
                            </a>
                        </Button>

                        <Button
                            variant="outline"
                            onClick={handleCopy}
                            className="w-full flex items-center justify-center gap-2 border-neutral-200 hover:bg-neutral-50 h-12 text-base"
                        >
                            {copied ? <Check size={18} className="text-green-600" /> : <Copy size={18} />}
                            {copied ? 'Link Copied!' : 'Copy Link'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
