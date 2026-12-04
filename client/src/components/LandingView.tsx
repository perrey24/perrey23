import React, { useState, useEffect, useRef } from 'react';
import {
  Scale,
  ShieldCheck,
  Bot,
  CalendarClock,
  FileText,
  BarChart3,
  Radio,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Lock,
  ChevronRight,
  Kanban,
  FileCheck,
  Bell,
} from 'lucide-react';
import editorialHeroImg from '../assets/editorial-hero.jpg';
import editorialCraftImg from '../assets/editorial-craft.jpg';

interface LandingViewProps {
  onEnterApp: (targetView?: string) => void;
  urgentActionsCount?: number;
}

type PreviewTabId = 'vigilancia' | 'lemonsuite' | 'word_drafts' | 'copilot';
type SpecTabId = 'capacidades' | 'arquitectura' | 'normativa';

const CURRENT_YEAR = new Date().getFullYear();

export const LandingView: React.FC<LandingViewProps> = ({
  onEnterApp,
  urgentActionsCount = 0,
}) => {
  const [activePreviewTab, setActivePreviewTab] = useState<PreviewTabId>('vigilancia');
  const [activeSpecTab, setActiveSpecTab] = useState<SpecTabId>('capacidades');

  const revealRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const elements = revealRefs.current.filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const setRevealRef = (index: number) => (el: HTMLElement | null) => {
    revealRefs.current[index] = el;
  };

  const features = [
    {
      id: 'vigilancia',
      index: '01',
      icon: Radio,
      title: 'Muro de Estados & Vigilancia',
      badge: 'Tiempo Real',
      description:
        'Monitoreo diario y automatizado de traslados, autos y providencias en la Rama Judicial (SAMAI, TYBA, Justicia XXI).',
      target: 'litiga_wall',
      highlights: [
        'Integración con portales judiciales oficiales',
        'Alertas tempranas de notificación electrónica',
        'Seguimiento por radicado o NIT corporativo',
      ],
    },
    {
      id: 'lemonsuite',
      index: '02',
      icon: Kanban,
      title: 'Proyectos & Tareas (LemonSuite)',
      badge: 'Metodología Ágil',
      description:
        'Gestión de litigios por fases procesales, tablero Kanban interactivo, control de horas (time-tracking) y prevención de caducidades.',
      target: 'projects',
      highlights: [
        'Tablero Kanban por etapas procesales',
        'Control de tiempo legal por abogado',
        'Presupuestos de horas por expediente',
      ],
    },
    {
      id: 'borradores',
      index: '03',
      icon: FileText,
      title: 'Generador de Borradores Tipo Word',
      badge: 'Lienzo Libre',
      description:
        'Redacción sin restricciones en una hoja con la estética de Microsoft Word, inserción de cláusulas en 1 clic y exportación .doc / PDF.',
      target: 'drafts',
      highlights: [
        'Hoja de papel Word en pantalla',
        'Descarga .doc compatible con Word',
        'Cláusulas procesales preconfiguradas',
      ],
    },
    {
      id: 'asistente',
      index: '04',
      icon: Bot,
      title: 'Asistente Jurídico IA Copilot',
      badge: 'IA Especializada',
      description:
        'Estrategia procesal predictiva basada en normatividad colombiana, análisis de hechos, identificación de riesgos y precedentes.',
      target: 'ai_assistant',
      highlights: [
        'Soporte en CGP, CPACA y Tutela',
        'Cuestionarios para audiencias',
        'Catálogo normativo verificado',
      ],
    },
    {
      id: 'terminos',
      index: '05',
      icon: CalendarClock,
      title: 'Control de Términos Procesales',
      badge: 'Cálculo Riguroso',
      description:
        'Diferenciación estricta entre días calendario y términos procesales en días hábiles judiciales con suspensión de términos y festivos.',
      target: 'calendar',
      highlights: [
        'Alertas por semáforo de criticidad',
        'Cálculo auditado y verificable',
        'Prevención de caducidades',
      ],
    },
    {
      id: 'documental',
      index: '06',
      icon: FileCheck,
      title: 'Expedientes & Cadena Documental',
      badge: 'Trazabilidad',
      description:
        'Archivo digital organizado por radicado único, partes procesales, estados de revisión y validación estricta de documentos.',
      target: 'documents',
      highlights: [
        'Búsqueda instantánea de piezas procesales',
        'Clasificación probatoria estructurada',
        'Respaldo seguro y control de cotejo',
      ],
    },
    {
      id: 'analitica',
      index: '07',
      icon: BarChart3,
      title: 'Analítica Jurídica & Gobierno',
      badge: 'KPIs en Vivo',
      description:
        'Indicadores de carga de trabajo, distribución de casos por rama del derecho, tiempos de respuesta y registro inmutable de auditoría.',
      target: 'analytics',
      highlights: [
        'Reportes ejecutivos de gestión',
        'Auditoría inmutable por usuario y rol',
        'Visión gerencial del despacho',
      ],
    },
  ];

  const previewTabs: Array<{
    id: PreviewTabId;
    label: string;
    subtitle: string;
  }> = [
    { id: 'vigilancia', label: 'Vigilancia SAMAI', subtitle: 'Estados & traslados' },
    { id: 'lemonsuite', label: 'LemonSuite Kanban', subtitle: 'Fases procesales' },
    { id: 'word_drafts', label: 'Hoja Word', subtitle: 'Redacción editorial' },
    { id: 'copilot', label: 'Copilot IA', subtitle: 'Criterio estratégico' },
  ];

  const specPanels: Record<
    SpecTabId,
    {
      eyebrow: string;
      heading: string;
      lead: string;
      rows: Array<{ label: string; detail: string }>;
    }
  > = {
    capacidades: {
      eyebrow: '01 · Capacidades del Sistema',
      heading: 'Un solo entorno para todo el ciclo del litigio.',
      lead: 'Diseñado como una pieza de relojería procesal: cada módulo responde al siguiente sin fricción ni duplicidad de datos.',
      rows: [
        {
          label: 'Vigilancia Judicial Continua',
          detail:
            'Sincronización con SAMAI, TYBA y Justicia XXI por número de radicado o NIT corporativo, con detección inmediata de traslados.',
        },
        {
          label: 'Cómputo de Términos Auditado',
          detail:
            'Cálculo exacto en días hábiles judiciales bajo reglas CGP y CPACA, contemplando festivos colombianos y suspensiones de términos.',
        },
        {
          label: 'Lienzo Word & Cláusulas',
          detail:
            'Editor limpio con estética documental clásica, inserción instantánea de jurisprudencia y exportación directa a .doc y PDF.',
        },
        {
          label: 'Gestión Ágil LemonSuite',
          detail:
            'Tablero Kanban por fases, asignación por abogado, presupuesto de horas y registro preciso de actuaciones.',
        },
      ],
    },
    arquitectura: {
      eyebrow: '02 · Arquitectura & Materialidad Digital',
      heading: 'Sobriedad visual al servicio de la concentración jurídica.',
      lead: 'Sin ruido cromático ni distracciones. Tipografía editorial de alto contraste, jerarquía espacial clara y respuesta instantánea.',
      rows: [
        {
          label: 'Seguridad por Roles & Sesiones',
          detail:
            'Control de acceso diferenciado para Director, Supervisor, Estudiante y Admisión con autenticación explícita por contraseña.',
        },
        {
          label: 'Trazabilidad Inmutable',
          detail:
            'Cada cambio de estado, carga documental y vencimiento queda registrado con usuario, marca de tiempo y respaldo verificable.',
        },
        {
          label: 'Copilot IA Especializado',
          detail:
            'Motor jurídico entrenado en estructura procesal colombiana para evaluar riesgos probatorios y sugerir líneas jurisprudenciales.',
        },
        {
          label: 'Velocidad de Respuesta',
          detail:
            'Transiciones ligeras aceleradas por GPU, carga inmediata de expedientes y diseño adaptado a escritorio y dispositivos móviles.',
        },
      ],
    },
    normativa: {
      eyebrow: '03 · Conformidad Normativa Colombia',
      heading: 'Alineación estricta con el ordenamiento jurídico vigente.',
      lead: 'Cada flujo de notificación, archivo digital y cómputo ha sido modelado sobre las exigencias legales colombianas.',
      rows: [
        {
          label: 'Ley 2213 de 2022',
          detail:
            'Validez de actuaciones digitales, acreditación de mensajes de datos y conteo riguroso de notificación personal electrónica.',
        },
        {
          label: 'Ley 1581 de 2012 (Habeas Data)',
          detail:
            'Principios de privacidad desde el diseño (Privacy by Design), custodia confidencial de expedientes y secreto profesional.',
        },
        {
          label: 'Ley 527 de 1999',
          detail:
            'Equivalencia funcional, integridad documental y conservación ordenada de piezas procesales electrónicas.',
        },
        {
          label: 'CGP · CPACA · Decreto 2591',
          detail:
            'Estructuras procesales y términos específicos para procesos civiles, contencioso-administrativos, laborales y acciones de tutela.',
        },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-[#EAE6DD] text-[#141413] flex flex-col font-editorial selection:bg-[#AB8C52] selection:text-white relative overflow-x-hidden">
      {/* HEADER TRANSLÚCIDO ESTILO ATELIER */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#F5F2EC]/85 border-b border-[#D3D3CA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => onEnterApp('dashboard')}
            className="flex items-center gap-3.5 group text-left btn-press"
          >
            <div className="w-10 h-10 rounded-full bg-[#141413] flex items-center justify-center border border-[#2C2A27] transition-colors group-hover:bg-[#AB8C52] group-hover:border-[#AB8C52]">
              <Scale className="w-4 h-4 text-[#F5F2EC]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#141413] leading-none">
                  GlobalLegal
                </span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-[#B0A38B] text-[#685A3F] rounded-full tracking-widest leading-none">
                  CO
                </span>
              </div>
              <span className="text-[10px] text-[#636262] micro-label mt-1">
                Atelier LegalTech · Colombia
              </span>
            </div>
          </button>

          {/* Navegación Editorial */}
          <nav className="hidden md:flex items-center gap-9 text-[13px] font-medium text-[#41413F]">
            <a
              href="#entorno"
              className="hover:text-[#141413] transition-colors tracking-wide"
            >
              Entorno XDR
            </a>
            <a
              href="#distincion"
              className="hover:text-[#141413] transition-colors tracking-wide"
            >
              Especificaciones
            </a>
            <a
              href="#soluciones"
              className="hover:text-[#141413] transition-colors tracking-wide"
            >
              Módulos
            </a>
            <a
              href="#normativa"
              className="hover:text-[#141413] transition-colors tracking-wide"
            >
              Ley 2213
            </a>
          </nav>

          {/* CTAs de Entrada */}
          <div className="flex items-center gap-3">
            {urgentActionsCount > 0 && (
              <button
                onClick={() => onEnterApp('calendar')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#94250E]/10 border border-[#94250E]/25 text-[#94250E] text-xs font-semibold hover:bg-[#94250E]/15 transition-colors btn-press"
              >
                <Bell className="w-3.5 h-3.5" />
                <span className="tabular-nums">{urgentActionsCount} alertas</span>
              </button>
            )}

            <button
              onClick={() => onEnterApp('dashboard')}
              className="group px-5 py-2.5 rounded-full bg-[#141413] hover:bg-[#2B2926] text-[#FCFBF9] text-xs font-semibold tracking-wide transition-colors flex items-center gap-2 btn-press"
            >
              <span>Acceder a la Suite</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </header>

      {/* SECCIÓN 1: HERO ASIMÉTRICO ESTILO HARDGRAFT (SPLIT EDITORIAL 50/50) */}
      <section className="relative bg-[#F5F2EC] border-b border-[#D3D3CA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Columna Editorial Izquierda */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div
                className="animate-stagger-item inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EAE6DD] border border-[#D3D3CA] text-[#41413F] text-[11px] font-medium micro-label mb-7"
                style={{ '--stagger-delay': '0ms' } as React.CSSProperties}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#AB8C52]" />
                <span>Edición Procesal · Precisión Colombia</span>
              </div>

              <h1
                className="animate-stagger-item font-display-serif text-4xl sm:text-5xl lg:text-[62px] font-normal text-[#141413] leading-[1.03] mb-6"
                style={{ '--stagger-delay': '40ms' } as React.CSSProperties}
              >
                Potencia judicial pro.{' '}
                <span className="italic text-[#685A3F]">
                  Control de litigio sin límites.
                </span>
              </h1>

              <p
                className="animate-stagger-item font-subhead italic text-base sm:text-lg text-[#636262] mb-4"
                style={{ '--stagger-delay': '60ms' } as React.CSSProperties}
              >
                ( Arquitectura digital concebida para firmas y abogados de alto rigor )
              </p>

              <p
                className="animate-stagger-item text-[15px] sm:text-base text-[#41413F] leading-[1.65] max-w-xl mb-8"
                style={{ '--stagger-delay': '80ms' } as React.CSSProperties}
              >
                Vigilancia automatizada en SAMAI y TYBA, gestión procesal por fases en LemonSuite,
                cálculo exacto de términos hábiles y redacción jurídica en lienzo tipo Word dentro de
                un entorno sobrio, preciso y confiable.
              </p>

              {/* Selector de Enfoque (Inspirado en los selectores táctiles de Hardgraft) */}
              <div
                className="animate-stagger-item w-full mb-8"
                style={{ '--stagger-delay': '100ms' } as React.CSSProperties}
              >
                <span className="block text-[10px] font-semibold text-[#636262] micro-label mb-2.5">
                  Explorar Pilar en Vista Previa
                </span>
                <div className="flex flex-wrap gap-2">
                  {previewTabs.map((tab) => {
                    const isActive = activePreviewTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActivePreviewTab(tab.id);
                          document
                            .getElementById('entorno')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors btn-press ${
                          isActive
                            ? 'bg-[#141413] text-[#FCFBF9] border-[#141413]'
                            : 'bg-[#FCFBF9] text-[#41413F] border-[#D3D3CA] hover:border-[#AB8C52] hover:text-[#141413]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Botones de Acción */}
              <div
                className="animate-stagger-item flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
                style={{ '--stagger-delay': '130ms' } as React.CSSProperties}
              >
                <button
                  onClick={() => onEnterApp('dashboard')}
                  className="px-7 py-4 rounded-full bg-[#141413] hover:bg-[#2B2926] text-[#FCFBF9] font-semibold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2.5 group btn-press"
                >
                  <span>Iniciar Sesión en la Suite</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onEnterApp('projects')}
                  className="px-7 py-4 rounded-full bg-transparent hover:bg-[#EAE6DD] text-[#141413] font-semibold text-xs tracking-wider uppercase border border-[#141413]/30 hover:border-[#141413] transition-colors flex items-center justify-center gap-2 btn-press"
                >
                  <Kanban className="w-4 h-4 text-[#806430]" />
                  <span>Tablero LemonSuite</span>
                </button>
              </div>
            </div>

            {/* Columna Fotográfica Derecha (Editorial Studio Still-Life) */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-[#D3D3CA] bg-[#DADAD2] shadow-[0_24px_60px_-18px_rgba(20,20,19,0.22)]">
                <img
                  src={editorialHeroImg}
                  alt="Estación jurídica GlobalLegal CO en piedra travertino, cuero cognac y hardware titanio"
                  className="w-full aspect-[4/3] object-cover block"
                />
                <div className="px-5 py-3.5 bg-[#FCFBF9]/95 border-t border-[#D3D3CA] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] text-[#636262] micro-label">
                      Ecosistema GlobalLegal CO
                    </p>
                    <p className="font-serif text-sm text-[#141413]">
                      Rama Judicial · SAMAI · TYBA · Ley 2213
                    </p>
                  </div>
                  <button
                    onClick={() => onEnterApp('drafts')}
                    className="text-xs font-semibold text-[#806430] hover:text-[#141413] transition-colors flex items-center gap-1 btn-press"
                  >
                    <span>Abrir Lienzo Word</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: BANDA DE CONFIANZA INSTITUCIONAL & CIFRAS EDITORIALES */}
      <section
        ref={setRevealRef(0)}
        className="reveal-on-scroll bg-[#DADAD2] border-b border-[#C8C7BD]"
      >
        {/* Cinta de compatibilidad jurídica (equivalente a Press Logos en Hardgraft) */}
        <div className="border-b border-[#C8C7BD] py-4 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-x-8 gap-y-2 text-[11px] font-medium text-[#41413F] micro-label">
            <span>Rama Judicial Colombia</span>
            <span className="hidden sm:inline text-[#AB8C52]">•</span>
            <span>SAMAI Consejo de Estado</span>
            <span className="hidden sm:inline text-[#AB8C52]">•</span>
            <span>TYBA Siglo XXI</span>
            <span className="hidden sm:inline text-[#AB8C52]">•</span>
            <span>Ley 2213 de 2022</span>
            <span className="hidden sm:inline text-[#AB8C52]">•</span>
            <span>Ley 1581 Habeas Data</span>
          </div>
        </div>

        {/* 4 Cifras Monumentales */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#C2C0B6]">
          <div className="py-4 lg:py-0 lg:px-6 first:lg:pl-0 text-center lg:text-left">
            <p className="font-display-serif text-4xl sm:text-5xl text-[#141413] tabular-nums">
              +3,900
            </p>
            <p className="text-xs sm:text-sm text-[#41413F] mt-1.5">
              Despachos y Juzgados Monitoreados
            </p>
          </div>

          <div className="py-4 lg:py-0 lg:px-6 text-center lg:text-left">
            <p className="font-display-serif text-4xl sm:text-5xl text-[#141413] tabular-nums">
              100%
            </p>
            <p className="text-xs sm:text-sm text-[#41413F] mt-1.5">
              Cómputo Verificable (CGP & CPACA)
            </p>
          </div>

          <div className="py-4 lg:py-0 lg:px-6 text-center lg:text-left">
            <p className="font-display-serif text-4xl sm:text-5xl text-[#806430]">
              Ley 2213
            </p>
            <p className="text-xs sm:text-sm text-[#41413F] mt-1.5">
              Conforme con Justicia Digital 2022
            </p>
          </div>

          <div className="py-4 lg:py-0 lg:px-6 last:lg:pr-0 text-center lg:text-left">
            <p className="font-display-serif text-4xl sm:text-5xl text-[#141413]">
              LemonSuite
            </p>
            <p className="text-xs sm:text-sm text-[#41413F] mt-1.5">
              Gestión de Proyectos & Time-Tracking
            </p>
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: ENTORNO INTERACTIVO XDR (OBSIDIAN ATELIER CASE) */}
      <section
        id="entorno"
        ref={setRevealRef(1)}
        className="reveal-on-scroll py-16 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[#FCFBF9] border-b border-[#D3D3CA]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] font-semibold text-[#806430] micro-label">
                Entorno de Trabajo XDR
              </span>
              <h2 className="font-display-serif text-3xl sm:text-5xl text-[#141413] leading-[1.06] mt-2">
                La suite jurídica, en vivo y sin fricciones.
              </h2>
            </div>
            <p className="text-sm text-[#636262] max-w-md leading-relaxed">
              Alterne entre vigilancia judicial, tablero Kanban, redacción Word e inteligencia
              procesal desde una consola unificada.
            </p>
          </div>

          {/* Marco Obsidian & Titanio Cepillado */}
          <div className="rounded-[24px] p-2.5 sm:p-4 bg-[#1C1B19] border border-[#2F2D29] shadow-[0_32px_80px_-24px_rgba(20,20,19,0.45)]">
            <div className="rounded-[16px] bg-[#141413] border border-white/[0.08] overflow-hidden">
              {/* Barra Superior del Entorno */}
              <div className="px-4 sm:px-6 py-3.5 bg-[#191816] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#AB8C52]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#636262]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3A3834]" />
                  <span className="ml-2 text-[11px] font-mono text-[#B0A38B] hidden sm:inline">
                    globallegal.co · Consola Procesal
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 bg-[#0E0E0D] p-1 rounded-full border border-white/[0.08]">
                  {previewTabs.map((tab) => {
                    const active = activePreviewTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActivePreviewTab(tab.id)}
                        className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors btn-press ${
                          active
                            ? 'bg-[#AB8C52] text-[#141413]'
                            : 'text-[#B0A38B] hover:text-[#FCFBF9]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contenido Dinámico de la Consola */}
              <div className="p-5 sm:p-8 min-h-[320px] flex flex-col justify-between text-[#F5F2EC]">
                <div key={activePreviewTab} className="tab-panel-enter">
                  {activePreviewTab === 'vigilancia' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-5 rounded-2xl bg-[#1D1C19] border border-white/[0.08] space-y-2.5">
                        <span className="text-[10px] font-semibold text-[#E8D4AE] micro-label flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          Radar Judicial Activo
                        </span>
                        <h4 className="font-serif text-xl text-[#FCFBF9]">Perfil Corporativo</h4>
                        <p className="text-xs text-[#B0A38B] font-mono">NIT 900.841.230-1</p>
                        <p className="text-xs text-[#D5D2CA] leading-relaxed">
                          12 procesos sincronizados con SAMAI y TYBA en monitoreo continuo.
                        </p>
                      </div>

                      <div className="p-5 rounded-2xl bg-[#1D1C19] border border-[#AB8C52]/40 space-y-2.5">
                        <span className="text-[10px] font-semibold text-[#E8D4AE] micro-label flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#AB8C52]" /> Traslado Notificado
                        </span>
                        <h4 className="font-serif text-xl text-[#FCFBF9]">
                          Juzgado 15 Civil Circuito
                        </h4>
                        <p className="text-xs text-[#D5D2CA] leading-relaxed">
                          Auto corre traslado de excepciones. Vencimiento en 3 días hábiles.
                        </p>
                        <span className="inline-block text-[10px] font-mono text-[#E8D4AE]">
                          Rad. 11001-31-03-015-2024-00412-00
                        </span>
                      </div>

                      <div className="p-5 rounded-2xl bg-[#24211B] border border-[#AB8C52]/50 space-y-2.5">
                        <span className="text-[10px] font-semibold text-[#E8D4AE] micro-label flex items-center gap-1.5">
                          <Scale className="w-3.5 h-3.5 text-[#AB8C52]" /> Estrategia Probatoria
                        </span>
                        <h4 className="font-serif text-xl text-[#FCFBF9]">
                          Precedente Sugerido
                        </h4>
                        <p className="text-xs text-[#D5D2CA] leading-relaxed">
                          Borrador con Sentencia SC-1234 de la Corte Suprema listo en 1 clic.
                        </p>
                        <button
                          onClick={() => onEnterApp('drafts')}
                          className="text-xs text-[#E8D4AE] hover:text-white font-semibold flex items-center gap-1 pt-1 btn-press"
                        >
                          Abrir en Lienzo Word <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === 'lemonsuite' && (
                    <div id="lemonsuite" className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
                      <div className="p-4 rounded-2xl bg-[#1D1C19] border border-white/[0.08]">
                        <span className="text-[10px] font-semibold text-[#B0A38B] micro-label">
                          Por Iniciar (3)
                        </span>
                        <div className="mt-3 p-3 rounded-xl bg-[#141413] border border-white/[0.06] text-xs">
                          <p className="font-semibold text-[#FCFBF9]">Poder Especial & Anexos</p>
                          <p className="text-[11px] text-[#B0A38B] mt-1 font-mono">EXP-2026-004</p>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#1D1C19] border border-[#AB8C52]/40">
                        <span className="text-[10px] font-semibold text-[#E8D4AE] micro-label">
                          En Trámite (5)
                        </span>
                        <div className="mt-3 p-3 rounded-xl bg-[#141413] border border-[#AB8C52]/30 text-xs">
                          <p className="font-semibold text-[#FCFBF9]">Contestación de Demanda</p>
                          <p className="text-[11px] text-[#E8D4AE] mt-1 tabular-nums">
                            3.5h registradas / 6.0h
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#1D1C19] border border-white/[0.12]">
                        <span className="text-[10px] font-semibold text-[#D5D2CA] micro-label">
                          En Revisión (2)
                        </span>
                        <div className="mt-3 p-3 rounded-xl bg-[#141413] border border-white/[0.08] text-xs">
                          <p className="font-semibold text-[#FCFBF9]">Memorial de Apelación</p>
                          <p className="text-[11px] text-[#B0A38B] mt-1">Revisor: Dr. A. Gómez</p>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#1D1C19] border border-emerald-500/30">
                        <span className="text-[10px] font-semibold text-emerald-300 micro-label">
                          Cumplido (14)
                        </span>
                        <div className="mt-3 p-3 rounded-xl bg-[#141413] border border-emerald-500/20 text-xs">
                          <p className="font-semibold text-[#FCFBF9]">Radicación Vía TYBA</p>
                          <p className="text-[11px] text-emerald-300 mt-1">Radicado con Acuse</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === 'word_drafts' && (
                    <div className="p-6 sm:p-7 rounded-2xl bg-[#FCFBF9] text-[#141413] border border-[#D3D3CA] max-w-2xl mx-auto font-serif text-sm leading-relaxed space-y-3 shadow-lg">
                      <div className="text-center border-b border-[#DFDCD4] pb-2 text-[10px] text-[#636262] micro-label font-editorial">
                        REPÚBLICA DE COLOMBIA · RAMA JUDICIAL
                      </div>
                      <p className="font-semibold text-center text-base">
                        ACCIÓN DE TUTELA — DERECHO FUNDAMENTAL A LA SALUD
                      </p>
                      <p className="indent-6 text-[13px] text-[#41413F]">
                        SEÑOR JUEZ CONSTITUCIONAL: Dra. LAURA CAMILA SOTO, identificada con T.P. No.
                        284.990 del C.S. de la J., actuando en representación de JORGE ELIÉCER GÓMEZ,
                        acudo ante su despacho con fundamento en el artículo 86 de la Constitución
                        Política...
                      </p>
                      <div className="pt-2 text-right">
                        <button
                          onClick={() => onEnterApp('drafts')}
                          className="px-4 py-2 bg-[#141413] hover:bg-[#2B2926] text-[#FCFBF9] rounded-full font-editorial text-xs font-semibold btn-press"
                        >
                          Abrir Editor Completo en la Suite
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === 'copilot' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-5 rounded-2xl bg-[#1D1C19] border border-[#AB8C52]/35 space-y-2.5">
                        <span className="text-[10px] font-semibold text-[#E8D4AE] micro-label flex items-center gap-1.5">
                          <Bot className="w-3.5 h-3.5 text-[#AB8C52]" /> Diagnóstico Procesal IA
                        </span>
                        <h4 className="font-serif text-xl text-[#FCFBF9]">
                          Contrato Realidad Laboral · Art. 24 CST
                        </h4>
                        <p className="text-xs text-[#D5D2CA] leading-relaxed">
                          Alta probabilidad de éxito probatorio mediante presunción de subordinación y
                          testimonios. Se sugiere reclamar sanción moratoria del Art. 65 CST.
                        </p>
                      </div>

                      <div className="p-5 rounded-2xl bg-[#1D1C19] border border-white/[0.1] space-y-2.5">
                        <span className="text-[10px] font-semibold text-[#B0A38B] micro-label flex items-center gap-1.5">
                          <Scale className="w-3.5 h-3.5 text-[#AB8C52]" /> Línea Jurisprudencial
                          Sugerida
                        </span>
                        <h4 className="font-serif text-xl text-[#FCFBF9]">
                          Sentencia SL-1680 de 2021 · CSJ
                        </h4>
                        <p className="text-xs text-[#D5D2CA] leading-relaxed">
                          Carga probatoria invertida una vez acreditada la prestación personal del
                          servicio. Lista para citar en el módulo de Jurisprudencia.
                        </p>
                        <button
                          onClick={() => onEnterApp('ai_assistant')}
                          className="text-xs text-[#E8D4AE] hover:text-white font-semibold flex items-center gap-1 pt-1 btn-press"
                        >
                          Consultar a Copilot IA <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Barra de Estado Inferior */}
                <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-[#B0A38B] font-mono">
                  <span>Conexión Cifrada SSL · TLS 1.3 · Auditoría Activa</span>
                  <button
                    onClick={() => onEnterApp('dashboard')}
                    className="text-[#E8D4AE] hover:text-white font-semibold flex items-center gap-1 font-editorial btn-press"
                  >
                    Entrar a la Plataforma Completa <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4: "LO QUE NOS DISTINGUE" (HARDGRAFT TABBED SPEC MATRIX) */}
      <section
        id="distincion"
        ref={setRevealRef(2)}
        className="reveal-on-scroll py-16 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[#F5F2EC] border-b border-[#D3D3CA]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-subhead italic text-sm text-[#636262] mb-3">
              Lo que nos distingue
            </p>
            <div className="inline-flex items-center border-b border-[#D3D3CA] gap-8 sm:gap-12">
              {(
                [
                  { id: 'capacidades', label: 'Capacidades' },
                  { id: 'arquitectura', label: 'Arquitectura' },
                  { id: 'normativa', label: 'Normativa' },
                ] as Array<{ id: SpecTabId; label: string }>
              ).map((tab) => {
                const active = activeSpecTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSpecTab(tab.id)}
                    className={`pb-3 font-display-serif text-2xl sm:text-3xl transition-colors relative btn-press ${
                      active ? 'text-[#141413]' : 'text-[#636262] hover:text-[#141413]'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#141413]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeSpecTab}
            className="tab-panel-enter grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4"
          >
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] font-semibold text-[#806430] micro-label">
                {specPanels[activeSpecTab].eyebrow}
              </span>
              <h3 className="font-display-serif text-3xl sm:text-4xl text-[#141413] leading-[1.08]">
                {specPanels[activeSpecTab].heading}
              </h3>
              <p className="text-sm sm:text-base text-[#41413F] leading-[1.65]">
                {specPanels[activeSpecTab].lead}
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#D3D3CA] border-t border-b border-[#D3D3CA]">
              {specPanels[activeSpecTab].rows.map((row) => (
                <div
                  key={row.label}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 font-serif text-lg text-[#141413]">
                    {row.label}
                  </div>
                  <div className="sm:col-span-8 text-sm text-[#41413F] leading-relaxed">
                    {row.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 5: STORYTELLING EDITORIAL 50/50 (INSPIRADO EN "THE NATURAL ITALIAN") */}
      <section
        ref={setRevealRef(3)}
        className="reveal-on-scroll bg-[#DADAD2] border-b border-[#C8C7BD]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div
                ref={setRevealRef(6)}
                className="reveal-image rounded-2xl overflow-hidden border border-[#BDBBB0] shadow-[0_24px_60px_-20px_rgba(20,20,19,0.2)]"
              >
                <img
                  src={editorialCraftImg}
                  alt="Detalles de escritorio legal artesanal con folios de algodón, pluma bronce y carpeta en cuero"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-[11px] font-semibold text-[#806430] micro-label">
                Materialidad & Oficio Jurídico
              </span>
              <p className="font-subhead italic text-xl text-[#41413F]">
                El Oficio del Litigio
              </p>
              <h2 className="font-display-serif text-3xl sm:text-5xl text-[#141413] leading-[1.06]">
                Cada término procesal tratado como una pieza de archivo permanente.
              </h2>
              <p className="text-sm sm:text-base text-[#41413F] leading-[1.7]">
                Tal como un taller artesanal cuida el corte del cuero y la costura exacta, en
                GlobalLegal CO cada memorial en hoja Word, cada fecha de vencimiento y cada línea
                jurisprudencial conserva su trazabilidad íntegra desde el primer traslado hasta la
                sentencia ejecutoriada.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => onEnterApp('drafts')}
                  className="px-6 py-3 rounded-full bg-[#141413] hover:bg-[#2B2926] text-[#FCFBF9] text-xs font-semibold tracking-wider uppercase transition-colors inline-flex items-center gap-2 btn-press"
                >
                  <span>Probar Lienzo Word</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onEnterApp('sources')}
                  className="px-6 py-3 rounded-full border border-[#141413]/30 hover:border-[#141413] text-[#141413] text-xs font-semibold tracking-wider uppercase transition-colors btn-press"
                >
                  Ver Fuentes SUIN
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 6: CATÁLOGO EDITORIAL DE MÓDULOS */}
      <section
        id="soluciones"
        ref={setRevealRef(4)}
        className="reveal-on-scroll py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-[#FCFBF9] border-b border-[#D3D3CA]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-[11px] font-semibold text-[#806430] micro-label">
              Ecosistema Integral · 7 Módulos
            </span>
            <h2 className="font-display-serif text-3xl sm:text-5xl text-[#141413] leading-[1.06] mt-2">
              Tecnología diseñada para la exigencia del litigio colombiano.
            </h2>
            <p className="text-[#41413F] mt-4 text-base leading-[1.65]">
              Cada módulo resuelve fricciones procesales reales, eliminando el riesgo de
              caducidades y elevando el estándar argumentativo del despacho.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, idx) => {
              const Icon = item.icon;
              const isHeroFeature = idx === 0;
              return (
                <div
                  key={item.id}
                  onClick={() => onEnterApp(item.target)}
                  className={`group relative rounded-2xl p-7 bg-[#F5F2EC] border border-[#D3D3CA] hover:border-[#AB8C52] cursor-pointer flex flex-col justify-between card-interactive ${
                    isHeroFeature ? 'md:col-span-2 lg:col-span-2 bg-[#EAE6DD]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#806430] font-semibold">
                          {item.index}
                        </span>
                        <div className="w-10 h-10 rounded-full bg-[#FCFBF9] border border-[#D3D3CA] flex items-center justify-center text-[#141413] group-hover:bg-[#141413] group-hover:text-[#FCFBF9] group-hover:border-[#141413] transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-[#685A3F] bg-[#FCFBF9] px-3 py-1 rounded-full border border-[#D3D3CA] micro-label">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-[#141413] group-hover:text-[#806430] transition-colors mb-2.5">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#41413F] leading-relaxed mb-6 max-w-2xl">
                      {item.description}
                    </p>

                    <ul
                      className={`gap-2.5 mb-6 ${
                        isHeroFeature ? 'grid grid-cols-1 sm:grid-cols-3' : 'space-y-2'
                      }`}
                    >
                      {item.highlights.map((h, i) => (
                        <li key={i} className="text-xs text-[#41413F] flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#806430] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#D3D3CA] flex items-center justify-between text-xs font-semibold text-[#141413] group-hover:text-[#806430] transition-colors">
                    <span>Abrir módulo en la plataforma</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECCIÓN 7: MANIFIESTO MONUMENTAL & CONFORMIDAD NORMATIVA */}
      <section
        id="normativa"
        ref={setRevealRef(5)}
        className="reveal-on-scroll py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-[#141413] text-[#F5F2EC]"
      >
        <div className="max-w-7xl mx-auto">
          {/* Monumental Closing Headline (Hardgraft "HOLD ON TO THE GOOD" equivalent) */}
          <div className="text-center pb-16 mb-16 border-b border-white/[0.12]">
            <p className="text-[11px] text-[#B0A38B] micro-label mb-4">
              Estándar GlobalLegal CO
            </p>
            <h2 className="font-display-serif text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#FCFBF9] uppercase">
              El rigor de lo bien hecho.
            </h2>
          </div>

          <div className="rounded-2xl p-8 sm:p-12 bg-[#1C1B19] border border-white/[0.1]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#262420] border border-[#AB8C52]/35 text-[#E8D4AE] text-[11px] font-semibold micro-label">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#AB8C52]" />
                  <span>Seguridad de Datos & Secreto Profesional</span>
                </div>
                <h3 className="font-display-serif text-2xl sm:text-4xl text-[#FCFBF9]">
                  Conformidad con el marco jurídico colombiano
                </h3>
                <p className="text-[#D5D2CA] text-sm sm:text-base leading-[1.7]">
                  GlobalLegal CO incorpora principios de privacidad desde el diseño (Privacy by
                  Design), cumpliendo estrictamente con la{' '}
                  <strong className="text-white font-semibold">Ley 1581 de 2012</strong> (Habeas
                  Data), la <strong className="text-white font-semibold">Ley 527 de 1999</strong>{' '}
                  (equivalencia funcional de mensajes de datos) y las directrices de la{' '}
                  <strong className="text-white font-semibold">Ley 2213 de 2022</strong> para
                  actuaciones y notificaciones procesales válidas.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#E8D4AE] bg-[#141413] px-3.5 py-2 rounded-full border border-white/[0.1]">
                    <Lock className="w-3.5 h-3.5 text-[#AB8C52]" /> Cifrado en tránsito y reposo
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#E8D4AE] bg-[#141413] px-3.5 py-2 rounded-full border border-white/[0.1]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#AB8C52]" /> Trazabilidad inmutable
                    de auditoría
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#E8D4AE] bg-[#141413] px-3.5 py-2 rounded-full border border-white/[0.1]">
                    <FileCheck className="w-3.5 h-3.5 text-[#AB8C52]" /> Acreditación de términos y
                    traslados
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
                <button
                  onClick={() => onEnterApp('dashboard')}
                  className="px-8 py-4 rounded-full bg-[#AB8C52] hover:bg-[#C2A267] text-[#141413] font-bold text-xs tracking-wider uppercase transition-colors flex items-center gap-2 group btn-press"
                >
                  <span>Entrar al Ecosistema</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-[11px] text-[#B0A38B] mt-3 text-center lg:text-right">
                  Autenticación con contraseña requerida
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER EDITORIAL */}
      <footer className="bg-[#EAE6DD] border-t border-[#D3D3CA] py-12 text-[#41413F]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#141413] flex items-center justify-center text-[#FCFBF9]">
              <Scale className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-serif font-semibold text-base text-[#141413]">
                GlobalLegal <span className="text-[#806430] font-mono text-xs">CO</span>
              </span>
              <p className="text-xs text-[#636262]">
                Tecnología LegalTech para Abogados en Colombia
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs">
            <button
              onClick={() => onEnterApp('sources')}
              className="hover:text-[#141413] transition-colors"
            >
              Fuentes Oficiales SUIN
            </button>
            <button
              onClick={() => onEnterApp('governance')}
              className="hover:text-[#141413] transition-colors"
            >
              Gobierno & Auditoría
            </button>
            <button
              onClick={() => onEnterApp('dashboard')}
              className="text-[#806430] hover:text-[#141413] transition-colors font-semibold"
            >
              Ir al Panel de Control →
            </button>
          </div>

          <div className="text-xs text-[#636262] font-mono">
            © {CURRENT_YEAR} GlobalLegal CO.
          </div>
        </div>
      </footer>
    </div>
  );
};
