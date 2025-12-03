'use client';

import { Send } from 'lucide-react';

export function ContactForm() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const firstName = formData.get('firstName');
        const lastName = formData.get('lastName');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        const whatsappMessage = `*New Contact Inquiry*\n\n*Name:* ${firstName} ${lastName}\n*Email:* ${email}\n*Subject:* ${subject}\n*Message:* ${message}`;

        const whatsappUrl = `https://wa.me/917470724553?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-neutral-200">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Send us a message</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="firstName" className="text-sm font-medium text-neutral-700">First Name</label>
                        <input name="firstName" type="text" id="firstName" required className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-black/5" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="lastName" className="text-sm font-medium text-neutral-700">Last Name</label>
                        <input name="lastName" type="text" id="lastName" required className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-black/5" placeholder="Doe" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-neutral-700">Email</label>
                    <input name="email" type="email" id="email" required className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-black/5" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-neutral-700">Subject</label>
                    <select name="subject" id="subject" className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-black/5">
                        <option>General Inquiry</option>
                        <option>Support</option>
                        <option>Partnership</option>
                        <option>Report an Issue</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-neutral-700">Message</label>
                    <textarea name="message" id="message" rows={4} required className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-black/5" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="w-full py-4 bg-neutral-900 text-white font-bold rounded-lg hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
                    Send Message <Send className="w-4 h-4" />
                </button>
            </form>
        </div>
    );
}
