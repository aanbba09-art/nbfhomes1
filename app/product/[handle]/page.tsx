import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getCollection, getProduct, getProducts } from '@/lib/api';
import { HIDDEN_PRODUCT_TAG } from '@/lib/constants';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb';
import Link from 'next/link';
import { SidebarLinks } from '@/components/layout/sidebar/product-sidebar-links';
import { AddToCart, AddToCartButton } from '@/components/cart/add-to-cart';
import { storeCatalog } from '@/lib/constants';
import Prose from '@/components/prose';
import { formatPrice } from '@/lib/utils';
import { Suspense } from 'react';
import { cn } from '@/lib/utils';
import { PageLayout } from '@/components/layout/page-layout';
import { ContactActions } from './components/contact-actions';
import { VariantSelectorSlots } from './components/variant-selector-slots';
import { MobileGallerySlider } from './components/mobile-gallery-slider';
import { DesktopGallery } from './components/desktop-gallery';

// Generate static params for all products at build time
export async function generateStaticParams() {
  try {
    const products = await getProducts({ limit: 100 }); // Get first 100 products

    return products.map(product => ({
      handle: product.handle,
    }));
  } catch (error) {
    console.error('Error generating static params for products:', error);
    return [];
  }
}

// Cache for 5 minutes to reduce Vercel bandwidth
export const revalidate = 300;

export async function generateMetadata(props: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const params = await props.params;
  const product = await getProduct(params.handle);

  if (!product) return notFound();

  const { url, width, height, altText: alt } = product.featuredImage || {};
  const indexable = !product.tags?.includes(HIDDEN_PRODUCT_TAG);

  const propertyType = product.tags?.[0] || 'Property';
  const city = product.tags?.[1] || '';
  const locality = product.categoryId || '';

  const title = `${propertyType} for Rent in ${locality}${city ? `, ${city}` : ''} | NBFHOMES`;
  const description = `Find verified ${propertyType} for rent in ${locality}, ${city}. Zero Brokerage. Connect directly with owners. Book your perfect home at NBFHOMES today.`;

  return {
    title: title,
    description: description,
    keywords: [`${propertyType} in ${city}`, `Rent in ${locality}`, 'No Brokerage', 'NBFHOMES'],
    alternates: {
      canonical: `https://nbfhomes.com/product/${product.handle}`,
    },
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: {
        index: indexable,
        follow: indexable,
      },
    },
    openGraph: url
      ? {
        images: [
          {
            url,
            width,
            height,
            alt,
          },
        ],
        title: title,
        description: description,
        url: `https://nbfhomes.com/product/${product.handle}`,
      }
      : null,
  };
}

// Force rebuild
export default async function ProductPage(props: { params: Promise<{ handle: string }> }) {
  const params = await props.params;
  const product = await getProduct(params.handle);

  if (!product) return notFound();

  const collection = product.categoryId ? await getCollection(product.categoryId) : null;

  const propertyType = product.tags?.[0] || 'Accommodation';
  const city = product.tags?.[1] || '';
  const locality = product.categoryId || '';

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Product', 'RealEstateListing'],
        name: product.title,
        description: product.description,
        image: product.featuredImage?.url,
        brand: {
          '@type': 'Brand',
          name: 'NBFHOMES'
        },
        offers: {
          '@type': 'Offer',
          price: product.priceRange.minVariantPrice.amount,
          priceCurrency: product.currencyCode,
          availability: product.availableForSale ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          url: `https://nbfhomes.com/product/${product.handle}`,
          priceValidUntil: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: locality,
          addressRegion: city,
          addressCountry: 'IN'
        },
        category: propertyType
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://nbfhomes.com'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Properties',
            item: 'https://nbfhomes.com/shop'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: city || 'City',
            item: `https://nbfhomes.com/shop?q=${city}`
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: locality || 'Locality',
            item: `https://nbfhomes.com/shop?q=${locality}`
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: product.title,
            item: `https://nbfhomes.com/product/${product.handle}`
          }
        ]
      }
    ]
  };

  const [rootParentCategory] = collection?.parentCategoryTree?.filter(
    (c: any) => c.id !== storeCatalog.rootCategoryId
  ) ?? [undefined];

  const hasVariants = product.variants.length > 1;
  const hasEvenOptions = product.options.length % 2 === 0;

  return (
    <PageLayout className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />

      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumbs - Top Full Width */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/shop" className="text-xs font-medium uppercase tracking-wider text-neutral-500 hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/shop" className="text-xs font-medium uppercase tracking-wider text-neutral-500 hover:text-blue-600 transition-colors">
                  Properties
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {rootParentCategory && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href={`/shop/${rootParentCategory.id}`} className="text-xs font-medium uppercase tracking-wider text-neutral-500 hover:text-blue-600 transition-colors">
                      {rootParentCategory.name}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </>
            )}
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-xs font-medium uppercase tracking-wider text-neutral-900 truncate max-w-[200px]">
                {product.title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 min-h-[600px]">
          {/* Left Column: Gallery (Amazon Style: Sticky) */}
          <div className="col-span-12 lg:col-span-5 xl:col-span-5 h-fit lg:sticky lg:top-24">
            {/* Mobile Gallery */}
            <div className="lg:hidden mb-6 h-[400px]">
              <Suspense fallback={null}>
                <MobileGallerySlider product={product} />
              </Suspense>
            </div>

            {/* Desktop Gallery */}
            <div className="hidden lg:block border border-neutral-200 rounded-lg p-2">
              <Suspense fallback={null}>
                <DesktopGallery product={product} />
              </Suspense>
            </div>
          </div>

          {/* Right Column: Product Details */}
          <div className="col-span-12 lg:col-span-7 xl:col-span-7 flex flex-col gap-6">

            {/* Title & Ratings */}
            <div className="border-b border-neutral-100 pb-4">
              <h1 className="text-2xl md:text-3xl font-medium text-neutral-900 mb-2">
                {product.title}
              </h1>

            </div>

            {/* Price Section */}
            <div className="bg-neutral-50/50 p-4 rounded-lg border border-neutral-100">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-neutral-900">
                  {formatPrice(
                    product.priceRange.minVariantPrice.amount,
                    product.priceRange.minVariantPrice.currencyCode
                  )}
                </span>
                <span className="text-lg text-neutral-500">/month</span>
                {product.compareAtPrice && (
                  <>
                    <span className="text-lg text-neutral-400 line-through">
                      {formatPrice(product.compareAtPrice.amount, product.compareAtPrice.currencyCode)}
                    </span>
                    <span className="text-sm font-bold text-green-600">
                      {Math.round(((parseFloat(product.compareAtPrice.amount) - parseFloat(product.priceRange.minVariantPrice.amount)) / parseFloat(product.compareAtPrice.amount)) * 100)}% off
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-neutral-500 mt-1">Inclusive of all taxes</p>
            </div>

            {/* Key Features / Highlights (Grid) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 border border-neutral-200 rounded-md text-center">
                <p className="text-[10px] text-neutral-500 uppercase font-bold">Type</p>
                <p className="text-sm font-medium">{product.tags?.[0] || 'Apartment'}</p>
              </div>
              <div className="p-3 border border-neutral-200 rounded-md text-center">
                <p className="text-[10px] text-neutral-500 uppercase font-bold">Status</p>
                <p className={`text-sm font-medium ${product.availableForSale ? 'text-green-600' : 'text-red-500'}`}>
                  {product.availableForSale ? 'Available' : 'Rented'}
                </p>
              </div>
              {product.tags && product.tags[1] && (
                <div className="p-3 border border-neutral-200 rounded-md text-center">
                  <p className="text-[10px] text-neutral-500 uppercase font-bold">City</p>
                  <p className="text-sm font-medium truncate">{product.tags[1]}</p>
                </div>
              )}
              {product.categoryId && (
                <div className="p-3 border border-neutral-200 rounded-md text-center">
                  <p className="text-[10px] text-neutral-500 uppercase font-bold">Location</p>
                  <p className="text-sm font-medium truncate">{product.categoryId}</p>
                </div>
              )}
            </div>

            {/* Variants & Actions */}
            <div className="space-y-6 py-4">
              <Suspense fallback={<VariantSelectorSlots product={product} fallback />}>
                <VariantSelectorSlots product={product} />
              </Suspense>

              <div className="flex flex-col gap-4">
                {/* Primary Action: Add to Cart / Book Now */}
                {/* Primary Action: Add to Cart / Book Now - REMOVED as per user request */}
                {/* 
                <Suspense
                  fallback={
                    <AddToCartButton
                      className={cn('w-full py-4 text-base font-bold uppercase tracking-wide', {
                        'col-span-full': !hasVariants || hasEvenOptions,
                      })}
                      product={product}
                      size="lg"
                    />
                  }
                >
                  <AddToCart
                    product={product}
                    size="lg"
                    className={cn('w-full py-4 text-base font-bold uppercase tracking-wide shadow-md hover:shadow-lg transition-all', {
                      'col-span-full': !hasVariants || hasEvenOptions,
                    })}
                  />
                </Suspense> 
                */}

                {/* Secondary Actions: Contact & Share */}
                <ContactActions
                  contactNumber={product.contactNumber || '+919876543210'}
                  title={product.title}
                />

                <div className="flex items-center justify-center gap-2 text-xs text-neutral-500 mt-2">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Verified Owner
                  <span className="mx-2">•</span>
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  Secure Transaction
                </div>
              </div>
            </div>

            {/* Short Description / Bullets */}
            <div className="border border-neutral-200 rounded-lg p-6 bg-neutral-50/30 mt-6 shadow-sm">
              <h3 className="font-bold text-neutral-900 mb-3">About this property</h3>
              <div className="prose prose-sm text-neutral-600 max-w-none">
                <Prose html={product.descriptionHtml || product.description} />
              </div>
            </div>

            <div className="pt-4">
              <SidebarLinks className="flex gap-4" />
            </div>

          </div>
        </div>

        {/* Removed duplicate "Full Description Section" as per user request for cleanup */}
      </div>
    </PageLayout>
  );
}
