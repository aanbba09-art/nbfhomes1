'use client';

import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

export function FloatingPostButton() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <Link
            href="/post-property"
            className="md:hidden fixed bottom-6 right-6 z-50 flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 text-white rounded-full shadow-2xl font-bold text-sm uppercase tracking-wide hover:scale-105 transition-transform animate-shine"
            style={{
                backgroundSize: '200% 100%',
            }}
        >
            <Plus className="w-5 h-5" />
            <span>Post Property</span>
            <style jsx>{`
        @keyframes shine {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        .animate-shine {
          animation: shine 3s linear infinite;
        }
      `}</style>
        </Link>
    );
}
