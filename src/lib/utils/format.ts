// ============================================================
// VanOS 2.0 — Formatting Utilities
// ============================================================

export function formatCurrency(amount: number, currency: string = 'EUR'): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(num: number, decimals: number = 0): string {
  return new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

export function formatPercent(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatDate(date: Date | string, style: 'short' | 'long' | 'relative' = 'short'): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  if (style === 'relative') {
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'Ahora mismo';
    if (minutes < 60) return `Hace ${minutes}min`;
    if (hours < 24) return `Hace ${hours}h`;
    if (days < 7) return `Hace ${days}d`;
  }

  if (style === 'long') {
    return d.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  return d.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatKm(km: number): string {
  if (km >= 1000) {
    return `${(km / 1000).toFixed(1)}k km`;
  }
  return `${km.toLocaleString('es-ES')} km`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}min`;
}

export function formatBookingNumber(num: number): string {
  const year = new Date().getFullYear();
  return `BK-${year}-${num.toString().padStart(5, '0')}`;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getVehicleStatusColor(status: string): string {
  const colors: Record<string, string> = {
    available: 'text-emerald-400',
    rented: 'text-blue-400',
    maintenance: 'text-amber-400',
    transit: 'text-purple-400',
    cleaning: 'text-cyan-400',
  };
  return colors[status] || 'text-zinc-400';
}

export function getVehicleStatusBg(status: string): string {
  const colors: Record<string, string> = {
    available: 'bg-emerald-500/10 border-emerald-500/20',
    rented: 'bg-blue-500/10 border-blue-500/20',
    maintenance: 'bg-amber-500/10 border-amber-500/20',
    transit: 'bg-purple-500/10 border-purple-500/20',
    cleaning: 'bg-cyan-500/10 border-cyan-500/20',
  };
  return colors[status] || 'bg-zinc-500/10 border-zinc-500/20';
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    available: 'Disponible',
    rented: 'Alquilada',
    maintenance: 'En Mantenimiento',
    transit: 'En Tránsito',
    cleaning: 'Limpieza',
    pending: 'Pendiente',
    confirmed: 'Confirmada',
    active: 'Activa',
    completed: 'Completada',
    cancelled: 'Cancelada',
    disputed: 'Disputada',
  };
  return labels[status] || status;
}
