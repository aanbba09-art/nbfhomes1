import Link from 'next/link';
import { Collection } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ShopLinksProps {
  collections: Collection[];
  align?: 'left' | 'right';
  label?: string;
  className?: string;
}

export function ShopLinks({ collections, label = 'Shop', align = 'left', className }: ShopLinksProps) {
  const propertyTypes = ['All Properties', 'Apartments', 'PGs & Hostels', 'Villas', 'New Listings'];

  return (
    <div className={cn(align === 'right' ? 'text-right' : 'text-left', className)}>
      <h4 className="text-lg font-extrabold md:text-xl">{label}</h4>

      <ul className="flex flex-col gap-1.5 leading-5 mt-5">
        {propertyTypes.map((type, index) => (
          <li key={`${type}-${index}`}>
            <Link href="/shop" prefetch>
              {type}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
