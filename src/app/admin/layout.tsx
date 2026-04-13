'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  Truck,
  Calendar,
  Users,
  MapPin,
  BarChart3,
  Settings,
  TrendingUp,
  Scale,
  ShoppingBag,
  Wrench,
  Bell,
  Search,
  ChevronLeft,
  ChevronRight,
  Menu,
  LogOut,
  Zap,
  Globe,
} from 'lucide-react';

const navSections = [
  {
    title: 'Principal',
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Flota', href: '/admin/fleet', icon: Truck },
      { label: 'Reservas', href: '/admin/bookings', icon: Calendar },
      { label: 'Clientes', href: '/admin/clients', icon: Users },
      { label: 'Sedes', href: '/admin/locations', icon: MapPin },
    ],
  },
  {
    title: 'Operaciones',
    items: [
      { label: 'Mantenimiento', href: '/admin/maintenance', icon: Wrench },
      { label: 'Revenue Mgmt', href: '/admin/revenue', icon: TrendingUp },
      { label: 'Marketplace', href: '/admin/marketplace', icon: ShoppingBag },
    ],
  },
  {
    title: 'Avanzado',
    items: [
      { label: 'Analytics Oracle', href: '/admin/analytics', icon: BarChart3 },
      { label: 'LegalTech', href: '/admin/legal', icon: Scale },
      { label: 'Configuración', href: '/admin/settings', icon: Settings },
    ],
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-0)' }}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'open' : ''}`}
        style={{ width: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)' }}
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 36,
              height: 36,
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, var(--brand-600), var(--brand-400))',
            }}
          >
            <Zap size={20} className="text-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                VanOS
              </span>
              <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                Fleet Management
              </span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navSections.map((section) => (
            <div key={section.title}>
              {!collapsed && <div className="sidebar-section-title">{section.title}</div>}
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`sidebar-item ${isActive ? 'active' : ''}`}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={20} />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Collapse Toggle */}
        <div
          className="p-3 border-t hidden lg:block"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="sidebar-item w-full"
            style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            {!collapsed && <span>Colapsar</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className="main-content"
        style={{
          marginLeft: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
        }}
      >
        {/* Header */}
        <header className="header">
          <div className="flex items-center gap-4">
            <button
              className="btn-ghost btn-icon lg:hidden"
              onClick={() => setMobileOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 36,
                height: 36,
                borderRadius: 'var(--radius-md)',
              }}
            >
              <Menu size={20} />
            </button>

            {/* Search Bar */}
            <div className="relative hidden md:block" style={{ width: 320 }}>
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--text-tertiary)' }}
              />
              <input
                type="text"
                placeholder="Buscar vehículo, reserva, cliente..."
                className="input"
                style={{ paddingLeft: 36, background: 'var(--surface-2)', height: 38 }}
              />
              <kbd
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs px-1.5 py-0.5 rounded"
                style={{
                  background: 'var(--surface-4)',
                  color: 'var(--text-tertiary)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.65rem',
                }}
              >
                ⌘K
              </kbd>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live indicator */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
              }}
            >
              <div className="pulse-dot" />
              <span className="text-xs font-medium" style={{ color: 'var(--status-success)' }}>
                IoT Live
              </span>
            </div>

            {/* Notifications */}
            <button
              className="relative"
              style={{
                width: 36,
                height: 36,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              <Bell size={20} />
              <span
                className="absolute -top-0.5 -right-0.5 w-4 h-4 text-xs font-bold rounded-full flex items-center justify-center text-white"
                style={{ background: 'var(--status-error)', fontSize: '0.6rem' }}
              >
                3
              </span>
            </button>

            {/* Language */}
            <button
              className="hidden sm:flex"
              style={{
                width: 36,
                height: 36,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              <Globe size={20} />
            </button>

            {/* User Avatar */}
            <div
              className="flex items-center gap-2 cursor-pointer px-2 py-1 rounded-lg"
              style={{ transition: 'background var(--transition-fast)' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--surface-3)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{
                  background: 'linear-gradient(135deg, var(--brand-600), var(--brand-400))',
                }}
              >
                CM
              </div>
              <div className="hidden sm:block">
                <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Carlos M.
                </div>
                <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                  Admin
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
