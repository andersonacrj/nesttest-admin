'use client';

import { Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle, Star, TrendingUp, Shield, Zap, Users } from 'lucide-react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useEffect, useState, useMemo } from 'react';
import { useUI } from "@/lib/store/ui";

import SignIn from '@/components/auth/SignIn';
import LangToggle from '@/components/LangToggle';
import Logo from '@/components/shared/Logo';
import ThemeToggle from '@/components/ThemeToggle';

const dict = {
  en: {
    hero: {
      title: "Advanced Healthcare",
      subtitle: "Logistics Platform",
      description: "Streamline your healthcare operations with our comprehensive platform designed for modern medical practices and healthcare providers."
    },
    trust: {
      hipaaCompliant: "HIPAA Compliant",
      cliaCompliant: "CLIA Certified",
      emrIntegration: "EMR Integration"
    },
    features: {
      enterpriseSecurity: {
        title: "Enterprise Security",
        desc: "Bank-level encryption"
      },
      lightningFast: {
        title: "Lightning Fast",
        desc: "Sub-second response times"
      },
      support247: {
        title: "24/7 Support",
        desc: "Always here to help"
      },
      teamCollaboration: {
        title: "Team Collaboration",
        desc: "Work together seamlessly"
      }
    }
  },
  es: {
    hero: {
      title: "Atención Médica",
      subtitle: "Plataforma Avanzada",
      description: "Optimice sus operaciones de atención médica con nuestra plataforma integral diseñada para prácticas médicas modernas y proveedores de atención médica."
    },
    trust: {
      hipaaCompliant: "Cumple con HIPAA",
      cliaCompliant: "Certificado CLIA",
      emrIntegration: "Integración EMR"
    },
    features: {
      enterpriseSecurity: {
        title: "Seguridad Empresarial",
        desc: "Cifrado de nivel bancario"
      },
      lightningFast: {
        title: "Súper Rápido",
        desc: "Tiempos de respuesta subsegundo"
      },
      support247: {
        title: "Soporte 24/7",
        desc: "Siempre aquí para ayudar"
      },
      teamCollaboration: {
        title: "Colaboración en Equipo",
        desc: "Trabajen juntos sin problemas"
      }
    }
  },
} as const;

export default function LoginPage() {
  const lang = useUI((s) => s.lang);
  const t = useMemo(() => dict[lang], [lang]);
  const redirectTo = useSearchParams().get('redirectTo') || '/dashboard';
  const { theme } = useTheme();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800" />;

  const features = [
    { icon: Shield, text: t.features.enterpriseSecurity.title, desc: t.features.enterpriseSecurity.desc },
    { icon: Zap, text: t.features.lightningFast.title, desc: t.features.lightningFast.desc },
    { icon: CheckCircle, text: t.features.support247.title, desc: t.features.support247.desc },
    { icon: Users, text: t.features.teamCollaboration.title, desc: t.features.teamCollaboration.desc }
  ];

  const trustBadges = [
    t.trust.hipaaCompliant,
    t.trust.cliaCompliant,
    t.trust.emrIntegration
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 relative overflow-hidden">

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-400/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Header with better contrast */}
      <header className="relative z-10 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl shadow-sm dark:border-slate-700/60 dark:bg-slate-900/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo withText className="shrink-0" />
          <div className="flex items-center gap-3">
            <LangToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-12 sm:py-16">
          <div className="grid w-full max-w-6xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">

            {/* Left side: Hero content */}
            <section className="flex flex-col justify-center space-y-8 lg:pr-8">

              {/* Trust indicators */}
              <div className="flex flex-wrap gap-3 animate-fade-in">
                {trustBadges.map((badge, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center rounded-full border border-slate-200/60 bg-white/60 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/60 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all duration-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Main heading - Fixed line height */}
              <div className="space-y-6 animate-slide-up">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.1] sm:leading-[1.1] lg:leading-[1.1]">
                  {t.hero.title}
                  <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2">
                    {t.hero.subtitle}
                  </span>
                </h1>
                <p className="max-w-2xl text-xl leading-8 text-slate-600 dark:text-slate-400">
                  {t.hero.description}
                </p>
              </div>

              {/* Key features */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 animate-slide-up delay-300">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-3 rounded-xl hover:bg-white/40 dark:hover:bg-slate-800/40 transition-all duration-300 group"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-slate-900 dark:text-white block">
                        {feature.text}
                      </span>
                      <span className="text-xs text-slate-600 dark:text-slate-400">
                        {feature.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Right side: Login form */}
            <section className="flex items-center justify-center lg:justify-end animate-slide-up delay-500">
              <div className="w-full max-w-md">
                <SignIn redirectTo={redirectTo} />
              </div>
            </section>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }
        
        .delay-300 { animation-delay: 0.3s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-1000 { animation-delay: 1s; }
      `}</style>
    </div>
  );
}
