'use client';

import { useState } from 'react';

interface Lesson {
  title: string;
  completed?: boolean;
}

interface SubModule {
  name: string;
  lessons: Lesson[];
}

interface Module {
  number: string;
  title: string;
  subtitle: string;
  icon: string;
  submodules: SubModule[];
}

const roadmapData: Module[] = [
  {
    number: "01",
    title: "FUNDAMENTOS",
    subtitle: "Configuración inicial y primeros pasos",
    icon: "🚀",
    submodules: [
      {
        name: "Onboarding",
        lessons: [
          { title: "Descargar ComfyUI" },
          { title: "Crear cuenta y cargar créditos" },
          { title: "Conseguir API Key" },
          { title: "Conectar API Key a ComfyDeploy" },
          { title: "Agendar reunión de onboarding" },
        ]
      },
      {
        name: "ComfyUI Desde Cero",
        lessons: [
          { title: "Bienvenido a ComfyUI 2025" },
          { title: "ComfyUI para Principiantes" },
          { title: "Qué modelos usar y cómo no volverte loco" },
          { title: "Cómo vivir de la IA en 2025" },
        ]
      }
    ]
  },
  {
    number: "02",
    title: "GENERACIÓN DE IMÁGENES",
    subtitle: "Dominar la creación de imágenes con IA",
    icon: "🎨",
    submodules: [
      {
        name: "Nano Banana",
        lessons: [
          { title: "Todo lo que podés hacer con Nano Banana" },
          { title: "Nano Banana en ComfyUI" },
        ]
      },
      {
        name: "Personajes y Escenas",
        lessons: [
          { title: "Personajes Consistentes y Variaciones" },
          { title: "Visita Escenas de Cualquier Película" },
        ]
      },
      {
        name: "Fotografía y Workflows",
        lessons: [
          { title: "Seedream: Fotografía de Producto" },
          { title: "ComfyUI Avanzado: Diseñando el workflow" },
        ]
      },
      {
        name: "Modelos Open Source",
        lessons: [
          { title: "Z-Image y Flux: Los mejores modelos OS" },
          { title: "Qwen: Loras y Personajes Consistentes" },
          { title: "Qwen: Realismo Extremo" },
        ]
      }
    ]
  },
  {
    number: "03",
    title: "VIDEO + UGC",
    subtitle: "Automatización de contenido en video",
    icon: "🎬",
    submodules: [
      {
        name: "UGC Automatizado",
        lessons: [
          { title: "Contenido UGC automatizado" },
          { title: "Generá videos en piloto automático" },
        ]
      },
      {
        name: "Modelos de Video",
        lessons: [
          { title: "Cling 3.0 - Videos Cinemáticos" },
          { title: "VEO 3.1 - Primeras Impresiones" },
        ]
      },
      {
        name: "WAN",
        lessons: [
          { title: "Wan Animate en ComfyUI" },
          { title: "Wan Animate" },
          { title: "Wan 2.1 desde Runpod" },
          { title: "Entrenar un LORA para Wan 2.1" },
          { title: "WAN VACE - Hacé bailar a cualquier persona" },
        ]
      },
      {
        name: "Post-Producción",
        lessons: [
          { title: "Video Upscaling & Interpolation" },
          { title: "Clonación de voz y Avatares" },
        ]
      }
    ]
  },
  {
    number: "04",
    title: "INTEGRACIONES + CLOUD",
    subtitle: "Conectar ComfyUI con el mundo exterior",
    icon: "☁️",
    submodules: [
      {
        name: "ComfyDeploy",
        lessons: [
          { title: "Introducción a Comfy Deploy (API)" },
          { title: "Trabajar en la nube" },
        ]
      },
      {
        name: "Automatizaciones",
        lessons: [
          { title: "Cómo conectar Comfy Deploy a N8n" },
          { title: "Cómo conectar Comfy a Instagram (ManyChat)" },
        ]
      }
    ]
  },
  {
    number: "05",
    title: "DESARROLLO",
    subtitle: "Crear tus propias soluciones",
    icon: "⚡",
    submodules: [
      {
        name: "Coding con IA",
        lessons: [
          { title: "Cursor: Ventajas y Casos de Uso" },
          { title: "Claude Code y Remotion" },
          { title: "Vercel V0: Aplicaciones sin código" },
        ]
      },
      {
        name: "ClawdBot",
        lessons: [
          { title: "Introducción a ClawdBot [OpenClaw]" },
          { title: "Cómo conectar ClawdBot a Comfy Deploy" },
        ]
      }
    ]
  },
  {
    number: "06",
    title: "PROYECTO FINAL",
    subtitle: "De la teoría a la práctica y al negocio",
    icon: "🏆",
    submodules: [
      {
        name: "Automatización de Contenido",
        lessons: [
          { title: "Canal de YouTube automatizado" },
          { title: "Cuenta de TikTok automatizada" },
          { title: "Pipeline UGC completo" },
        ]
      },
      {
        name: "Desarrollo a Medida",
        lessons: [
          { title: "Herramientas para vender a clientes" },
          { title: "Herramientas para uso propio" },
        ]
      },
      {
        name: "Modelos de Negocio",
        lessons: [
          { title: "Monetización de herramientas IA" },
          { title: "Servicios vs Productos" },
          { title: "Pricing y propuestas para clientes" },
        ]
      }
    ]
  }
];

function ModuleCard({ module, index }: { module: Module; index: number }) {
  const [isExpanded, setIsExpanded] = useState(index === 0);
  const totalLessons = module.submodules.reduce((acc, sub) => acc + sub.lessons.length, 0);

  return (
    <div 
      className={`module-card opacity-0 animate-slide-up stagger-${index + 1}`}
      style={{ animationFillMode: 'forwards' }}
    >
      <div 
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start gap-4">
          <div className="number-badge text-amber-400 shrink-0">
            {module.number}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-2xl">{module.icon}</span>
              <h3 className="text-xl font-bold text-white font-display tracking-tight">
                {module.title}
              </h3>
            </div>
            <p className="text-white/50 text-sm">{module.subtitle}</p>
            <div className="flex items-center gap-4 mt-3">
              <span className="text-xs text-white/40">{totalLessons} lecciones</span>
              <div className="progress-track flex-1 max-w-32">
                <div className="progress-fill" style={{ width: '0%' }}></div>
              </div>
            </div>
          </div>
          <button className="text-white/30 hover:text-white transition-colors p-2">
            <svg 
              className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      <div className={`overflow-hidden transition-all duration-500 ease-out ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 pb-6 space-y-4">
          {module.submodules.map((submodule, subIdx) => (
            <div key={subIdx} className="pl-16">
              <h4 className="text-sm font-semibold text-amber-400/80 mb-2 uppercase tracking-wider">
                {submodule.name}
              </h4>
              <div className="space-y-1">
                {submodule.lessons.map((lesson, lessonIdx) => (
                  <div key={lessonIdx} className="lesson-item">
                    <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center shrink-0">
                      {lesson.completed && (
                        <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <span className="text-white/70 text-sm">{lesson.title}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RoadmapPage() {
  const totalLessons = roadmapData.reduce(
    (acc, module) => acc + module.submodules.reduce((a, s) => a + s.lessons.length, 0), 
    0
  );

  return (
    <main className="min-h-screen">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/3 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="relative border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <a href="https://morfeoacademy.com" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm">Volver a Morfeo Academy</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse-slow"></span>
            <span className="text-amber-400 text-sm font-medium">Programa 2025</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight mb-4">
            Tu <span className="gradient-text">Roadmap</span> hacia
            <br />sistemas de contenido con IA
          </h1>
          
          <p className="text-lg text-white/50 max-w-2xl mx-auto mb-8">
            6 módulos · {totalLessons} lecciones · De cero a experto en ComfyUI
          </p>

          {/* Progress overview */}
          <div className="inline-flex items-center gap-6 px-6 py-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">0%</div>
              <div className="text-xs text-white/40">Completado</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">6</div>
              <div className="text-xs text-white/40">Módulos</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{totalLessons}</div>
              <div className="text-xs text-white/40">Lecciones</div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="relative pb-24">
        <div className="max-w-3xl mx-auto px-6">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-24 w-px bg-gradient-to-b from-amber-500/20 via-amber-500/10 to-transparent hidden md:block"></div>
          
          <div className="space-y-6">
            {roadmapData.map((module, index) => (
              <ModuleCard key={index} module={module} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold font-display mb-4">
            ¿Listo para empezar?
          </h2>
          <p className="text-white/50 mb-8">
            Agendá tu evaluación gratuita y empezá a construir tu sistema de contenido con IA.
          </p>
          <a 
            href="https://morfeoacademy.com/agenda"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-400 text-black font-semibold rounded-xl hover:from-amber-400 hover:to-amber-300 transition-all hover:scale-105 glow"
          >
            Agendar evaluación gratuita
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-white/30 text-sm">
          © 2025 Morfeo Academy · @morfeoacademy
        </div>
      </footer>
    </main>
  );
}
