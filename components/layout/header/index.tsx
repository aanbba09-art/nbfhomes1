'use client';

import { useState, useEffect } from 'react';
import MobileMenu from './mobile-menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LogoSvg } from './logo-svg';
import { NavItem } from '@/lib/types';
import { Collection } from '@/lib/types';
import { User } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import AuthModal from '@/components/auth/auth-modal';
import { NotificationBadge } from '@/components/ui/notification-badge';
import { useRealtime } from '@/lib/realtime-context';
import { ThemeToggle } from '@/components/theme-toggle';

export const navItems: NavItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'All Properties',
    href: '/shop',
  },
  {
    label: 'Post Property',
    href: '/post-property',
  },
];

interface HeaderProps {
  collections: Collection[];
}

export function Header({ collections }: HeaderProps) {
  const pathname = usePathname();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full pointer-events-auto">
        {/* Glassmorphism Background Container */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-md shadow-sm" />

        <div className="relative z-10 grid grid-cols-3 items-center w-full px-4 py-2 md:grid-cols-12 md:gap-8 md:px-8 md:py-4">

          {/* Mobile: Left - Menu Button */}
          <div className="flex items-center justify-start md:hidden">
            <MobileMenu collections={collections} />
          </div>

          {/* Mobile: Center - Logo | Desktop: Left - Logo */}
          <div className="flex items-center justify-center md:col-span-3 xl:col-span-2 md:justify-start">
            <Link href="/" prefetch>
              <div className="relative w-[120px] h-10 md:w-[160px] md:h-14">
                <img
                  src="/nbf-logo.png"
                  alt="NBF Homes Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </Link>
          </div>

          {/* Desktop: Right - Nav & Actions */}
          <nav className="hidden md:flex justify-end items-center md:col-span-9 xl:col-span-10">
            <div className="flex items-center gap-1 p-1.5 bg-white/50 border border-white/20 shadow-sm rounded-full transition-all hover:bg-white/80">
              <ul className="flex items-center">
                {navItems.map(item => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'block px-5 py-2.5 text-xs font-bold tracking-widest uppercase rounded-full transition-all duration-300',
                        item.href === '/post-property'
                          ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:shadow-xl hover:scale-105 animate-pulse'
                          : pathname === item.href
                            ? 'bg-black text-white shadow-md transform scale-105'
                            : 'text-neutral-600 hover:bg-neutral-100 hover:text-black'
                      )}
                      prefetch
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="w-px h-6 bg-neutral-200 mx-2" />
              <ThemeToggle />
              {mounted && user && <NotificationBadge />}
              <div className="pr-1.5 pl-1">
                {mounted && user ? (
                  <Link href="/profile" className="relative flex items-center justify-center w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors text-neutral-900 overflow-hidden" title={user.email}>
                    {user.user_metadata?.avatar_url ? (
                      <img
                        src={user.user_metadata.avatar_url}
                        alt="Profile"
                        className="absolute inset-0 w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <User className="w-4 h-4" />
                    )}
                  </Link>
                ) : (
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="px-4 py-2 text-xs font-bold uppercase tracking-widest bg-black text-white rounded-full hover:bg-neutral-800 transition-colors"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          </nav>

          {/* Mobile: Right - User/Cart Actions */}
          <div className="flex items-center justify-end md:hidden gap-2">
            <ThemeToggle />
            {mounted && user ? (
              <Link href="/profile" className="relative flex items-center justify-center w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors text-neutral-900 overflow-hidden border border-neutral-200">
                {user.user_metadata?.avatar_url ? (
                  <img
                    src={user.user_metadata.avatar_url}
                    alt="Profile"
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </Link>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors text-neutral-900 border border-neutral-200"
              >
                <User className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
}
