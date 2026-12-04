import React from 'react';
import { Plus, Bell, Calendar, Menu, ChevronDown, ShieldCheck } from 'lucide-react';
import { User, UserRole } from '../types';

interface HeaderProps {
  currentView: string;
  onOpenNewCase: () => void;
  onOpenNewAction: () => void;
  urgentCount: number;
  onNavigateToCalendar: () => void;
  currentUser: User | null;
  onOpenLoginModal: () => void;
  onOpenMobileMenu?: () => void;
}

const ROLE_BADGE_STYLE: Record<UserRole, { bg: string; label: string }> = {
  DIRECTOR: { bg: 'bg-[#AB8C52]/15 text-[#685A3F] border-[#AB8C52]/35', label: 'Director' },
  SUPERVISOR: { bg: 'bg-[#141413]/8 text-[#141413] border-[#D3D3CA]', label: 'Supervisor' },
  STUDENT: { bg: 'bg-emerald-500/12 text-emerald-800 border-emerald-500/25', label: 'Estudiante' },
  INTAKE: { bg: 'bg-amber-500/12 text-amber-800 border-amber-500/25', label: 'Admisión' },
};

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onOpenNewCase,
  onOpenNewAction,
  urgentCount,
  onNavigateToCalendar,
  currentUser,
  onOpenLoginModal,
  onOpenMobileMenu,
}) => {
  const titles: Record<string, { section: string; title: string; subtitle: string }> = {
    dashboard: {
      section: 'Operación Diaria',
      title: 'Panel de Control Jurídico',
      subtitle: 'Visión consolidada de expedientes, términos procesales y carga de trabajo',
    },
    litiga_wall: {
      section: 'Operación Diaria',
      title: 'Muro de Estados & Vigilancia Judicial',
      subtitle: 'Monitoreo diario de estados electrónicos, traslados y providencias (Rama Judicial · SAMAI · TYBA)',
    },
    cases: {
      section: 'Litigio & Gestión',
      title: 'Gestión de Expedientes y Casos',
      subtitle: 'Creación, seguimiento procesal, partes y control de actuaciones',
    },
    projects: {
      section: 'Litigio & Gestión',
      title: 'Proyectos y Tareas Legales',
      subtitle: 'Flujos por fases procesales, tablero Kanban y time-tracking legal',
    },
    calendar: {
      section: 'Operación Diaria',
      title: 'Términos y Calendario Judicial',
      subtitle: 'Cómputo de términos hábiles, audiencias y verificación procesal',
    },
    drafts: {
      section: 'Inteligencia Jurídica',
      title: 'Editor de Documentos y Borradores',
      subtitle: 'Elaboración asistida de tutelas, peticiones, memoriales y conciliaciones',
    },
    sources: {
      section: 'Inteligencia Jurídica',
      title: 'Fuentes Oficiales y Relatorías',
      subtitle: 'Normativa vigente, enlaces a SUIN-JURISCOL y buscadores jurisprudenciales',
    },
    jurisprudence: {
      section: 'Inteligencia Jurídica',
      title: 'Jurisprudencia & Líneas Hito',
      subtitle: 'Rastreo genealógico del precedente desde la Sentencia Fundadora hasta la doctrina vigente',
    },
    ai_assistant: {
      section: 'Inteligencia Jurídica',
      title: 'Asistente GlobalLegal Copilot',
      subtitle: 'Análisis cronológico de hechos, riesgos, cuestionarios y estrategia procesal',
    },
    documents: {
      section: 'Litigio & Gestión',
      title: 'Archivo y Gestión Documental',
      subtitle: 'Clasificación de piezas procesales, validación de formatos y control de cotejo',
    },
    analytics: {
      section: 'Dirección & Control',
      title: 'Analítica y Carga de Trabajo',
      subtitle: 'Métricas de productividad, tasas de resolución y distribución por ramas',
    },
    governance: {
      section: 'Dirección & Control',
      title: 'Gobernanza Institucional & Auditoría',
      subtitle: 'Trazabilidad inmutable, integraciones y protección de datos',
    },
  };

  const currentInfo = titles[currentView] || {
    section: 'Suite Jurídica',
    title: 'GlobalLegal CO',
    subtitle: 'Plataforma Inteligente de Gestión Jurídica',
  };

  const roleStyle = currentUser
    ? ROLE_BADGE_STYLE[currentUser.role] || {
        bg: 'bg-[#EAE6DD] text-[#41413F] border-[#D3D3CA]',
        label: currentUser.role,
      }
    : { bg: 'bg-[#EAE6DD] text-[#41413F] border-[#D3D3CA]', label: 'Invitado' };

  return (
    <header className="h-[70px] bg-[#F5F2EC]/78 backdrop-blur-2xl saturate-150 border-b border-[#D3D3CA]/90 px-4 sm:px-7 flex items-center justify-between gap-4 sticky top-0 z-20 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
      <div className="flex items-center gap-3.5 min-w-0">
        {onOpenMobileMenu && (
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 -ml-1 rounded-full text-[#41413F] hover:text-[#141413] hover:bg-[#EAE6DD] transition-colors btn-press shrink-0"
            aria-label="Abrir menú de navegación"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EAE6DD]/90 border border-[#D3D3CA] text-[#685A3F] text-[10px] font-semibold micro-label">
              {currentInfo.section}
            </span>
            <h2 className="font-serif text-base sm:text-xl font-normal text-[#141413] tracking-tight truncate">
              {currentInfo.title}
            </h2>
          </div>
          <p className="text-[11px] text-[#636262] hidden md:block truncate mt-0.5">
            {currentInfo.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Rama Judicial & SAMAI Live Surveillance Pill (Liquid Glass) */}
        <div className="hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass-pill text-[11px]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
          <ShieldCheck className="w-3.5 h-3.5 text-[#806430]" />
          <span className="font-semibold text-[#141413]">SAMAI · Rama</span>
          <span className="text-emerald-800 font-medium">En Línea</span>
        </div>

        {/* Urgent Deadlines Notification Bell */}
        <button
          onClick={onNavigateToCalendar}
          className="relative p-2 rounded-full text-[#41413F] hover:text-[#141413] hover:bg-[#FCFBF9] border border-transparent hover:border-[#D3D3CA] transition-colors btn-press"
          title={`${urgentCount} actuaciones próximas a vencer`}
        >
          <Bell className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          {urgentCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-[#94250E] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm ring-2 ring-[#F5F2EC] tabular-nums">
              {urgentCount}
            </span>
          )}
        </button>

        {/* Quick Action Buttons */}
        <button
          onClick={onOpenNewAction}
          className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#141413] bg-[#FCFBF9]/90 hover:bg-white border border-[#D3D3CA] hover:border-[#AB8C52] transition-colors btn-press"
        >
          <Calendar className="w-3.5 h-3.5 text-[#806430]" />
          <span>Actuación</span>
        </button>

        <button
          onClick={onOpenNewCase}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#FCFBF9] bg-[#141413] hover:bg-[#2B2926] transition-colors btn-press"
        >
          <Plus className="w-3.5 h-3.5 text-[#E8D4AE]" />
          <span className="hidden sm:inline">Nuevo Caso</span>
        </button>

        {/* User Badge */}
        <button
          onClick={onOpenLoginModal}
          className="ml-1 pl-3 pr-2.5 py-1.5 border-l border-[#D3D3CA] flex items-center gap-2.5 rounded-r-full hover:bg-[#FCFBF9]/80 transition-colors text-left cursor-pointer btn-press"
          title="Haga clic para cambiar de usuario o ver credenciales"
        >
          <div className="w-8 h-8 rounded-full bg-[#141413] text-[#E8D4AE] flex items-center justify-center font-serif font-semibold text-xs border border-[#AB8C52]/50 shrink-0">
            {currentUser
              ? currentUser.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
              : 'CJ'}
          </div>
          <div className="hidden lg:block">
            <div className="flex items-center gap-1.5">
              <p className="text-xs font-semibold text-[#141413] leading-none">
                {currentUser?.name || 'Consultorio Jurídico'}
              </p>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${roleStyle.bg}`}>
                {roleStyle.label}
              </span>
            </div>
            <p className="text-[10px] text-[#636262] leading-tight mt-0.5">
              {currentUser?.email || 'Haga clic para cambiar'}
            </p>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-[#636262] hidden lg:block" />
        </button>
      </div>
    </header>
  );
};
