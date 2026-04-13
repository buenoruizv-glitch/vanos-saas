'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone, AlertCircle, MapPin, Shield, ChevronRight, MessageCircle, Wrench, CheckCircle2 } from 'lucide-react';

export default function EmergencyPage() {
  const [sosStatus, setSosStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSOS = () => {
    setSosStatus('sending');
    setTimeout(() => {
      setSosStatus('sent');
      // In a real app, this would call /api/emergency/sos
    }, 1500);
  };

  return (
    <div className="space-y-5">
      {/* SOS Button */}
      <div className="text-center py-6 animate-fade-in">
        <button
          onClick={sosStatus === 'idle' ? handleSOS : undefined}
          disabled={sosStatus !== 'idle'}
          className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center transition-all ${
            sosStatus !== 'idle' ? 'scale-95 grayscale-[0.5]' : 'hover:scale-105 active:scale-95'
          }`}
          style={{
            background: sosStatus === 'sent' 
              ? 'linear-gradient(135deg, #10b981, #059669)' 
              : 'linear-gradient(135deg, #ef4444, #dc2626)',
            boxShadow: sosStatus === 'sent'
              ? '0 0 40px rgba(16, 185, 129, 0.3)'
              : '0 0 40px rgba(239, 68, 68, 0.3), 0 0 80px rgba(239, 68, 68, 0.1)',
            border: '3px solid rgba(255,255,255,0.1)',
            cursor: sosStatus === 'idle' ? 'pointer' : 'default',
          }}
        >
          <div className="text-center">
            {sosStatus === 'idle' && (
              <>
                <AlertCircle size={36} className="text-white mx-auto mb-1" />
                <span className="text-lg font-bold text-white">SOS</span>
              </>
            )}
            {sosStatus === 'sending' && (
              <div className="w-8 h-8 border-3 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
            )}
            {sosStatus === 'sent' && (
              <>
                <CheckCircle2 size={36} className="text-white mx-auto mb-1" />
                <span className="text-sm font-bold text-white uppercase">Enviado</span>
              </>
            )}
          </div>
        </button>
        <p className="text-sm mt-4" style={{ color: 'var(--text-secondary)' }}>
          {sosStatus === 'sent' 
            ? 'Mensaje de emergencia recibido. Te contactamos en breve.' 
            : 'Pulsa para alertar al equipo de soporte'}
        </p>
        <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>
          Tu ubicación se compartirá automáticamente
        </p>
      </div>

      {/* Direct Actions */}
      <div className="space-y-3 animate-fade-in" style={{ animationDelay: '200ms' }}>
        <h3 className="text-xs font-semibold uppercase" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.06em' }}>
          Contacto directo
        </h3>

        <a
          href="tel:+34900123456"
          className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all hover:bg-red-500/10"
          style={{
            background: 'rgba(239, 68, 68, 0.06)',
            border: '1px solid rgba(239, 68, 68, 0.15)',
            textDecoration: 'none',
          }}
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(239,68,68,0.12)' }}>
            <Phone size={22} style={{ color: '#ef4444' }} />
          </div>
          <div className="flex-1">
            <div className="text-sm font-bold" style={{ color: '#ef4444' }}>Llamar a Emergencias</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Línea directa 24h · +34 900 123 456</div>
          </div>
          <ChevronRight size={16} style={{ color: '#ef4444' }} />
        </a>

        <Link href="/client/chat" style={{ textDecoration: 'none' }}>
          <div
            className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all hover:translate-x-1"
            style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)', cursor: 'pointer' }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(99,102,241,0.1)' }}>
              <MessageCircle size={22} style={{ color: '#6366f1' }} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Chat con soporte</div>
              <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Respuesta media: 2 min</div>
            </div>
            <ChevronRight size={16} style={{ color: 'var(--text-tertiary)' }} />
          </div>
        </Link>

        <button
          onClick={() => alert('Se ha avisado a la asistencia en carretera. Mantén las luces de emergencia encendidas.')}
          className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all hover:translate-x-1"
          style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)', cursor: 'pointer' }}
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(245,158,11,0.1)' }}>
            <Wrench size={22} style={{ color: '#f59e0b' }} />
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Asistencia en carretera</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Grúa, mecánico, neumáticos</div>
          </div>
          <ChevronRight size={16} style={{ color: 'var(--text-tertiary)' }} />
        </button>
      </div>


      {/* Location Card */}
      <div
        className="p-4 rounded-xl animate-fade-in"
        style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)', animationDelay: '300ms' }}
      >
        <div className="flex items-center gap-2 mb-2">
          <MapPin size={14} style={{ color: '#f59e0b' }} />
          <span className="text-xs font-semibold" style={{ color: 'var(--text-tertiary)' }}>Tu ubicación actual</span>
        </div>
        <div className="text-sm" style={{ color: 'var(--text-primary)' }}>AP-7, km 234 · Tarragona</div>
        <div className="text-xs font-mono mt-1" style={{ color: 'var(--text-tertiary)' }}>41.1189°N, 1.2445°E</div>
      </div>

      {/* Insurance */}
      <div
        className="p-4 rounded-xl animate-fade-in flex items-center gap-4"
        style={{ background: 'rgba(99,102,241,0.04)', border: '1px solid rgba(99,102,241,0.12)', animationDelay: '400ms' }}
      >
        <Shield size={20} style={{ color: 'var(--brand-400)' }} />
        <div>
          <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Seguro Premium activo</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Cobertura total sin franquicia · Póliza #SP-20260142</div>
        </div>
      </div>
    </div>
  );
}
