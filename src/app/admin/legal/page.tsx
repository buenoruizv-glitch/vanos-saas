'use client';

import {
  Scale, FileText, Pen, Shield, Clock, CheckCircle2,
  XCircle, AlertTriangle, Eye, Plus, Download, Send,
  User, Calendar, ChevronRight
} from 'lucide-react';
import { formatDate } from '@/lib/utils/format';

const demoContracts = [
  {
    id: 'ctr-001',
    type: 'rental',
    title: 'Contrato de Alquiler — BK-2026-00142',
    client: 'María García López',
    status: 'signed',
    signedAt: new Date('2026-04-10T10:15:00'),
    expiresAt: new Date('2026-04-20'),
    signatures: 2,
    totalSignatures: 2,
  },
  {
    id: 'ctr-002',
    type: 'rental',
    title: 'Contrato de Alquiler — BK-2026-00143',
    client: 'Pedro Ruiz Hernández',
    status: 'pending',
    signedAt: null,
    expiresAt: new Date('2026-04-18'),
    signatures: 0,
    totalSignatures: 2,
  },
  {
    id: 'ctr-003',
    type: 'damage',
    title: 'Acta de Daños — VEH-003',
    client: 'Ana Martín Sanz',
    status: 'signed',
    signedAt: new Date('2026-04-08T16:30:00'),
    expiresAt: null,
    signatures: 3,
    totalSignatures: 3,
  },
  {
    id: 'ctr-004',
    type: 'insurance',
    title: 'Póliza Seguro Premium — BK-2026-00142',
    client: 'María García López',
    status: 'signed',
    signedAt: new Date('2026-04-10T10:20:00'),
    expiresAt: new Date('2026-04-20'),
    signatures: 1,
    totalSignatures: 1,
  },
];

const statusStyles: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  signed: { color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)', icon: CheckCircle2 },
  pending: { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)', icon: Clock },
  expired: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)', icon: XCircle },
  voided: { color: '#71717a', bg: 'rgba(113, 113, 122, 0.1)', icon: XCircle },
};

const typeLabels: Record<string, string> = {
  rental: 'Alquiler',
  damage: 'Daños',
  insurance: 'Seguro',
  checkin: 'Check-in',
  checkout: 'Check-out',
};

export default function LegalPage() {
  const stats = {
    total: demoContracts.length,
    signed: demoContracts.filter((c) => c.status === 'signed').length,
    pending: demoContracts.filter((c) => c.status === 'pending').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>LegalTech</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            Sistema de firma digital eIDAS · Contratos, actas y documentos legales
          </p>
        </div>
        <button className="btn btn-primary">
          <Plus size={16} />
          Nuevo Documento
        </button>
      </div>

      {/* eIDAS banner */}
      <div
        className="p-5 rounded-xl animate-fade-in flex items-center gap-4"
        style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.06), rgba(16, 185, 129, 0.04))',
          border: '1px solid rgba(99, 102, 241, 0.15)',
        }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)' }}
        >
          <Shield size={22} style={{ color: 'var(--brand-400)' }} />
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Firma Digital eIDAS Compliant
          </div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
            Todos los documentos firmados tienen validez legal en la UE · Certificado de firma con sello temporal · Hash SHA-256
          </div>
        </div>
        <div className="badge badge-success">
          <CheckCircle2 size={10} />
          Certificado activo
        </div>
      </div>

      {/* Stats */}
      <div className="grid-stats stagger-children">
        {[
          { title: 'Total documentos', value: stats.total, color: 'var(--text-primary)', icon: FileText },
          { title: 'Firmados', value: stats.signed, color: '#10b981', icon: CheckCircle2 },
          { title: 'Pendientes de firma', value: stats.pending, color: '#f59e0b', icon: Clock },
          { title: 'Plantillas', value: 5, color: 'var(--brand-400)', icon: FileText },
        ].map((stat, i) => (
          <div key={stat.title} className="stat-card">
            <stat.icon size={18} style={{ color: stat.color, marginBottom: 8 }} />
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{stat.title}</div>
            <div className="text-2xl font-bold mt-1" style={{ color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Contracts Table */}
      <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: '200ms' }}>
        <div className="p-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Documentos Recientes</h3>
          <button className="btn btn-sm btn-ghost" style={{ color: 'var(--text-tertiary)' }}>
            Ver todos <ChevronRight size={14} />
          </button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Documento</th>
              <th>Tipo</th>
              <th>Cliente</th>
              <th>Estado</th>
              <th>Firmas</th>
              <th>Fecha</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {demoContracts.map((contract, i) => {
              const style = statusStyles[contract.status] || statusStyles.pending;
              const StatusIcon = style.icon;
              return (
                <tr key={contract.id} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ background: 'var(--surface-3)' }}
                      >
                        <FileText size={16} style={{ color: 'var(--text-tertiary)' }} />
                      </div>
                      <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {contract.title}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-neutral">{typeLabels[contract.type] || contract.type}</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <User size={12} style={{ color: 'var(--text-tertiary)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{contract.client}</span>
                    </div>
                  </td>
                  <td>
                    <div className="badge" style={{ color: style.color, background: style.bg, borderColor: `${style.color}30` }}>
                      <StatusIcon size={11} />
                      {contract.status === 'signed' ? 'Firmado' : contract.status === 'pending' ? 'Pendiente' : contract.status}
                    </div>
                  </td>
                  <td>
                    <span className="text-sm font-mono" style={{ color: 'var(--text-secondary)' }}>
                      {contract.signatures}/{contract.totalSignatures}
                    </span>
                  </td>
                  <td className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {contract.signedAt ? formatDate(contract.signedAt, 'short') : '—'}
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button className="btn btn-sm btn-ghost" title="Ver"><Eye size={14} /></button>
                      <button className="btn btn-sm btn-ghost" title="Descargar"><Download size={14} /></button>
                      {contract.status === 'pending' && (
                        <button className="btn btn-sm btn-primary" style={{ padding: '4px 10px' }} title="Enviar para firma">
                          <Send size={13} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
