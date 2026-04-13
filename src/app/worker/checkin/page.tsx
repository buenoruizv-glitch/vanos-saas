'use client';

import { useState } from 'react';
import {
  Camera, Upload, CheckCircle2, ChevronRight, ChevronLeft,
  Truck, User, CreditCard, Fuel, Gauge, AlertTriangle,
  Droplets, Zap, Wind, MapPin, Clock, FileText
} from 'lucide-react';

type Step = 'vehicle' | 'exterior' | 'interior' | 'levels' | 'photos' | 'signature' | 'complete';

const steps: { key: Step; label: string }[] = [
  { key: 'vehicle', label: 'Vehículo' },
  { key: 'exterior', label: 'Exterior' },
  { key: 'interior', label: 'Interior' },
  { key: 'levels', label: 'Niveles' },
  { key: 'photos', label: 'Fotos' },
  { key: 'signature', label: 'Firma' },
  { key: 'complete', label: 'Completo' },
];

const exteriorChecks = [
  'Carrocería sin golpes visibles',
  'Parabrisas y cristales íntegros',
  'Luces delanteras funcionan',
  'Luces traseras funcionan',
  'Neumáticos en buen estado',
  'Matrícula visible y legible',
  'Toldo / awning correcto',
  'Portabicicletas (si aplica)',
];

const interiorChecks = [
  'Tapicería limpia y sin daños',
  'Cocina completa (fogones, fregadero)',
  'Nevera funciona correctamente',
  'Baño / ducha operativo',
  'Cama hecha con sábanas',
  'Extintor visible y vigente',
  'Botiquín de primeros auxilios',
  'Manual del vehículo presente',
];

export default function CheckinPage() {
  const [currentStep, setCurrentStep] = useState<Step>('vehicle');
  const [exteriorChecked, setExteriorChecked] = useState<Set<number>>(new Set());
  const [interiorChecked, setInteriorChecked] = useState<Set<number>>(new Set());
  const [isSigning, setIsSigning] = useState(false);

  const stepIndex = steps.findIndex((s) => s.key === currentStep);
  const progress = ((stepIndex + 1) / steps.length) * 100;

  const toggleExterior = (i: number) => {
    const next = new Set(exteriorChecked);
    next.has(i) ? next.delete(i) : next.add(i);
    setExteriorChecked(next);
  };

  const toggleInterior = (i: number) => {
    const next = new Set(interiorChecked);
    next.has(i) ? next.delete(i) : next.add(i);
    setInteriorChecked(next);
  };

  const handleNext = async () => {
    if (stepIndex === steps.length - 2) {
      // Step: Signature -> Complete
      setIsSigning(true);
      try {
        const payload = {
          documentId: `chk_${Date.now()}`,
          clientId: 'client1',
          contractType: 'checkin_van',
          signatureBase64: 'signature_mock_base64_data',
          agreedToTerms: true,
          contentSnapshot: {
            exterior: Array.from(exteriorChecked),
            interior: Array.from(interiorChecked)
          }
        };

        const res = await fetch('/api/legal/sign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error('Fallo al procesar firma eIDAS');
        
        setCurrentStep('complete');
      } catch (error) {
        console.error(error);
        alert('Hubo un problema registrando la firma en Firebase.');
      } finally {
        setIsSigning(false);
      }
    } else {
      setCurrentStep(steps[stepIndex + 1]?.key || 'complete');
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Check-in</h1>
        <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
          VW Grand California · 1234-ABC · María García
        </p>
      </div>

      {/* Progress */}
      <div className="animate-fade-in">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium" style={{ color: '#10b981' }}>
            Paso {stepIndex + 1} de {steps.length}
          </span>
          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{steps[stepIndex].label}</span>
        </div>
        <div className="w-full rounded-full overflow-hidden" style={{ height: 4, background: 'var(--surface-3)' }}>
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #10b981, #34d399)' }}
          />
        </div>
        <div className="flex items-center gap-1 mt-2">
          {steps.map((s, i) => (
            <div
              key={s.key}
              className="flex-1 h-1 rounded-full"
              style={{ background: i <= stepIndex ? '#10b981' : 'var(--surface-4)' }}
            />
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="glass-card p-5 animate-fade-in">
        {currentStep === 'vehicle' && (
          <div className="space-y-4">
            <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>Datos del Vehículo</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg" style={{ background: 'var(--surface-2)' }}>
                <Truck size={16} style={{ color: 'var(--text-tertiary)', marginBottom: 4 }} />
                <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Vehículo</div>
                <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>VW Grand California</div>
              </div>
              <div className="p-3 rounded-lg" style={{ background: 'var(--surface-2)' }}>
                <FileText size={16} style={{ color: 'var(--text-tertiary)', marginBottom: 4 }} />
                <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Matrícula</div>
                <div className="text-sm font-semibold font-mono" style={{ color: 'var(--text-primary)' }}>1234-ABC</div>
              </div>
              <div className="p-3 rounded-lg" style={{ background: 'var(--surface-2)' }}>
                <User size={16} style={{ color: 'var(--text-tertiary)', marginBottom: 4 }} />
                <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Cliente</div>
                <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>María García López</div>
              </div>
              <div className="p-3 rounded-lg" style={{ background: 'var(--surface-2)' }}>
                <Gauge size={16} style={{ color: 'var(--text-tertiary)', marginBottom: 4 }} />
                <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Km actuales</div>
                <div className="text-sm font-semibold font-mono" style={{ color: 'var(--text-primary)' }}>42,350 km</div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'exterior' && (
          <div className="space-y-3">
            <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>Inspección Exterior</h3>
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Marca cada punto verificado</p>
            {exteriorChecks.map((check, i) => (
              <button
                key={i}
                className="w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all"
                style={{
                  background: exteriorChecked.has(i) ? 'rgba(16,185,129,0.08)' : 'var(--surface-2)',
                  border: `1px solid ${exteriorChecked.has(i) ? 'rgba(16,185,129,0.3)' : 'var(--border-subtle)'}`,
                  cursor: 'pointer',
                }}
                onClick={() => toggleExterior(i)}
              >
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                  style={{
                    background: exteriorChecked.has(i) ? '#10b981' : 'var(--surface-4)',
                    border: `1px solid ${exteriorChecked.has(i) ? '#10b981' : 'var(--border-default)'}`,
                  }}
                >
                  {exteriorChecked.has(i) && <CheckCircle2 size={12} className="text-white" />}
                </div>
                <span
                  className="text-sm"
                  style={{ color: exteriorChecked.has(i) ? '#10b981' : 'var(--text-secondary)' }}
                >
                  {check}
                </span>
              </button>
            ))}
          </div>
        )}

        {currentStep === 'interior' && (
          <div className="space-y-3">
            <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>Inspección Interior</h3>
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Verifica cada elemento del habitáculo</p>
            {interiorChecks.map((check, i) => (
              <button
                key={i}
                className="w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all"
                style={{
                  background: interiorChecked.has(i) ? 'rgba(16,185,129,0.08)' : 'var(--surface-2)',
                  border: `1px solid ${interiorChecked.has(i) ? 'rgba(16,185,129,0.3)' : 'var(--border-subtle)'}`,
                  cursor: 'pointer',
                }}
                onClick={() => toggleInterior(i)}
              >
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                  style={{
                    background: interiorChecked.has(i) ? '#10b981' : 'var(--surface-4)',
                    border: `1px solid ${interiorChecked.has(i) ? '#10b981' : 'var(--border-default)'}`,
                  }}
                >
                  {interiorChecked.has(i) && <CheckCircle2 size={12} className="text-white" />}
                </div>
                <span
                  className="text-sm"
                  style={{ color: interiorChecked.has(i) ? '#10b981' : 'var(--text-secondary)' }}
                >
                  {check}
                </span>
              </button>
            ))}
          </div>
        )}

        {currentStep === 'levels' && (
          <div className="space-y-4">
            <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>Niveles y Consumibles</h3>
            {[
              { icon: Fuel, label: 'Combustible', value: 85, color: '#10b981', unit: '%' },
              { icon: Droplets, label: 'Agua Limpia', value: 100, color: '#3b82f6', unit: '%' },
              { icon: Droplets, label: 'Aguas Grises', value: 10, color: '#71717a', unit: '%' },
              { icon: Zap, label: 'Batería auxiliar', value: 95, color: '#f59e0b', unit: '%' },
              { icon: Wind, label: 'Gas (bombona)', value: 70, color: '#a855f7', unit: '%' },
            ].map((level) => (
              <div key={level.label} className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <level.icon size={14} style={{ color: level.color }} />
                    <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{level.label}</span>
                  </div>
                  <span className="text-sm font-bold" style={{ color: level.color }}>
                    {level.value}{level.unit}
                  </span>
                </div>
                <div className="w-full rounded-full overflow-hidden" style={{ height: 6, background: 'var(--surface-3)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${level.value}%`, background: level.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {currentStep === 'photos' && (
          <div className="space-y-4">
            <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>Fotografías</h3>
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              Toma fotos de cada ángulo del vehículo
            </p>
            <div className="grid grid-cols-2 gap-3">
              {['Frontal', 'Trasera', 'Lateral Izq.', 'Lateral Der.', 'Interior cab.', 'Habitáculo', 'Cocina', 'Baño'].map((angle) => (
                <button
                  key={angle}
                  className="aspect-square rounded-xl flex flex-col items-center justify-center gap-2"
                  style={{
                    background: 'var(--surface-2)',
                    border: '2px dashed var(--border-default)',
                    cursor: 'pointer',
                  }}
                >
                  <Camera size={24} style={{ color: 'var(--text-tertiary)' }} />
                  <span className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>{angle}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {currentStep === 'signature' && (
          <div className="space-y-4">
            <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>Firma Digital</h3>
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              El cliente firma para confirmar el estado del vehículo (eIDAS compliant)
            </p>
            <div
              className="rounded-xl flex items-center justify-center"
              style={{
                height: 200,
                background: 'var(--surface-2)',
                border: '2px dashed var(--border-default)',
              }}
            >
              <div className="text-center">
                <FileText size={32} style={{ color: 'var(--text-tertiary)', margin: '0 auto' }} />
                <p className="text-sm mt-2" style={{ color: 'var(--text-tertiary)' }}>Toca para firmar</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-lg" style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)' }}>
              <CheckCircle2 size={14} style={{ color: 'var(--brand-400)' }} />
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                Hash SHA-256 · Sello temporal certificado · Validez legal UE (eIDAS)
              </span>
            </div>
          </div>
        )}

        {currentStep === 'complete' && (
          <div className="text-center py-8 space-y-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
              style={{ background: 'rgba(16,185,129,0.1)', border: '2px solid rgba(16,185,129,0.3)' }}
            >
              <CheckCircle2 size={32} style={{ color: '#10b981' }} />
            </div>
            <h3 className="text-lg font-bold" style={{ color: '#10b981' }}>
              ¡Check-in completado!
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
              El contrato ha sido firmado y documentado correctamente.
              <br />El cliente ha recibido una copia por email.
            </p>
            <button className="btn btn-primary mx-auto">Ver resumen</button>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      {currentStep !== 'complete' && (
        <div className="flex gap-3">
          <button
            className="btn btn-secondary flex-1"
            disabled={stepIndex === 0 || isSigning}
            onClick={() => setCurrentStep(steps[stepIndex - 1]?.key || 'vehicle')}
          >
            <ChevronLeft size={16} />
            Anterior
          </button>
          <button
            className="btn btn-primary flex-1"
            disabled={isSigning}
            onClick={handleNext}
            style={{ 
              background: isSigning ? 'var(--surface-4)' : '#10b981', 
              borderColor: isSigning ? 'var(--surface-4)' : '#10b981',
              color: isSigning ? 'var(--text-tertiary)' : 'white'
            }}
          >
            {isSigning ? 'Firmando...' : (stepIndex === steps.length - 2 ? 'Finalizar' : 'Siguiente')}
            {!isSigning && <ChevronRight size={16} />}
          </button>
        </div>
      )}
    </div>
  );
}
