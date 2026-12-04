import React, { useState } from 'react';
import {
  LayoutDashboard,
  Briefcase,
  CalendarClock,
  FileText,
  Bot,
  FolderArchive,
  BarChart3,
  RotateCcw,
  Scale,
  ShieldCheck,
  BookOpen,
  Radio,
  Kanban,
  Building2,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  Sparkles,
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onSelectView: (view: string) => void;
  onResetDb: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  shortLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  badgeTone?: 'emerald' | 'blue' | 'amber' | 'purple';
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onSelectView,
  onResetDb,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const menuGroups: MenuGroup[] = [
    {
      title: 'Operación Diaria',
      items: [
        { id: 'dashboard', label: 'Panel de Control', icon: LayoutDashboard },
        { id: 'litiga_wall', label: 'Muro de Estados', icon: Radio, badge: 'Hoy', badgeTone: 'emerald' },
        { id: 'calendar', label: 'Términos y Calendario', icon: CalendarClock },
      ],
    },
    {
      title: 'Litigio & Gestión',
      items: [
        { id: 'cases', label: 'Casos y Expedientes', icon: Briefcase },
        { id: 'projects', label: 'Proyectos (Lemon)', icon: Kanban, badge: 'Ágil', badgeTone: 'purple' },
        { id: 'documents', label: 'Gestión Documental', icon: FolderArchive },
      ],
    },
    {
      title: 'Inteligencia Jurídica',
      items: [
        { id: 'drafts', label: 'Editor de Borradores', icon: FileText },
        { id: 'ai_assistant', label: 'Asistente Copilot IA', icon: Bot, badge: 'IA', badgeTone: 'blue' },
        { id: 'jurisprudence', label: 'Jurisprudencia Hito', icon: Scale, badge: 'Líneas', badgeTone: 'amber' },
        { id: 'sources', label: 'Fuentes Oficiales', icon: BookOpen },
      ],
    },
    {
      title: 'Dirección & Control',
      items: [
        { id: 'analytics', label: 'Analítica Jurídica', icon: BarChart3 },
        { id: 'governance', label: 'Gobierno & Auditoría', icon: ShieldCheck },
      ],
    },
  ];

  const badgeClasses: Record<string, string> = {
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    blue: 'bg-[#AB8C52]/20 text-[#E8D4AE] border-[#AB8C52]/40',
    amber: 'bg-[#AB8C52]/15 text-[#E8D4AE] border-[#AB8C52]/35',
    purple: 'bg-white/10 text-[#F5F2EC] border-white/20',
  };

  const handleNavClick = (id: string) => {
    onSelectView(id);
    onCloseMobile?.();
  };

  const renderSidebarBody = (isDrawer: boolean) => {
    const isCompact = !isDrawer && collapsed;

    return (
      <div className="flex flex-col h-full bg-[#141413] text-[#D5D2CA] select-none">
        {/* Brand Header */}
        <div className="relative isolate overflow-hidden border-b border-white/[0.08] bg-gradient-to-b from-[#1C1B19] to-[#141413] px-4 py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-7 -top-8 h-24 w-24 rounded-full bg-[#AB8C52]/15 blur-2xl"
          />

          <div className={`relative flex items-center ${isCompact ? 'justify-center' : 'justify-between'} gap-2`}>
            <button
              onClick={() => handleNavClick('landing')}
              className="flex items-center gap-3 text-left group min-w-0 focus:outline-none"
              title="Ir a la portada principal"
            >
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#AB8C52]/45 bg-[#1F1D19] text-[#E8D4AE] shadow-sm transition-colors duration-150 group-hover:bg-[#AB8C52] group-hover:text-[#141413]">
                <Scale className="h-4 w-4" />
              </div>

              {!isCompact && (
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h1 className="font-serif text-lg font-semibold tracking-tight text-[#FCFBF9] truncate leading-none">
                      GlobalLegal
                    </h1>
                    <span className="rounded-full border border-[#AB8C52]/40 bg-[#AB8C52]/15 px-1.5 py-0.5 text-[9px] font-mono tracking-widest text-[#E8D4AE]">
                      CO
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="h-px w-3 bg-[#AB8C52]" />
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#B0A38B] truncate">
                      Atelier LegalTech
                    </p>
                  </div>
                </div>
              )}
            </button>

            {isDrawer ? (
              <button
                onClick={onCloseMobile}
                className="p-1.5 rounded-full text-[#B0A38B] hover:text-[#FCFBF9] hover:bg-white/10 transition-colors btn-press"
                aria-label="Cerrar menú"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              !isCompact && (
                <button
                  onClick={() => setCollapsed(true)}
                  className="hidden lg:flex p-1.5 rounded-full text-[#B0A38B] hover:text-[#FCFBF9] hover:bg-white/10 transition-colors btn-press"
                  title="Contraer barra lateral"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              )
            )}
          </div>

          {isCompact && (
            <button
              onClick={() => setCollapsed(false)}
              className="mt-3 w-full hidden lg:flex items-center justify-center p-1.5 rounded-full text-[#B0A38B] hover:text-[#FCFBF9] hover:bg-white/10 transition-colors btn-press"
              title="Expandir barra lateral"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Perfil Corporativo (Liquid Glass Dark) */}
        {!isCompact ? (
          <div className="px-3.5 pt-3.5">
            <div className="p-3 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/[0.09] flex items-center justify-between gap-2 shadow-inner">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-full bg-[#AB8C52]/15 border border-[#AB8C52]/35 flex items-center justify-center shrink-0">
                  <Building2 className="w-3.5 h-3.5 text-[#E8D4AE]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#FCFBF9] truncate">Perfil Corporativo</p>
                  <p className="text-[10px] text-[#B0A38B] font-mono truncate">NIT 900.841.230-1</p>
                </div>
              </div>
              <span
                className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)] shrink-0"
                title="Vigilancia Judicial Activa"
              />
            </div>
          </div>
        ) : (
          <div className="px-2 pt-3 flex justify-center">
            <div
              className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center relative"
              title="Perfil Corporativo · Vigilancia Activa"
            >
              <Building2 className="w-4 h-4 text-[#E8D4AE]" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
          </div>
        )}

        {/* Navigation Groups */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {menuGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              {!isCompact ? (
                <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B0A38B]/80">
                  {group.title}
                </div>
              ) : (
                <div className="mx-2 my-1 border-t border-white/[0.08]" />
              )}

              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    title={isCompact ? item.label : undefined}
                    className={`group relative w-full flex items-center ${
                      isCompact ? 'justify-center px-2 py-2.5' : 'justify-between px-3 py-2.5'
                    } rounded-xl text-[12.5px] font-medium transition-colors duration-150 btn-press ${
                      isActive
                        ? 'bg-[#FCFBF9]/[0.1] text-[#FCFBF9] font-semibold border border-[#AB8C52]/40 shadow-sm'
                        : 'text-[#C8C3B8] hover:bg-white/[0.05] hover:text-[#FCFBF9] border border-transparent'
                    }`}
                  >
                    {isActive && !isCompact && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#AB8C52]"
                      />
                    )}
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isActive ? 'text-[#E8D4AE]' : 'text-[#8E887D] group-hover:text-[#E8D4AE]'
                        }`}
                      />
                      {!isCompact && <span className="truncate">{item.label}</span>}
                    </div>
                    {!isCompact && item.badge && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-semibold border ${
                          isActive
                            ? 'bg-[#AB8C52] text-[#141413] border-[#AB8C52]'
                            : badgeClasses[item.badgeTone || 'emerald']
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* System Status & Quick Reset */}
        <div className="p-3.5 border-t border-white/[0.08] bg-[#10100F] space-y-2.5">
          <button
            onClick={onResetDb}
            className={`w-full flex items-center justify-center gap-2 ${
              isCompact ? 'p-2' : 'px-3 py-2.5'
            } text-xs font-medium rounded-full text-[#D5D2CA] bg-white/[0.04] hover:bg-white/[0.09] hover:text-[#FCFBF9] transition-colors border border-white/[0.09] btn-press`}
            title="Restablece expedientes y actuaciones a los datos semilla ficticios"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0 text-[#AB8C52]" />
            {!isCompact && <span>Restablecer Datos Demo</span>}
          </button>

          {!isCompact && (
            <div className="text-[10px] text-[#B0A38B] text-center flex items-center justify-center gap-1.5 pt-0.5 tracking-wider">
              <Sparkles className="w-3 h-3 text-[#AB8C52]" />
              <span>Ley 1581 · Ley 2213 · CGP</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col h-screen border-r border-[#2B2925] shadow-xl shrink-0 transition-[width] duration-200 ease-out ${
          collapsed ? 'w-[76px]' : 'w-64'
        }`}
      >
        {renderSidebarBody(false)}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#141413]/65 backdrop-blur-sm animate-backdrop-enter"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl border-r border-[#2B2925] drawer-panel">
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
};
