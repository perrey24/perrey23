import React, { useState } from 'react';
import {
  Briefcase,
  Clock,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  ArrowUpRight,
  Scale,
  UserCheck,
  Layers,
  Flame,
  CheckCircle2,
  Radio,
  Building2,
  ChevronRight,
  Copy,
  Check,
} from 'lucide-react';
import { DashboardMetrics } from '../types';
import { INITIAL_JUDICIAL_STATES } from '../services/judicialStates';
import { DashboardSkeleton } from './ui/PremiumPrimitives';

interface DashboardViewProps {
  metrics: DashboardMetrics | null;
  loading: boolean;
  onNavigateToCases: () => void;
  onNavigateToCalendar: () => void;
  onNavigateToLitigaWall?: () => void;
  onToggleAction: (id: string) => void;
  onSelectCase: (caseId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  metrics,
  loading,
  onNavigateToCases,
  onNavigateToCalendar,
  onNavigateToLitigaWall,
  onToggleAction,
  onSelectCase,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (loading || !metrics) {
    return <DashboardSkeleton />;
  }

  const areaColors: Record<string, string> = {
    laboral: 'bg-[#141413]',
    civil: 'bg-[#AB8C52]',
    penal: 'bg-[#94250E]',
    administrativo: 'bg-[#868154]',
    constitucional: 'bg-[#685A3F]',
    familia: 'bg-[#806430]',
    comercial: 'bg-[#41413F]',
    tributario: 'bg-[#B0A38B]',
  };

  const totalActions = metrics.pendingActionsCount + metrics.completedActionsCount || 1;
  const effectivenessPct = Math.round((metrics.completedActionsCount / totalActions) * 100);

  const handleCopy = (e: React.MouseEvent, id: string, text: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="p-5 sm:p-7 lg:p-8 max-w-7xl mx-auto space-y-7">
      {/* Command Banner Ejecutivo — Liquid Glass Dark */}
      <div className="relative overflow-hidden liquid-glass-dark text-[#F5F2EC] p-6 sm:p-7 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 w-64 h-64 rounded-full bg-[#AB8C52]/18 blur-3xl"
        />
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#AB8C52]/18 border border-[#AB8C52]/40 text-[#E8D4AE] flex items-center justify-center shrink-0">
            <Radio className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-serif text-lg sm:text-xl text-[#FCFBF9] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#AB8C52]" />
                Perfil Corporativo
              </span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 font-semibold flex items-center gap-1.5 micro-label">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Vigilancia Activa
              </span>
              <span className="text-[11px] text-[#B0A38B] font-mono">NIT 900.841.230-1</span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#D5D2CA] mt-1.5 max-w-2xl leading-relaxed">
              Extracción diaria de estados electrónicos en Rama Judicial, SAMAI y despachos del país
              (CGP Art. 118).
            </p>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2.5 self-stretch md:self-auto justify-end">
          {onNavigateToLitigaWall && (
            <button
              onClick={onNavigateToLitigaWall}
              className="px-5 py-3 rounded-full bg-[#AB8C52] hover:bg-[#C2A267] text-[#141413] text-xs font-bold tracking-wide flex items-center gap-1.5 transition-colors btn-press"
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Muro de Estados (Litiga)</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Banner de Alerta Crítica — Liquid Glass Warm */}
      {metrics.upcomingDeadlinesCount > 0 && (
        <div className="relative overflow-hidden p-5 rounded-2xl liquid-glass-warm border-[#94250E]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#94250E]" />
          <div className="flex items-center gap-3.5 pl-2">
            <div className="w-10 h-10 rounded-full bg-[#94250E] text-white flex items-center justify-center shrink-0">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-serif text-base sm:text-lg text-[#141413]">
                Atención Procesal: {metrics.upcomingDeadlinesCount} actuación(es) vencida(s) o
                próximas a vencer
              </h4>
              <p className="text-xs text-[#41413F] mt-0.5 leading-relaxed">
                Revise el calendario para verificar los términos y radicar los memoriales
                correspondientes en término hábil.
              </p>
            </div>
          </div>
          <button
            onClick={onNavigateToCalendar}
            className="px-4 py-2.5 rounded-full bg-[#94250E] hover:bg-[#7A1E0B] text-white text-xs font-semibold shrink-0 flex items-center gap-1.5 transition-colors btn-press"
          >
            <span>Ver Calendario</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* KPI Cards — Cuadros en Liquid Glass */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Casos */}
        <div
          onClick={onNavigateToCases}
          className="liquid-glass p-6 rounded-2xl card-interactive cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-semibold text-[#636262] micro-label">
              Total Expedientes
            </span>
            <div className="w-9 h-9 rounded-full bg-[#EAE6DD] text-[#141413] border border-[#D3D3CA] flex items-center justify-center group-hover:bg-[#141413] group-hover:text-[#FCFBF9] group-hover:border-[#141413] transition-colors">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-display-serif text-4xl font-normal text-[#141413] tabular-nums">
              {metrics.totalCases}
            </span>
            <span className="text-xs font-medium text-[#636262]">registrados</span>
          </div>
          <div className="mt-4 pt-3.5 border-t border-[#D3D3CA]/80 flex items-center justify-between text-xs text-[#41413F]">
            <span>
              Activos:{' '}
              <strong className="text-[#141413]">
                {metrics.activeCases + metrics.inProgressCases}
              </strong>
            </span>
            <span>
              Cerrados: <strong className="text-[#141413]">{metrics.closedCases}</strong>
            </span>
          </div>
        </div>

        {/* En Trámite / Fallo */}
        <div className="liquid-glass p-6 rounded-2xl card-interactive">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-semibold text-[#636262] micro-label">
              En Trámite o Fallo
            </span>
            <div className="w-9 h-9 rounded-full bg-[#AB8C52]/15 text-[#806430] border border-[#AB8C52]/35 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-display-serif text-4xl font-normal text-[#141413] tabular-nums">
              {metrics.inProgressCases + metrics.inRulingCases}
            </span>
            <span className="text-xs font-semibold text-[#806430]">con actuaciones vivas</span>
          </div>
          <div className="mt-4 pt-3.5 border-t border-[#D3D3CA]/80 flex items-center justify-between text-xs text-[#41413F]">
            <span>
              Para Fallo: <strong className="text-[#141413]">{metrics.inRulingCases}</strong>
            </span>
            <span>
              Suspendidos: <strong className="text-[#141413]">{metrics.suspendedCases}</strong>
            </span>
          </div>
        </div>

        {/* Términos Críticos */}
        <div
          onClick={onNavigateToCalendar}
          className="liquid-glass p-6 rounded-2xl card-interactive cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-semibold text-[#636262] micro-label">
              Términos Críticos
            </span>
            <div className="w-9 h-9 rounded-full bg-[#94250E]/10 text-[#94250E] border border-[#94250E]/25 flex items-center justify-center group-hover:bg-[#94250E] group-hover:text-white transition-colors">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-display-serif text-4xl font-normal text-[#94250E] tabular-nums">
              {metrics.upcomingDeadlinesCount}
            </span>
            <span className="text-xs font-semibold text-[#94250E]">en &le; 3 días o vencidos</span>
          </div>
          <div className="mt-4 pt-3.5 border-t border-[#D3D3CA]/80 flex items-center justify-between text-xs text-[#41413F]">
            <span>
              Pendientes: <strong className="text-[#141413]">{metrics.pendingActionsCount}</strong>
            </span>
            <span className="text-[#806430] font-semibold group-hover:underline">Revisar →</span>
          </div>
        </div>

        {/* Gestiones Cumplidas */}
        <div className="liquid-glass p-6 rounded-2xl card-interactive">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-semibold text-[#636262] micro-label">
              Gestiones Cumplidas
            </span>
            <div className="w-9 h-9 rounded-full bg-emerald-500/12 text-emerald-700 border border-emerald-500/25 flex items-center justify-center">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-display-serif text-4xl font-normal text-emerald-800 tabular-nums">
              {metrics.completedActionsCount}
            </span>
            <span className="text-xs font-medium text-[#636262]">
              de {totalActions} ({effectivenessPct}%)
            </span>
          </div>
          <div className="mt-4 pt-4 border-t border-[#D3D3CA]/80">
            <div className="w-full h-1.5 bg-[#EAE6DD] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#806430] rounded-full animate-bar-grow"
                style={{ width: `${effectivenessPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid Principal (12 columnas) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Columna Principal (8 spans): Muro de Estados + Vencimientos */}
        <div className="lg:col-span-8 space-y-6">
          {/* Litiga Live Estados Procesales Widget (Liquid Glass) */}
          <div className="liquid-glass rounded-3xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D3D3CA]/80 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#141413] text-[#E8D4AE] flex items-center justify-center shrink-0">
                  <Radio className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-[#141413] flex items-center gap-2.5 flex-wrap">
                    Muro de Estados Electrónicos
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/12 text-emerald-800 font-semibold border border-emerald-500/25 micro-label">
                      Hoy · 08:00 AM
                    </span>
                  </h3>
                  <p className="text-xs text-[#636262] mt-0.5">
                    Monitoreo activo sincronizado con Rama Judicial & SAMAI
                  </p>
                </div>
              </div>

              {onNavigateToLitigaWall && (
                <button
                  onClick={onNavigateToLitigaWall}
                  className="text-xs font-semibold text-[#806430] hover:text-[#141413] flex items-center gap-1 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#F5F2EC] border border-[#D3D3CA] transition-colors btn-press"
                >
                  <span>Ver todos ({INITIAL_JUDICIAL_STATES.length})</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INITIAL_JUDICIAL_STATES.slice(0, 2).map((st) => (
                <div
                  key={st.id}
                  onClick={onNavigateToLitigaWall}
                  className="p-5 rounded-2xl border border-[#D3D3CA] bg-[#FCFBF9]/90 hover:bg-white hover:border-[#AB8C52] flex flex-col justify-between group cursor-pointer card-interactive"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] font-semibold text-[#141413] bg-[#EAE6DD] px-2.5 py-1 rounded-full border border-[#D3D3CA] inline-flex items-center gap-1.5">
                        <span>{st.caseNumber}</span>
                        <button
                          onClick={(e) => handleCopy(e, st.id, st.caseNumber)}
                          className="text-[#636262] hover:text-[#141413] transition-colors"
                          title="Copiar radicado"
                        >
                          {copiedId === st.id ? (
                            <Check className="w-3 h-3 text-emerald-700" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 ${
                          st.urgency === 'critico'
                            ? 'bg-[#94250E]/12 text-[#94250E] border border-[#94250E]/25'
                            : 'bg-[#AB8C52]/15 text-[#685A3F] border border-[#AB8C52]/35'
                        }`}
                      >
                        {st.daysRemaining} {st.daysRemaining === 1 ? 'día hábil' : 'días hábiles'}
                      </span>
                    </div>

                    <p className="font-serif text-base text-[#141413] line-clamp-1 group-hover:text-[#806430] transition-colors">
                      {st.processTitle}
                    </p>
                    <p className="text-[11px] text-[#636262] truncate mt-0.5">{st.authority}</p>

                    <div className="mt-3 p-3 rounded-xl bg-[#F5F2EC]/80 border border-[#DFDCD4] text-xs text-[#41413F]">
                      <p className="font-semibold text-[#141413] text-[11px]">{st.actType}</p>
                      <p className="text-[11px] text-[#636262] line-clamp-1 mt-0.5">{st.summary}</p>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-[#DFDCD4] flex items-center justify-between text-[11px] text-[#636262]">
                    <span className="font-mono text-[10px]">Fijado: {st.stateDate}</span>
                    <span className="text-[#806430] font-semibold flex items-center gap-0.5">
                      Ver detalle <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lista de actuaciones y vencimientos urgentes (Liquid Glass) */}
          <div className="liquid-glass rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#D3D3CA]/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EAE6DD] text-[#806430] border border-[#D3D3CA] flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-lg text-[#141413]">
                  Vencimientos y Actuaciones Próximas
                </h3>
              </div>
              <button
                onClick={onNavigateToCalendar}
                className="text-xs font-semibold text-[#806430] hover:text-[#141413] flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F5F2EC] border border-[#D3D3CA] transition-colors btn-press"
              >
                <span>Calendario completo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {metrics.urgentActions.length === 0 ? (
              <div className="py-10 text-center text-[#636262] text-xs">
                <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto mb-2" />
                <p className="font-serif text-base text-[#141413]">
                  No hay vencimientos críticos pendientes
                </p>
                <p className="text-[#636262] mt-1">
                  Todas las actuaciones prioritarias están en término.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#DFDCD4]">
                {metrics.urgentActions.slice(0, 5).map((action) => {
                  const isOverdue = action.urgency === 'vencido';
                  const isToday = action.urgency === 'hoy';

                  return (
                    <div
                      key={action.id}
                      className="py-3.5 first:pt-1 last:pb-1 flex items-start justify-between gap-3 group"
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <button
                          onClick={() => onToggleAction(action.id)}
                          className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center transition-colors btn-press shrink-0 ${
                            action.isCompleted
                              ? 'bg-[#141413] border-[#141413] text-[#E8D4AE]'
                              : 'border-[#B0A38B] hover:border-[#141413] text-transparent hover:text-[#B0A38B] bg-white/80'
                          }`}
                          title="Marcar como cumplido"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <button
                              onClick={() => onSelectCase(action.caseId)}
                              className="font-mono text-[11px] font-semibold text-[#806430] hover:text-[#141413] hover:underline cursor-pointer"
                            >
                              {action.caseNumber}
                            </button>
                            <span
                              className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${
                                isOverdue
                                  ? 'bg-[#94250E]/12 text-[#94250E] border border-[#94250E]/25'
                                  : isToday
                                  ? 'bg-amber-500/15 text-amber-900 border border-amber-500/30'
                                  : 'bg-[#EAE6DD] text-[#41413F] border border-[#D3D3CA]'
                              }`}
                            >
                              {isOverdue
                                ? 'Vencido'
                                : isToday
                                ? 'Vence HOY'
                                : `${action.daysDiff} días restantes`}
                            </span>

                            {action.legalVerificationStatus === 'pendiente_verificacion' && (
                              <span
                                className="text-[10px] bg-[#F5F2EC] text-[#636262] px-2.5 py-0.5 rounded-full border border-[#D3D3CA] font-medium"
                                title="Pendiente de verificación de notificación y días hábiles"
                              >
                                Pendiente verificación
                              </span>
                            )}
                          </div>

                          <p className="text-xs sm:text-[13px] font-semibold text-[#141413] mt-1 truncate">
                            {action.title}
                          </p>
                          <p className="text-[11px] text-[#636262] truncate mt-0.5">
                            Límite: <strong className="text-[#141413]">{action.date}</strong> ·{' '}
                            {action.responsible}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Columna Derecha (4 spans): Distribución por Rama + Carga por Equipo */}
        <div className="lg:col-span-4 space-y-6">
          {/* Distribución por Rama del Derecho */}
          <div className="liquid-glass rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#D3D3CA]/80 pb-4">
              <div className="flex items-center gap-2.5">
                <Scale className="w-4 h-4 text-[#806430]" />
                <h3 className="font-serif text-lg text-[#141413]">Casos por Rama</h3>
              </div>
              <button
                onClick={onNavigateToCases}
                className="text-xs font-semibold text-[#806430] hover:text-[#141413]"
              >
                Ver todos
              </button>
            </div>

            <div className="space-y-4">
              {metrics.casesByArea
                .filter((a) => a.count > 0)
                .sort((a, b) => b.count - a.count)
                .map((item, idx) => {
                  const percentage = Math.round((item.count / (metrics.totalCases || 1)) * 100);
                  const color = areaColors[item.area] || 'bg-[#41413F]';

                  return (
                    <div key={item.area} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#41413F] capitalize">{item.label}</span>
                        <span className="font-semibold text-[#141413] tabular-nums">
                          {item.count} ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#EAE6DD] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${color} rounded-full animate-bar-grow`}
                          style={
                            {
                              width: `${percentage}%`,
                              '--bar-delay': `${idx * 50}ms`,
                            } as React.CSSProperties
                          }
                        />
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="pt-3.5 border-t border-[#D3D3CA]/80 text-[11px] text-[#636262] flex items-center justify-between">
              <span>
                Ramas activas:{' '}
                <strong className="text-[#141413]">
                  {metrics.casesByArea.filter((a) => a.count > 0).length}
                </strong>
              </span>
              <button
                className="text-[#806430] font-semibold hover:underline"
                onClick={onNavigateToCases}
              >
                Filtrar por rama →
              </button>
            </div>
          </div>

          {/* Carga de Trabajo por Responsable */}
          <div className="liquid-glass rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#D3D3CA]/80 pb-4">
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 text-[#806430]" />
                <h3 className="font-serif text-lg text-[#141413]">Carga por Equipo</h3>
              </div>
              <span className="text-[10px] font-semibold text-[#636262] micro-label">Activos</span>
            </div>

            <div className="divide-y divide-[#DFDCD4]">
              {metrics.workloadByAssignee.map((item) => {
                const initials = item.assignee
                  .replace(/^Dr\.?\s+|^Dra\.?\s+/i, '')
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <div
                    key={item.assignee}
                    className="py-3 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-[#141413] text-[#E8D4AE] border border-[#AB8C52]/40 flex items-center justify-center font-serif font-semibold text-[11px] shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-[#141413] truncate">{item.assignee}</p>
                        <p className="text-[11px] text-[#636262]">
                          Total asignados: {item.totalCount}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#EAE6DD] text-[#141413] border border-[#D3D3CA] shrink-0 tabular-nums">
                      {item.activeCount}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Evolución Mensual de Radicaciones vs Cierres (Liquid Glass) */}
      <div className="liquid-glass rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D3D3CA]/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#EAE6DD] text-[#806430] border border-[#D3D3CA] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-[#141413]">
                Evolución Procesal (Aperturas vs Cierres)
              </h3>
              <p className="text-[11px] text-[#636262]">Comparativa mensual del ejercicio</p>
            </div>
          </div>

          <div className="flex items-center gap-5 text-xs text-[#41413F]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#141413] rounded-sm inline-block" />
              <span>Nuevos Radicados</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#AB8C52] rounded-sm inline-block" />
              <span>Casos Cerrados</span>
            </div>
          </div>
        </div>

        <div className="relative h-48 flex items-end justify-between gap-3 pt-8 px-2">
          {/* Líneas de guía sutiles */}
          <div className="pointer-events-none absolute inset-x-2 top-8 bottom-7 flex flex-col justify-between">
            <div className="border-t border-dashed border-[#D3D3CA] w-full" />
            <div className="border-t border-dashed border-[#D3D3CA] w-full" />
            <div className="border-t border-[#B0A38B]/60 w-full" />
          </div>

          {metrics.monthlyEvolution.map((m, idx) => {
            const maxVal = Math.max(
              ...metrics.monthlyEvolution.map((x) => Math.max(x.opened, x.closed)),
              1
            );
            const openHeight = Math.max((m.opened / maxVal) * 124, 10);
            const closeHeight = Math.max((m.closed / maxVal) * 124, 10);

            return (
              <div
                key={m.month}
                className="relative z-10 flex-1 flex flex-col items-center gap-2 group"
              >
                {/* Hover Tooltip */}
                <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute -top-2 bg-[#141413] text-[#FCFBF9] text-[10px] font-mono px-2.5 py-1 rounded-full shadow-lg whitespace-nowrap z-20">
                  +{m.opened} / ✓{m.closed}
                </div>

                <div className="w-full flex items-end justify-center gap-1.5 h-32">
                  <div
                    className="w-4 sm:w-5 bg-[#141413] rounded-t-md group-hover:bg-[#2B2926] transition-colors animate-bar-rise"
                    style={
                      {
                        height: `${openHeight}px`,
                        '--bar-delay': `${idx * 45}ms`,
                      } as React.CSSProperties
                    }
                    title={`Abiertos en ${m.month}: ${m.opened}`}
                  />
                  <div
                    className="w-4 sm:w-5 bg-[#AB8C52] rounded-t-md group-hover:bg-[#806430] transition-colors animate-bar-rise"
                    style={
                      {
                        height: `${closeHeight}px`,
                        '--bar-delay': `${idx * 45 + 30}ms`,
                      } as React.CSSProperties
                    }
                    title={`Cerrados en ${m.month}: ${m.closed}`}
                  />
                </div>
                <span className="text-[11px] text-[#636262] font-medium truncate">
                  {m.month.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
