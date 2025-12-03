import { getCollectionProducts, getCollections, getProducts, getCollection } from '@/lib/api';
import type { Product, ProductCollectionSortKey, ProductSortKey } from '@/lib/types';
import { ProductListContent } from './product-list-content';
import { mapSortKeys } from '@/lib/utils';
import { PropertySearch } from './property-search';
import { FilterDropdown } from './filter-dropdown';
import { SortDropdown } from './sort-dropdown';

interface ProductListProps {
  collection: string;
  searchParams?: { [key: string]: string | string[] | undefined };
}

export default async function ProductList({ collection, searchParams }: ProductListProps) {
  const query = typeof searchParams?.q === 'string' ? searchParams.q : undefined;
  const sort = typeof searchParams?.sort === 'string' ? searchParams.sort : undefined;
  const minPrice = typeof searchParams?.minPrice === 'string' ? searchParams.minPrice : undefined;
  const maxPrice = typeof searchParams?.maxPrice === 'string' ? searchParams.maxPrice : undefined;
  const location = typeof searchParams?.location === 'string' ? searchParams.location : undefined;
  const propertyType = typeof searchParams?.propertyType === 'string' ? searchParams.propertyType : undefined;
  const amenities = typeof searchParams?.amenities === 'string' ? searchParams.amenities.split(',') : undefined;

  const isRootCollection = collection === 'joyco-root' || !collection;

  const { sortKey, reverse } = isRootCollection ? mapSortKeys(sort, 'product') : mapSortKeys(sort, 'collection');

  let products: Product[] = [];
  let collectionData;

  try {
    if (isRootCollection) {
      products = await getProducts({
        sortKey: sortKey as ProductSortKey,
        query,
        reverse,
        minPrice,
        maxPrice,
        location,
        propertyType,
        amenities
      });
    } else {
      // For collection-specific pages, we'll still use the collection products endpoint
      // but we may want to add similar filtering capabilities in the future
      products = await getCollectionProducts({
        collection,
        query,
        sortKey: sortKey as ProductCollectionSortKey,
        reverse,
      });
      collectionData = await getCollection(collection);
    }
  } catch (error) {
    console.error('Error fetching products:', error);
    products = [];
  }

  let collections: any[] = [];
  try {
    collections = await getCollections();
  } catch (error) {
    console.error('Error fetching collections:', error);
  }

  const heroTitle = collectionData?.title || 'All Properties';
  const heroDescription = collectionData?.description || 'Find the perfect PG, flat, or room rental with no brokerage. Search among thousands of verified properties.';

  return (
    <div className="flex flex-col gap-8 pb-24">
      {/* Shop Hero Section */}
      <div className="flex flex-col gap-6 pt-8 pb-6 border-b border-neutral-200">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900">
          {heroTitle}
        </h1>
        <p className="text-base md:text-lg text-neutral-600 max-w-3xl leading-relaxed">
          {heroDescription}
        </p>

        {/* Filter and Sort controls - Above search */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          {/* Filter, Results, Sort */}
          <div className="flex items-center gap-4">
            <FilterDropdown collections={collections} />
            <span className="text-sm text-neutral-400">{products.length} results</span>
            <SortDropdown />
          </div>

          {/* Search Bar - Full width on desktop */}
          <div className="md:flex-1 md:max-w-2xl md:ml-auto">
            <PropertySearch />
          </div>
        </div>
      </div>

      <ProductListContent products={products} collections={collections} />
    </div>
  );
}
