'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { ShieldCheck, User, Truck, ChevronRight, Lock, KeyRound, Mail, LogIn, Globe } from 'lucide-react';
import { getFirebaseAuth } from '@/lib/firebase/config';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword } from 'firebase/auth';

import type { UserProfile } from '@/lib/types';

const DEMO_USERS: Record<string, UserProfile> = {
  admin: {
    id: 'admin1',
    firebaseUid: 'admin1',
    email: 'admin@vanos.test',
    name: 'Carlos Martínez',
    role: 'admin',
    tenantId: 'tenant1',
    isActive: true,
    language: 'es',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  worker: {
    id: 'worker1',
    firebaseUid: 'worker1',
    email: 'worker@vanos.test',
    name: 'Juan T. (Logística)',
    role: 'worker',
    tenantId: 'tenant1',
    isActive: true,
    language: 'es',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  client: {
    id: 'client1',
    firebaseUid: 'client1',
    email: 'client@vanos.test',
    name: 'María García',
    role: 'client',
    tenantId: 'tenant1',
    isActive: true,
    language: 'es',
    createdAt: new Date(),
    updatedAt: new Date()
  },
};

export default function LoginPage() {
  const router = useRouter();
  const { setUser, setDemoMode } = useAuthStore();
  const [loading, setLoading] = useState<string | null>(null);
  const [showDemo, setShowDemo] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleFirebaseAuth = async (provider: 'google' | 'email') => {
    setLoading(provider);
    setErrorMsg('');
    try {
      const auth = getFirebaseAuth();
      let userCredential;

      if (provider === 'google') {
        const googleProvider = new GoogleAuthProvider();
        userCredential = await signInWithPopup(auth, googleProvider);
      } else {
        if (!email || !password) throw new Error("Por favor introduce los credenciales");
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      }

      const fbUser = userCredential.user;
      const assignedRole = 'admin'; 
      document.cookie = `vanos-role=${assignedRole}; path=/; max-age=86400`;
      
      setDemoMode(false);
      setUser({
        id: fbUser.uid,
        firebaseUid: fbUser.uid,
        email: fbUser.email || '',
        name: fbUser.displayName || email.split('@')[0],
        role: assignedRole,
        tenantId: 'tenant1',
        isActive: true,
        language: 'es',
        createdAt: new Date(),
        updatedAt: new Date()
      });

      router.push('/admin/dashboard');

    } catch (e: any) {
      console.error(e);
      setErrorMsg(e.message || 'Error de Autenticación');
    } finally {
      setLoading(null);
    }
  };

  const handleDemoLogin = async (role: keyof typeof DEMO_USERS) => {
    setLoading(role);
    try {
      setDemoMode(true);
      
      await new Promise(resolve => setTimeout(resolve, 800));

      const user = DEMO_USERS[role];
      document.cookie = `vanos-role=${role}; path=/; max-age=86400`;
      
      setUser(user);
      router.refresh();

      if (role === 'admin') router.push('/admin/dashboard');
      if (role === 'worker') router.push('/worker/dashboard');
      if (role === 'client') router.push('/client/dashboard');
    } catch (e) {
      console.error(e);
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--bg-primary)' }}>
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: 'var(--brand-500)' }} />
        <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 rounded-full blur-3xl opacity-20" style={{ background: '#10b981' }} />
      </div>

      <div className="w-full max-w-md z-10 space-y-6">
        <div className="text-center animate-fade-in">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <span className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>V</span>
          </div>
          <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>VanOS 2.0</h1>
          <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Sistema de Gestión Multi-tenant</p>
        </div>

        <div className="glass-card p-8 animate-fade-in" style={{ animationDelay: '100ms' }}>
          
          <div className="flex flex-col gap-5">
            <h2 className="text-xl font-semibold text-center mb-2" style={{ color: 'var(--text-secondary)' }}>Iniciar Sesión</h2>
            {errorMsg && (
               <div className="p-3 text-sm rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-center">
                 {errorMsg}
               </div>
            )}
            
            <button
              disabled={loading !== null}
              onClick={() => handleFirebaseAuth('google')}
              className="w-full flex items-center justify-center gap-3 p-3 rounded-xl transition-all hover:opacity-90"
              style={{ background: 'white', color: '#1f2937', fontWeight: 600 }}
            >
              <Globe size={20} />
              Entrar con Google
            </button>

            <div className="flex items-center gap-3">
              <div className="h-[1px] flex-1 bg-white/10" />
              <div className="text-xs text-white/50 font-medium tracking-wide uppercase">O usa tu email</div>
              <div className="h-[1px] flex-1 bg-white/10" />
            </div>

            <div className="flex flex-col gap-3">
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-white/40" size={18} />
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-white/30 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none transition-all" 
                />
              </div>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3.5 text-white/40" size={18} />
                <input 
                  type="password" 
                  placeholder="Contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-white/30 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none transition-all" 
                />
              </div>
            </div>

            <button
              disabled={loading !== null}
              onClick={() => handleFirebaseAuth('email')}
              className="w-full flex items-center justify-center gap-3 p-3 rounded-xl transition-all font-semibold hover:scale-[1.02]"
              style={{ background: 'var(--brand-500)', color: 'white' }}
            >
              {loading === 'email' ? <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin border-white" /> : <LogIn size={20} />}
               Entrar
            </button>
          </div>

          <button onClick={() => setShowDemo(!showDemo)} className="w-full text-xs text-center pt-4 opacity-50 hover:opacity-100 transition-opacity">
            Modo desarrollador / Emuladores
          </button>
          
          {showDemo && (
            <div className="pt-2 space-y-3 animate-fade-in border-t border-white/10 mt-4">
               <div className="text-xs font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                 Selecciona un entorno offline (Demo)
               </div>
               
               <button
                 disabled={loading !== null}
                 onClick={() => handleDemoLogin('admin')}
                 className="w-full flex items-center gap-4 p-3 rounded-xl text-left transition-all hover:scale-[1.02]"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(79,70,229,0.05))',
                   border: '1px solid rgba(99,102,241,0.2)',
                   cursor: loading ? 'not-allowed' : 'pointer'
                 }}
               >
                 <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(99,102,241,0.15)' }}>
                   <ShieldCheck size={20} style={{ color: 'var(--brand-400)' }} />
                 </div>
                 <div className="flex-1">
                   <div className="text-sm font-bold" style={{ color: 'var(--brand-400)' }}>Portal Admin</div>
                 </div>
                 {loading === 'admin' ? <div className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--brand-400) transparent var(--brand-400) var(--brand-400)' }} /> : <ChevronRight size={16} style={{ color: 'var(--brand-400)' }} />}
               </button>

               <button
                 disabled={loading !== null}
                 onClick={() => handleDemoLogin('worker')}
                 className="w-full flex items-center gap-4 p-3 rounded-xl text-left transition-all hover:scale-[1.02]"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(5,150,105,0.05))',
                   border: '1px solid rgba(16,185,129,0.2)',
                   cursor: loading ? 'not-allowed' : 'pointer'
                 }}
               >
                 <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(16,185,129,0.15)' }}>
                   <Truck size={20} style={{ color: '#10b981' }} />
                 </div>
                 <div className="flex-1">
                   <div className="text-sm font-bold" style={{ color: '#10b981' }}>Portal Trabajador</div>
                 </div>
                 {loading === 'worker' ? <div className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#10b981 transparent #10b981 #10b981' }} /> : <ChevronRight size={16} style={{ color: '#10b981' }} />}
               </button>

               <button
                 disabled={loading !== null}
                 onClick={() => handleDemoLogin('client')}
                 className="w-full flex items-center gap-4 p-3 rounded-xl text-left transition-all hover:scale-[1.02]"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(217,119,6,0.05))',
                   border: '1px solid rgba(245,158,11,0.2)',
                   cursor: loading ? 'not-allowed' : 'pointer'
                 }}
               >
                 <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(245,158,11,0.15)' }}>
                   <User size={20} style={{ color: '#f59e0b' }} />
                 </div>
                 <div className="flex-1">
                   <div className="text-sm font-bold" style={{ color: '#f59e0b' }}>Portal Cliente</div>
                 </div>
                 {loading === 'client' ? <div className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#f59e0b transparent #f59e0b #f59e0b' }} /> : <ChevronRight size={16} style={{ color: '#f59e0b' }} />}
               </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs" style={{ color: 'var(--text-tertiary)' }}>
          <Lock size={12} />
          <span>Sistema seguro. Todas las conexiones cifradas end-to-end.</span>
        </div>
      </div>
    </div>
  );
}
