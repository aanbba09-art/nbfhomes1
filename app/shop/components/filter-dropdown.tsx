'use client';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    SelectGroup,
    SelectLabel,
} from '@/components/ui/select';
import { useQueryState, parseAsString } from 'nuqs';
import { cn } from '@/lib/utils';
import { Collection } from '@/lib/types';

interface FilterDropdownProps {
    collections: Collection[];
    className?: string;
}

export function FilterDropdown({ collections, className }: FilterDropdownProps) {
    const [category, setCategory] = useQueryState('category', parseAsString.withOptions({ shallow: false }));

    return (
        <Select value={category ?? undefined} onValueChange={setCategory}>
            <SelectTrigger
                size="sm"
                className={cn(
                    'font-medium bg-transparent border-none shadow-none md:w-32 hover:bg-muted/50',
                    className
                )}
            >
                <SelectValue placeholder="Filters" />
            </SelectTrigger>
            <SelectContent align="start">
                <SelectGroup>
                    <SelectLabel className="text-xs">Category</SelectLabel>
                    <SelectItem value="all">All Properties</SelectItem>
                    <SelectItem value="apartment">Apartments</SelectItem>
                    <SelectItem value="pg">PGs & Hostels</SelectItem>
                    <SelectItem value="villa">Villas</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}
