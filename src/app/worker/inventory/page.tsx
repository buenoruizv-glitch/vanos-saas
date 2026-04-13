'use client';

import { Package, Plus, Search, AlertTriangle, CheckCircle2, Minus } from 'lucide-react';

const inventoryItems = [
  { id: 1, name: 'Papel higiénico', unit: 'rollos', stock: 24, minStock: 10, category: 'baño' },
  { id: 2, name: 'Jabón manos líquido', unit: 'unidades', stock: 8, minStock: 5, category: 'baño' },
  { id: 3, name: 'Juego sábanas 140cm', unit: 'juegos', stock: 6, minStock: 4, category: 'ropa cama' },
  { id: 4, name: 'Toallas medianas', unit: 'unidades', stock: 12, minStock: 8, category: 'ropa cama' },
  { id: 5, name: 'Gas butano (bombona)', unit: 'bombonas', stock: 3, minStock: 2, category: 'consumibles' },
  { id: 6, name: 'Líquido limpiacristales', unit: 'litros', stock: 2, minStock: 3, category: 'limpieza' },
  { id: 7, name: 'Bayetas multiusos', unit: 'pack', stock: 5, minStock: 3, category: 'limpieza' },
  { id: 8, name: 'Aceite motor 5W-30', unit: 'litros', stock: 4, minStock: 5, category: 'mecánica' },
  { id: 9, name: 'Pastillas de freno', unit: 'juegos', stock: 1, minStock: 2, category: 'mecánica' },
  { id: 10, name: 'Botiquín primeros auxilios', unit: 'unidades', stock: 6, minStock: 6, category: 'seguridad' },
];

const categoryColors: Record<string, string> = {
  baño: '#3b82f6', 'ropa cama': '#a855f7', consumibles: '#f59e0b',
  limpieza: '#10b981', mecánica: '#ef4444', seguridad: '#ec4899',
};

export default function InventoryPage() {
  const lowStock = inventoryItems.filter((i) => i.stock <= i.minStock);

  return (
    <div className="space-y-5">
      <div className="animate-fade-in">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Inventario</h1>
        <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
          {inventoryItems.length} artículos · {lowStock.length} con stock bajo
        </p>
      </div>

      {lowStock.length > 0 && (
        <div
          className="p-4 rounded-xl animate-fade-in"
          style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={16} style={{ color: '#ef4444' }} />
            <span className="text-sm font-semibold" style={{ color: '#ef4444' }}>Stock bajo ({lowStock.length})</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {lowStock.map((item) => (
              <span key={item.id} className="badge" style={{ color: '#ef4444', background: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.2)' }}>
                {item.name}: {item.stock}/{item.minStock}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3 stagger-children">
        {inventoryItems.map((item) => {
          const isLow = item.stock <= item.minStock;
          const color = categoryColors[item.category] || '#71717a';

          return (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 rounded-xl"
              style={{
                background: 'var(--surface-1)',
                border: `1px solid ${isLow ? 'rgba(239,68,68,0.2)' : 'var(--border-subtle)'}`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: `${color}14`, border: `1px solid ${color}25` }}
              >
                <Package size={18} style={{ color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{item.name}</span>
                  {isLow && <AlertTriangle size={12} style={{ color: '#ef4444' }} />}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                  {item.category} · mín: {item.minStock} {item.unit}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button className="w-7 h-7 rounded-lg flex items-center justify-center border-0 cursor-pointer" style={{ background: 'var(--surface-3)' }}>
                  <Minus size={14} style={{ color: 'var(--text-tertiary)' }} />
                </button>
                <span
                  className="text-base font-bold min-w-[32px] text-center"
                  style={{ color: isLow ? '#ef4444' : 'var(--text-primary)' }}
                >
                  {item.stock}
                </span>
                <button className="w-7 h-7 rounded-lg flex items-center justify-center border-0 cursor-pointer" style={{ background: '#10b981' }}>
                  <Plus size={14} className="text-white" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
