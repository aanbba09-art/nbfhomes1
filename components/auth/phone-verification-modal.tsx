'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Phone } from 'lucide-react';
import { toast } from 'sonner';

export function PhoneVerificationModal() {
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        // Check if user is logged in
        if (user) {
            // Check if user already has a phone number saved (mocked with localStorage for now)
            // In a real app, this would come from the user's profile in the database
            const savedPhone = localStorage.getItem(`phone_${user.id}`);

            if (!savedPhone) {
                // Delay showing the modal by 2 seconds
                const timer = setTimeout(() => {
                    setIsOpen(true);
                }, 2000);
                return () => clearTimeout(timer);
            }
        } else {
            setIsOpen(false);
        }
    }, [user]);

    const validatePhone = (phone: string) => {
        // Remove all non-digit characters
        const cleanPhone = phone.replace(/\D/g, '');

        // Check for +91 or 91 prefix
        if (cleanPhone.length > 10) {
            if (cleanPhone.startsWith('91') && cleanPhone.length === 12) {
                return true;
            }
            return false;
        }

        // Check for standard 10 digit number
        return cleanPhone.length === 10;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        if (!validatePhone(phoneNumber)) {
            setError('Please enter a valid 10-digit mobile number.');
            setIsSubmitting(false);
            return;
        }

        // Simulate API call to save phone number
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Save to localStorage (mock persistence)
            if (user) {
                localStorage.setItem(`phone_${user.id}`, phoneNumber);
                toast.success('Phone number verified successfully!');
                setIsOpen(false);
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-in zoom-in-95 duration-300">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Phone className="w-8 h-8 text-neutral-900" />
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-900 mb-2">Verify your Mobile Number</h2>
                    <p className="text-neutral-600">
                        To continue using NBF Homes, please verify your mobile number. This helps us keep our community safe.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                            Mobile Number
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 font-medium">
                                +91
                            </span>
                            <input
                                type="tel"
                                id="phone"
                                value={phoneNumber}
                                onChange={(e) => {
                                    // Allow only numbers
                                    const val = e.target.value.replace(/\D/g, '');
                                    setPhoneNumber(val);
                                    setError('');
                                }}
                                className="w-full pl-14 pr-4 py-3.5 rounded-xl border border-neutral-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all font-medium text-lg"
                                placeholder="00000 00000"
                                maxLength={10}
                                required
                            />
                        </div>
                        {error && (
                            <p className="mt-2 text-sm text-red-600 font-medium animate-in slide-in-from-top-1">
                                {error}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting || phoneNumber.length < 10}
                        className="w-full py-4 bg-neutral-900 text-white font-bold rounded-xl hover:bg-neutral-800 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-neutral-900/20"
                    >
                        {isSubmitting ? 'Verifying...' : 'Verify & Continue'}
                    </button>
                </form>
            </div>
        </div>
    );
}
