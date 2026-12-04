import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  maxWidthClass?: string;
  children: React.ReactNode;
}

/**
 * Contenedor unificado para modales con entrada fluida centrada (scale 0.96 -> 1),
 * cierre con tecla Escape y desenfoque de fondo consistente.
 */
export const ModalShell: React.FC<ModalShellProps> = ({
  isOpen,
  onClose,
  maxWidthClass = 'max-w-2xl',
  children,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-backdrop-enter"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full ${maxWidthClass} animate-modal-enter my-auto`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

interface ToastBannerProps {
  toast: { id?: number; message: string; type: 'success' | 'error' | 'info' } | null;
  onDismiss: () => void;
}

/**
 * Notificación flotante con entrada desde arriba, barra de progreso y cierre rápido.
 */
export const ToastBanner: React.FC<ToastBannerProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  const palette =
    toast.type === 'success'
      ? 'bg-[#141413]/92 text-[#FCFBF9] border-emerald-400/40 shadow-elevated'
      : toast.type === 'error'
      ? 'bg-[#2A1210]/95 text-rose-50 border-rose-400/40 shadow-elevated'
      : 'bg-[#141413]/92 text-[#F5F2EC] border-[#AB8C52]/45 shadow-elevated';

  const barColor =
    toast.type === 'success'
      ? 'bg-emerald-400'
      : toast.type === 'error'
      ? 'bg-rose-400'
      : 'bg-[#AB8C52]';

  return (
    <div
      key={toast.id ?? toast.message}
      className={`fixed top-4 right-4 z-[60] max-w-md overflow-hidden rounded-2xl border backdrop-blur-xl shadow-elevated animate-toast-enter ${palette}`}
    >
      <div className="px-4 py-3 flex items-center gap-3 text-xs font-semibold">
        <span className="shrink-0">
          {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
          {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400" />}
          {toast.type === 'info' && <Info className="w-4 h-4 text-[#AB8C52]" />}
        </span>
        <span className="leading-snug">{toast.message}</span>
        <button
          onClick={onDismiss}
          className="ml-1 p-1 rounded-lg hover:bg-white/10 transition-colors shrink-0 btn-press"
          aria-label="Cerrar notificación"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="h-[2px] w-full bg-white/10">
        <div className={`h-full w-full ${barColor} animate-toast-progress`} />
      </div>
    </div>
  );
};

/**
 * Esqueleto de carga para el Dashboard ejecutivo (evita saltos de layout).
 */
export const DashboardSkeleton: React.FC = () => (
  <div className="p-6 max-w-7xl mx-auto space-y-6">
    <div className="h-24 rounded-2xl skeleton-shimmer" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="liquid-glass rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="h-3 w-24 rounded-md skeleton-shimmer" />
            <div className="h-9 w-9 rounded-full skeleton-shimmer" />
          </div>
          <div className="h-8 w-16 rounded-lg skeleton-shimmer" />
          <div className="h-3 w-full rounded-md skeleton-shimmer" />
        </div>
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 liquid-glass rounded-2xl p-6 space-y-4">
        <div className="h-5 w-56 rounded-md skeleton-shimmer" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-36 rounded-xl skeleton-shimmer" />
          <div className="h-36 rounded-xl skeleton-shimmer" />
        </div>
      </div>
      <div className="lg:col-span-4 liquid-glass rounded-2xl p-6 space-y-3">
        <div className="h-5 w-44 rounded-md skeleton-shimmer" />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-1.5">
            <div className="h-3 w-full rounded skeleton-shimmer" />
            <div className="h-2 w-full rounded-full skeleton-shimmer" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

/**
 * Esqueleto de tabla para Casos y Gestión Documental.
 */
export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div className="p-5 space-y-3">
    {Array.from({ length: rows }).map((_, i) => (
      <div
        key={i}
        className="flex items-center justify-between gap-4 py-3 border-b border-slate-100 last:border-none"
      >
        <div className="flex items-center gap-3 flex-1">
          <div className="w-9 h-9 rounded-xl skeleton-shimmer shrink-0" />
          <div className="space-y-2 flex-1 max-w-sm">
            <div className="h-3.5 w-3/4 rounded skeleton-shimmer" />
            <div className="h-2.5 w-1/2 rounded skeleton-shimmer" />
          </div>
        </div>
        <div className="hidden md:block h-5 w-24 rounded-full skeleton-shimmer" />
        <div className="hidden sm:block h-4 w-28 rounded skeleton-shimmer" />
        <div className="h-7 w-20 rounded-lg skeleton-shimmer" />
      </div>
    ))}
  </div>
);

/**
 * Esqueleto para listas de tarjetas (Calendario / Analítica).
 */
export const CardsSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <div className="space-y-3">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-4 space-y-2.5 shadow-card">
        <div className="flex items-center gap-2">
          <div className="h-5 w-28 rounded-md skeleton-shimmer" />
          <div className="h-5 w-20 rounded-full skeleton-shimmer" />
        </div>
        <div className="h-4 w-2/3 rounded skeleton-shimmer" />
        <div className="h-3 w-1/2 rounded skeleton-shimmer" />
      </div>
    ))}
  </div>
);
