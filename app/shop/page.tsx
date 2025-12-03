import { storeCatalog } from '@/lib/constants';
import ProductList from './components/product-list';
import { Metadata } from 'next';
import { Suspense } from 'react';

import { ProductGrid } from './components/product-grid';
import { ProductCardSkeleton } from './components/product-card-skeleton';

export const metadata: Metadata = {
  title: 'All Properties - PG, Flats, Apartments & Villas | NBFHOMES',
  description: 'Browse all rental properties including PGs, flats, apartments, and villas across India. Verified listings with zero brokerage. Find your perfect rental home today.',
};

// Enable ISR with 1 minute revalidation
// Cache for 5 minutes to reduce Vercel bandwidth
export const revalidate = 300;

export default async function Shop(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;

  return (
    <>
      <Suspense
        fallback={
          <>

            <ProductGrid>
              {Array.from({ length: 12 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </ProductGrid>
          </>
        }
      >
        <ProductList collection={storeCatalog.rootCategoryId} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
