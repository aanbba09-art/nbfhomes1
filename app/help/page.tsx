import { PageLayout } from '@/components/layout/page-layout';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function HelpPage() {
    return (
        <PageLayout>
            <div className="max-w-4xl mx-auto px-6 py-12 md:py-24">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-medium mb-6">Help Center</h1>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        We're here to help. Reach out to us through any of the channels below.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {/* Contact Cards */}
                    <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100 flex flex-col items-center text-center hover:shadow-lg transition-all">
                        <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-6">
                            <Phone size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Phone Support</h3>
                        <p className="text-neutral-500 mb-6">Available Mon-Sat, 9am - 7pm</p>
                        <a href="tel:7470724553" className="text-lg font-bold hover:underline">
                            +91 7470724553
                        </a>
                    </div>

                    <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100 flex flex-col items-center text-center hover:shadow-lg transition-all">
                        <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-6">
                            <Mail size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Email Us</h3>
                        <p className="text-neutral-500 mb-6">We usually respond within 24 hours</p>
                        <a href="mailto:nbfhomes@gmail.com" className="text-lg font-bold hover:underline">
                            nbfhomes@gmail.com
                        </a>
                    </div>
                </div>

                {/* Additional Info */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="flex flex-col gap-4 p-6 rounded-xl border border-neutral-100">
                        <MapPin className="w-8 h-8 text-neutral-400" />
                        <h4 className="font-bold">Office Address</h4>
                        <p className="text-neutral-600 text-sm">
                            Mandsaur<br />
                            India
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 p-6 rounded-xl border border-neutral-100">
                        <Clock className="w-8 h-8 text-neutral-400" />
                        <h4 className="font-bold">Working Hours</h4>
                        <p className="text-neutral-600 text-sm">
                            Monday - Saturday<br />
                            9:00 AM - 7:00 PM
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 p-6 rounded-xl border border-neutral-100">
                        <MessageCircle className="w-8 h-8 text-neutral-400" />
                        <h4 className="font-bold">WhatsApp</h4>
                        <p className="text-neutral-600 text-sm">
                            Chat with us for quick queries<br />
                            <a href="https://wa.me/917470724553" className="underline hover:text-black">Click to Chat</a>
                        </p>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
