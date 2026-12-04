import React, { useState, useRef, useEffect } from 'react';
import { 
  User, 
  UserRole 
} from '../types';
import { 
  ShieldCheck, 
  GraduationCap, 
  UserCheck, 
  Briefcase, 
  ClipboardList, 
  Mail, 
  LogOut, 
  Check, 
  X,
  Lock,
  Eye,
  EyeOff,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { api } from '../services/api';
import { ModalShell } from './ui/PremiumPrimitives';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onLoginSuccess: (user: User) => void;
  onLogoutSuccess: () => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

const DEMO_ACCOUNTS: Array<{
  email: string;
  name: string;
  role: UserRole;
  roleLabel: string;
  description: string;
  icon: any;
  color: string;
}> = [
  {
    email: 'estudiante@demo.local',
    name: 'Valeria Morales',
    role: 'STUDENT',
    roleLabel: 'Estudiante en Práctica',
    description: 'Casos asignados, actuaciones y redacción de borradores supervisados.',
    icon: GraduationCap,
    color: 'emerald'
  },
  {
    email: 'supervision@demo.local',
    name: 'Dr. Andrés Gómez',
    role: 'SUPERVISOR',
    roleLabel: 'Docente Supervisor',
    description: 'Aprobación de expedientes, convalidación procesal y términos.',
    icon: UserCheck,
    color: 'blue'
  },
  {
    email: 'coordinacion@demo.local',
    name: 'Dra. Camila Restrepo',
    role: 'DIRECTOR',
    roleLabel: 'Directora de Consultorio',
    description: 'Supervisión integral, gobernanza, bitácora y analítica del despacho.',
    icon: Briefcase,
    color: 'purple'
  },
  {
    email: 'recepcion@demo.local',
    name: 'Felipe Hernández',
    role: 'INTAKE',
    roleLabel: 'Recepción y Admisión',
    description: 'Registro inicial de usuarios y autorización de Habeas Data.',
    icon: ClipboardList,
    color: 'amber'
  }
];

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
  onLogoutSuccess,
  onShowToast
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedAccountName, setSelectedAccountName] = useState<string | null>(null);
  
  const passwordInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setErrorMessage(null);
      if (!email && DEMO_ACCOUNTS.length > 0) {
        setEmail(DEMO_ACCOUNTS[0].email);
        setSelectedAccountName(DEMO_ACCOUNTS[0].name);
      }
      setPassword('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectAccount = (acc: typeof DEMO_ACCOUNTS[0]) => {
    setEmail(acc.email);
    setSelectedAccountName(acc.name);
    setPassword('');
    setErrorMessage(null);
    setTimeout(() => {
      passwordInputRef.current?.focus();
    }, 100);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim()) {
      setErrorMessage('Por favor ingrese o seleccione su correo electrónico.');
      return;
    }

    if (!password) {
      setErrorMessage('La contraseña es obligatoria. Por seguridad, no se permite el acceso sin contraseña.');
      passwordInputRef.current?.focus();
      return;
    }

    try {
      setLoading(true);
      const res = await api.login(email.trim(), password);
      onLoginSuccess(res.user);
      onShowToast(`Acceso concedido: Bienvenido(a), ${res.user.name} (${res.user.roleName || res.user.role})`);
      setPassword('');
      onClose();
    } catch (err: any) {
      const msg = err.message || 'Contraseña incorrecta o credenciales inválidas.';
      setErrorMessage(msg);
      onShowToast(msg, 'error');
      setPassword('');
      passwordInputRef.current?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setLoading(true);
      await api.logout();
      onLogoutSuccess();
      onShowToast('Sesión finalizada exitosamente.', 'info');
      onClose();
    } catch (err: any) {
      onShowToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} maxWidthClass="max-w-xl">
      <div className="liquid-glass-dark text-[#F5F2EC] rounded-3xl w-full p-7 overflow-hidden relative">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-36 bg-[#AB8C52]/18 blur-3xl rounded-full pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.1] relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#AB8C52]/20 text-[#E8D4AE] flex items-center justify-center border border-[#AB8C52]/40">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-xl text-[#FCFBF9] flex items-center gap-2">
                Acceso Seguro a GlobalLegal CO
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#AB8C52]/20 text-[#E8D4AE] border border-[#AB8C52]/40">
                  RBAC
                </span>
              </h3>
              <p className="text-xs text-[#B0A38B]">
                Identificación de usuario y contraseña obligatoria
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#B0A38B] hover:text-[#FCFBF9] rounded-full hover:bg-white/10 transition-colors btn-press"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Estado actual de la sesión (si existe) */}
        {currentUser && (
          <div className="my-4 p-4 bg-white/[0.05] rounded-2xl border border-white/[0.1] flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#B0A38B] font-medium">Sesión activa actualmente:</p>
              <p className="font-serif text-base text-[#FCFBF9]">{currentUser.name}</p>
              <p className="text-xs text-[#E8D4AE] font-medium">
                {currentUser.email} · {currentUser.roleName || currentUser.role}
              </p>
            </div>
            <button
              onClick={handleLogout}
              disabled={loading}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-rose-200 bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/30 transition-colors btn-press"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        )}

        {/* Selección de Cuenta o Perfil */}
        <div className="space-y-3 mt-5">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-semibold text-[#D5D2CA] micro-label">
              1. Seleccione Perfil o Ingrese su Correo
            </h4>
            <span className="text-[11px] text-[#E8D4AE] font-mono">Clave demo: Demo123!</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {DEMO_ACCOUNTS.map((acc) => {
              const Icon = acc.icon;
              const isSelected = email === acc.email;
              return (
                <button
                  type="button"
                  key={acc.email}
                  disabled={loading}
                  onClick={() => handleSelectAccount(acc)}
                  className={`p-3 rounded-2xl border text-left transition-colors relative flex flex-col justify-between btn-press ${
                    isSelected
                      ? 'border-[#AB8C52] bg-[#AB8C52]/15 ring-1 ring-[#AB8C52]/50'
                      : 'border-white/[0.1] bg-white/[0.04] hover:border-white/[0.22] hover:bg-white/[0.07]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1.5 rounded-full bg-[#141413] text-[#E8D4AE] border border-[#AB8C52]/35 shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold text-[11px] text-[#FCFBF9] truncate">
                        {acc.roleLabel}
                      </span>
                    </div>
                    {isSelected && <span className="w-2 h-2 rounded-full bg-[#AB8C52] shrink-0" />}
                  </div>
                  <p className="text-xs font-medium text-[#D5D2CA] truncate">{acc.name}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Formulario de Autenticación con Contraseña Obligatoria */}
        <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#D5D2CA] mb-1.5">
              Correo Electrónico Institucional
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3 text-[#B0A38B]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrorMessage(null);
                }}
                placeholder="ejemplo@demo.local o usuario institucional"
                className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-[#141413]/85 text-[#FCFBF9] border border-white/[0.14] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#AB8C52] focus:border-transparent transition-colors"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-medium text-[#D5D2CA]">
                Contraseña de Acceso <span className="text-rose-400">*</span>
              </label>
              <span className="text-[11px] text-[#B0A38B]">Requerida para autorizar ingreso</span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3 text-[#B0A38B]" />
              <input
                ref={passwordInputRef}
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrorMessage(null);
                }}
                placeholder="Introduzca su contraseña..."
                className="w-full pl-10 pr-10 py-2.5 text-xs bg-[#141413]/85 text-[#FCFBF9] border border-white/[0.14] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#AB8C52] focus:border-transparent transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-[#B0A38B] hover:text-[#FCFBF9] transition-colors"
                title={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mensaje de error visible */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2 animate-view-enter">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || !password || !email}
              className="w-full py-3.5 px-5 rounded-full bg-[#AB8C52] hover:bg-[#C2A267] text-[#141413] font-bold text-xs tracking-wider uppercase disabled:opacity-40 transition-colors flex items-center justify-center gap-2 btn-press"
            >
              <span>
                {loading ? 'Verificando Credenciales...' : 'Validar Contraseña e Ingresar'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        <div className="mt-5 pt-3.5 border-t border-white/[0.1] text-[11px] text-[#B0A38B] flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#AB8C52]" />
            Cifrado con Scrypt / AES-256
          </span>
          <span>Ley 1581 de 2012 & 2113 de 2021</span>
        </div>
      </div>
    </ModalShell>
  );
};
