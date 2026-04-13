'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home, Gauge, BookOpen, ShoppingBag, AlertCircle,
  Menu, X, Bell, User, ChevronDown
} from 'lucide-react';

const navItems = [
  { href: '/client/dashboard', label: 'Mi Viaje', icon: Home },
  { href: '/client/telemetry', label: 'Telemetría', icon: Gauge },
  { href: '/client/guides', label: 'Guías', icon: BookOpen },
  { href: '/client/extras', label: 'Extras', icon: ShoppingBag },
  { href: '/client/emergency', label: 'Emergencia', icon: AlertCircle },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Top Bar */}
      <header
        className="glass-card"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          borderRadius: 0,
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          padding: '0 20px',
          height: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
          >
            <Home size={16} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              VanOS <span className="text-xs font-normal" style={{ color: '#f59e0b' }}>Companion</span>
            </div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Tu viaje en ruta</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="btn btn-sm btn-ghost relative">
            <Bell size={18} style={{ color: 'var(--text-secondary)' }} />
          </button>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
            >
              MG
            </div>
            <span className="text-sm font-medium hidden sm:block" style={{ color: 'var(--text-primary)' }}>
              María G.
            </span>
          </div>
        </div>
      </header>

      <main style={{ padding: '20px 16px 100px', maxWidth: 600, margin: '0 auto' }}>
        {children}
      </main>

      {/* Bottom Nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 glass-card"
        style={{
          borderRadius: 0,
          borderBottom: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          padding: '8px 0',
          zIndex: 40,
        }}
      >
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const isEmergency = item.href.includes('emergency');
            const color = isEmergency ? '#ef4444' : isActive ? '#f59e0b' : 'var(--text-tertiary)';

            return (
              <Link key={item.href} href={item.href}>
                <div
                  className="flex flex-col items-center gap-1 px-3 py-1.5"
                  style={{ minWidth: 56 }}
                >
                  {isEmergency ? (
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center -mt-4"
                      style={{ background: '#ef4444', boxShadow: '0 0 12px rgba(239,68,68,0.4)' }}
                    >
                      <AlertCircle size={20} className="text-white" />
                    </div>
                  ) : (
                    <item.icon size={20} style={{ color }} />
                  )}
                  <span
                    className="text-xs font-medium"
                    style={{ color, fontSize: '0.6rem' }}
                  >
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
