'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { HeroSearch } from './products/hero-search';

export function Hero() {
    useEffect(() => {
        // Check if user has already been auto-scrolled
        const hasScrolled = localStorage.getItem('hasAutoScrolled');

        if (!hasScrolled) {
            const timer = setTimeout(() => {
                // Scroll to the next section (100vh) to show properties
                window.scrollTo({
                    top: window.innerHeight,
                    behavior: 'smooth'
                });

                // Mark as scrolled so it doesn't happen again
                localStorage.setItem('hasAutoScrolled', 'true');
            }, 3000); // 3 seconds delay

            return () => clearTimeout(timer);
        }
    }, []);

    return (
        <div className="relative h-screen w-full overflow-hidden group">
            <div className="size-full block">
                <Image
                    src="https://res.cloudinary.com/dla8a0y7n/image/upload/v1764658021/hero-background_jdgiur.jpg"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="100vw"
                />
                {/* Darker overlay for better text contrast matching the reference */}
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
            </div>

            {/* Centered Content Container */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20 pb-20 md:pb-6">
                <div className="flex flex-col items-center gap-4 md:gap-6 animate-in slide-in-from-bottom-10 fade-in duration-700 delay-100 max-w-4xl mt-12 md:mt-0">
                    {/* Glassmorphic Badge */}
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 md:px-4 md:py-1.5 border border-white/20 bg-white/10 backdrop-blur-md text-white text-[10px] md:text-xs font-medium uppercase tracking-widest rounded-full">
                            #1 Real Estate Platform
                        </span>
                    </div>

                    {/* Hero Title - Optimized for Mobile */}
                    <h1 className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-medium text-white tracking-tight leading-[1.15] drop-shadow-lg max-w-[90%]">
                        Find Your Perfect <br className="md:hidden" /> PG, Flat or Room
                    </h1>

                    {/* Description - Optimized for Mobile */}
                    <p className="text-sm sm:text-base md:text-xl text-white/90 max-w-xl md:max-w-2xl font-light leading-relaxed drop-shadow-md px-2">
                        Search thousands of verified PGs, shared flats, and premium room rentals. Connect directly with owners, zero brokerage, completely free.
                    </p>

                    {/* Functional Search Bar */}
                    <HeroSearch />
                </div>
            </div>

            {/* Bottom Stats Row - Restored & Optimized for Mobile */}
            <div className="absolute bottom-0 left-0 w-full py-8 md:py-12 z-20 border-t border-white/10 bg-gradient-to-t from-black/80 to-transparent">
                <div className="container mx-auto grid grid-cols-3 gap-2 md:gap-4 text-center">
                    <div className="flex flex-col gap-1">
                        <span className="text-2xl md:text-3xl font-bold text-white">10k+</span>
                        <span className="text-xs md:text-sm text-white/70 uppercase tracking-wider">Listings</span>
                    </div>
                    <div className="flex flex-col gap-1 border-l border-white/20">
                        <span className="text-2xl md:text-3xl font-bold text-white">50+</span>
                        <span className="text-xs md:text-sm text-white/70 uppercase tracking-wider">Cities</span>
                    </div>
                    <div className="flex flex-col gap-1 border-l border-white/20">
                        <span className="text-2xl md:text-3xl font-bold text-white">0%</span>
                        <span className="text-xs md:text-sm text-white/70 uppercase tracking-wider">Brokerage</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
