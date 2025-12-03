import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import { Toaster } from 'sonner';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { CartProvider } from '@/components/cart/cart-context';
import { Collection } from '@/lib/types';
import { getCollections } from '@/lib/api';
import { Header } from '../components/layout/header';
import { AuthProvider } from '@/lib/auth-context';
import { RealtimeProvider } from '@/lib/realtime-context';
import { ThemeProvider } from '@/components/theme-provider';
import { PhoneVerificationModal } from '@/components/auth/phone-verification-modal';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NBFHOMES - Best PG, Flat & Room Rental in India | Zero Brokerage',
  description: 'Find verified PGs, shared flats, apartments, villas and premium rooms for rent across India. Connect directly with property owners. Zero Brokerage. Best for Students & Professionals in Bangalore, Delhi, Mumbai, Pune, Hyderabad.',
  keywords: ['PG near me', 'Room Rental', 'Flat for Rent', 'Apartment for rent', 'No Brokerage', 'Shared Accommodation', 'Paying Guest', 'Property Listing', 'Rent Property', 'PG accommodation', 'Bachelor PG', 'Family PG', 'Girls PG', 'Boys PG', 'Furnished Flat'],
  alternates: {
    canonical: 'https://nbfhomes.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://nbfhomes.com',
    siteName: 'NBFHOMES',
    title: 'NBFHOMES - Find PG, Flats, Apartments & Villas for Rent | Zero Brokerage',
    description: 'India\'s leading property rental platform. Find verified PGs, shared flats, apartments and villas. Connect directly with owners. Zero Brokerage. Browse thousands of rental properties.',
    images: [
      {
        url: 'https://nbfhomes.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'NBFHOMES - Property Rental Platform'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NBFHOMES - Best PG & Rental Properties | Zero Brokerage',
    description: 'Find verified PGs, flats, and rental properties across India. Zero Brokerage.',
    images: ['https://nbfhomes.com/og-image.jpg'],
  }
};

// Create a separate component for the client-side layout
function ClientLayout({ children, collections }: { children: React.ReactNode; collections: Collection[] }) {
  return (
    <AuthProvider>
      <RealtimeProvider>
        <CartProvider>
          <NuqsAdapter>
            <Header collections={collections} />
            <Suspense>{children}</Suspense>
            <PhoneVerificationModal />
            <Toaster closeButton position="bottom-right" />
          </NuqsAdapter>
        </CartProvider>
      </RealtimeProvider>
    </AuthProvider>
  );
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let collections: Collection[] = [];

  try {
    // Try to fetch collections, but don't block rendering if it fails
    collections = await getCollections();
  } catch (error) {
    console.error('Error in RootLayout:', error);
    // Continue with empty collections array if there's an error
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} antialiased min-h-screen`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <ClientLayout collections={collections}>
            {children}
          </ClientLayout>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'RealEstateAgent',
              name: 'NBFHOMES',
              image: 'https://nbfhomes.com/og-image.jpg',
              description: 'India\'s leading property rental platform for PGs, flats, and rooms. Zero brokerage.',
              url: 'https://nbfhomes.com',
              telephone: '+91-9876543210',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Tech Hub, Koramangala',
                addressLocality: 'Bengaluru',
                addressRegion: 'Karnataka',
                postalCode: '560034',
                addressCountry: 'IN'
              },
              priceRange: '₹5000 - ₹50000',
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                    'Sunday'
                  ],
                  opens: '09:00',
                  closes: '21:00'
                }
              ],
              sameAs: [
                'https://www.facebook.com/nbfhomes',
                'https://www.instagram.com/nbfhomes',
                'https://twitter.com/nbfhomes'
              ]
            })
          }}
        />
      </body>
    </html>
  );
}
// Force Rebuild Layout
