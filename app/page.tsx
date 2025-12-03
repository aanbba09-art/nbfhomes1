import { PageLayout } from '@/components/layout/page-layout';
import { LatestProductCard } from '@/components/products/latest-product-card';
import { Badge } from '@/components/ui/badge';
import { getProducts } from '@/lib/api';
import { getLabelPosition } from '@/lib/utils';
import { Product } from '@/lib/types';
import { Hero } from '@/components/hero';

import Link from 'next/link';
import { SharePopup } from '@/components/share-popup';

// Cache for 5 minutes to reduce Vercel bandwidth
export const revalidate = 300;

export default async function Home() {
  let featuredProducts: Product[] = [];

  try {
    // Limit to 12 products for better performance
    const allProducts = await getProducts({ limit: 12 });
    featuredProducts = allProducts;
  } catch (error) {
    console.error('Error fetching featured products:', error);
    featuredProducts = [];
  }

  return (
    <PageLayout>
      <div className="flex flex-col gap-12 md:gap-24 pb-12 md:pb-24">
        {/* Hero Section */}
        <Hero />

        {/* Featured Properties Section - Moved to top */}
        <section className="max-w-[1920px] mx-auto px-6 md:px-12">
          <div className="flex justify-between items-end mb-6 md:mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2">Featured Properties</h2>
              <p className="text-sm md:text-base text-neutral-600">Handpicked PGs and flats for you.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <LatestProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* View All Button */}
          <div className="mt-8 md:mt-12 flex justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3 md:py-4 bg-neutral-900 text-white rounded-full font-medium hover:bg-neutral-800 transition-colors"
            >
              View All Properties →
            </Link>
          </div>
        </section>

        {/* Why Choose NBFHOMES - SEO & Trust Section */}
        <section className="max-w-[1920px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-5">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight text-neutral-900 mb-6">
                India's Most Trusted <span className="text-orange-500">Rental Platform.</span>
              </h2>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                We are redefining how India rents. No middlemen, no hidden fees, just verified homes and direct connections.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-100 rounded-xl text-green-700">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">100% Verified Listings</h3>
                    <p className="text-neutral-600">Every property is physically verified to ensure what you see is what you get. No fake listings.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 rounded-xl text-blue-700">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">Direct Owner Contact</h3>
                    <p className="text-neutral-600">Connect directly with landlords. Negotiate rent and terms without any broker interference.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-100 rounded-xl text-orange-700">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">Secure Booking</h3>
                    <p className="text-neutral-600">Your token money is safe with us until you move in. Experience a fraud-free rental journey.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 bg-neutral-100 rounded-3xl p-8 md:p-12">
              <div className="grid grid-cols-2 gap-4 md:gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                  <div className="text-4xl font-bold text-neutral-900 mb-2">10k+</div>
                  <div className="text-sm text-neutral-500 uppercase tracking-wide">Verified Properties</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                  <div className="text-4xl font-bold text-orange-500 mb-2">0%</div>
                  <div className="text-sm text-neutral-500 uppercase tracking-wide">Brokerage Fee</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                  <div className="text-4xl font-bold text-neutral-900 mb-2">50+</div>
                  <div className="text-sm text-neutral-500 uppercase tracking-wide">Cities Covered</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                  <div className="text-4xl font-bold text-neutral-900 mb-2">24/7</div>
                  <div className="text-sm text-neutral-500 uppercase tracking-wide">Support Team</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof / Trusted Partners */}
        <div className="w-full border-y border-neutral-100 bg-neutral-50/30">
          <div className="max-w-[1920px] mx-auto px-6 md:px-12 py-12">
            <p className="text-center text-sm font-medium text-neutral-400 uppercase tracking-widest mb-8">Trusted by Students & Professionals</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="text-xl font-bold font-serif text-neutral-800">STUDENTS</span>
              <span className="text-xl font-bold font-serif text-neutral-800">BACHELORS</span>
              <span className="text-xl font-bold font-serif text-neutral-800">FAMILIES</span>
              <span className="text-xl font-bold font-serif text-neutral-800">CORPORATES</span>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <section className="w-full bg-neutral-900 text-white overflow-hidden rounded-none md:rounded-3xl mx-auto max-w-[1920px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[350px] md:min-h-[400px]">
            <div className="p-8 md:p-24 flex flex-col justify-center gap-6 md:gap-8">
              <h2 className="text-3xl md:text-5xl font-bold">Get Property Alerts</h2>
              <p className="text-neutral-400 text-base md:text-lg max-w-md">
                Subscribe to receive notifications about new PGs and flats in your preferred area before anyone else.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 md:px-6 py-3 md:py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all text-sm md:text-base"
                />
                <button className="bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-bold uppercase tracking-wide hover:bg-neutral-200 transition-colors text-sm md:text-base">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-neutral-600">
                By subscribing you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </div>
            <div className="relative bg-neutral-800 hidden lg:block">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-neutral-900 to-neutral-900" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-9xl opacity-5 font-black tracking-tighter">NBF</span>
              </div>
            </div>
          </div>
        </section>
      </div >
      <SharePopup />
    </PageLayout >
  );
}
