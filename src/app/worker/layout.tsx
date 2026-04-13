'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ClipboardCheck, Truck, Sparkles, Package, MessageCircle,
  Menu, X, User, Bell, LogOut, ChevronRight, Home
} from 'lucide-react';

const navItems = [
  { href: '/worker/dashboard', label: 'Inicio', icon: Home },
  { href: '/worker/checkin', label: 'Check-in / Check-out', icon: ClipboardCheck },
  { href: '/worker/tasks', label: 'Tareas', icon: Sparkles },
  { href: '/worker/inventory', label: 'Inventario', icon: Package },
  { href: '/worker/chat', label: 'Soporte', icon: MessageCircle },
];

export default function WorkerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        <div className="flex items-center gap-3">
          <button
            className="md:hidden btn btn-sm btn-ghost"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
              }}
            >
              <Truck size={16} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                VanOS <span className="text-xs font-normal" style={{ color: '#10b981' }}>Worker</span>
              </div>
              <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Portal Trabajador</div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="btn btn-sm btn-ghost relative">
            <Bell size={18} style={{ color: 'var(--text-secondary)' }} />
            <span
              className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-white flex items-center justify-center"
              style={{ background: '#ef4444', fontSize: '0.6rem', fontWeight: 700 }}
            >
              2
            </span>
          </button>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
            >
              JT
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Juan Torres</div>
              <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Logística · Madrid</div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{ background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)' }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 h-full p-4 animate-fade-in"
            style={{ background: 'var(--surface-1)', borderRight: '1px solid var(--border-subtle)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1 mt-4">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                  <div
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg"
                    style={{
                      background: pathname === item.href ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                      color: pathname === item.href ? '#10b981' : 'var(--text-secondary)',
                    }}
                  >
                    <item.icon size={18} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Bottom Tab Bar / Content */}
      <main style={{ padding: '24px 20px 100px', maxWidth: 1200, margin: '0 auto' }}>
        {children}
      </main>

      {/* Bottom Navigation (mobile-first UX for workers) */}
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
            return (
              <Link key={item.href} href={item.href}>
                <div className="flex flex-col items-center gap-1 px-3 py-1.5" style={{ minWidth: 56 }}>
                  <item.icon
                    size={20}
                    style={{ color: isActive ? '#10b981' : 'var(--text-tertiary)' }}
                  />
                  <span
                    className="text-xs font-medium"
                    style={{
                      color: isActive ? '#10b981' : 'var(--text-tertiary)',
                      fontSize: '0.65rem',
                    }}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <div
                      className="w-1 h-1 rounded-full"
                      style={{ background: '#10b981' }}
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
