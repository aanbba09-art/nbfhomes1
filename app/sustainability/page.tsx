import { PageLayout } from '@/components/layout/page-layout';
import { Smartphone, Zap, Users, ShieldCheck, FileText, MapPin } from 'lucide-react';

export default function SustainabilityPage() {
    return (
        <PageLayout>
            <div className="bg-white min-h-screen">
                {/* Hero Section */}
                <section className="relative py-24 md:py-32 bg-neutral-900 text-white overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-500 via-neutral-900 to-neutral-900" />
                    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-widest mb-8 text-orange-400">
                            <Zap className="w-3 h-3" /> Smart Renting
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            Sustainable Living Through <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Smart Technology.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
                            We are revolutionizing the rental industry by digitizing processes, reducing travel through verified listings, and promoting the shared economy.
                        </p>
                    </div>
                </section>

                {/* Core Pillars */}
                <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Pillar 1 */}
                        <div className="group">
                            <div className="w-14 h-14 bg-neutral-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-neutral-900 transition-colors duration-300">
                                <FileText className="w-7 h-7 text-neutral-900 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold text-neutral-900 mb-4">100% Paperless</h3>
                            <p className="text-neutral-600 leading-relaxed">
                                We've eliminated the need for physical paperwork. From rental agreements to ID verification, our entire workflow is digital, saving thousands of sheets of paper annually.
                            </p>
                        </div>

                        {/* Pillar 2 */}
                        <div className="group">
                            <div className="w-14 h-14 bg-neutral-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-neutral-900 transition-colors duration-300">
                                <MapPin className="w-7 h-7 text-neutral-900 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold text-neutral-900 mb-4">Reduced Travel</h3>
                            <p className="text-neutral-600 leading-relaxed">
                                Our "Verified Listings" promise means you don't have to visit 10 properties to find one. High-quality photos and videos ensure you only travel when you're ready to book.
                            </p>
                        </div>

                        {/* Pillar 3 */}
                        <div className="group">
                            <div className="w-14 h-14 bg-neutral-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-neutral-900 transition-colors duration-300">
                                <Users className="w-7 h-7 text-neutral-900 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold text-neutral-900 mb-4">Shared Economy</h3>
                            <p className="text-neutral-600 leading-relaxed">
                                By promoting co-living and shared accommodations, we optimize resource usage. Shared spaces mean lower per-capita energy consumption and a smaller carbon footprint.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Feature Highlight */}
                <section className="py-24 bg-neutral-50 border-y border-neutral-200">
                    <div className="max-w-7xl mx-auto px-6 md:px-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
                                        <Smartphone className="w-8 h-8 text-orange-500 mb-4" />
                                        <div className="font-bold text-2xl text-neutral-900">50k+</div>
                                        <div className="text-xs text-neutral-500 uppercase tracking-wide mt-1">Digital Agreements</div>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
                                        <ShieldCheck className="w-8 h-8 text-blue-500 mb-4" />
                                        <div className="font-bold text-2xl text-neutral-900">100%</div>
                                        <div className="text-xs text-neutral-500 uppercase tracking-wide mt-1">Secure & Online</div>
                                    </div>
                                    <div className="col-span-2 bg-neutral-900 p-8 rounded-2xl text-white">
                                        <h4 className="text-xl font-bold mb-2">Zero Waste Process</h4>
                                        <p className="text-neutral-400 text-sm">
                                            Our streamlined digital workflow ensures zero physical waste from search to move-in.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="order-1 md:order-2">
                                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                                    Technology that protects <br />
                                    <span className="text-orange-500">our future.</span>
                                </h2>
                                <p className="text-lg text-neutral-600 leading-relaxed mb-8">
                                    We aren't just a rental platform; we are a technology company committed to efficiency. By removing inefficiencies from the rental market, we save time, fuel, and resources for everyone involved.
                                </p>
                                <ul className="space-y-4">
                                    <li className="flex items-center gap-3 text-neutral-800">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                        <span>Virtual tours reduce physical site visits by 70%</span>
                                    </li>
                                    <li className="flex items-center gap-3 text-neutral-800">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                        <span>Digital KYC eliminates paper copies</span>
                                    </li>
                                    <li className="flex items-center gap-3 text-neutral-800">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                        <span>Smart filters help you find the right home faster</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-24 text-center px-6">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold text-neutral-900 mb-6">Ready for a smarter way to rent?</h2>
                        <p className="text-neutral-600 mb-8 text-lg">
                            Join thousands of users who are choosing the efficient, paperless, and transparent way to find their next home.
                        </p>
                        <button className="px-8 py-4 bg-neutral-900 text-white font-bold rounded-full hover:bg-neutral-800 transition-all shadow-lg hover:shadow-xl">
                            Explore Verified Listings
                        </button>
                    </div>
                </section>
            </div>
        </PageLayout>
    );
}
