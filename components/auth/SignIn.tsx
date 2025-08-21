"use client";

import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { supabase } from "@/lib/supabase/client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { useUI } from "@/lib/store/ui";
import Link from "next/link";

const schema = z.object({
  email: z.string().email({ message: "Enter a valid email" }),
  password: z.string().min(6, { message: "Minimum 6 characters" }),
});
type FormData = z.infer<typeof schema>;

type Props = { redirectTo?: string };

const dict = {
  en: {
    title: "Sign In",
    subtitle: "Access your healthcare dashboard",
    email: "Email Address",
    password: "Password",
    forgot: "Forgot password?",
    create: "Create account",
    btn: "Sign In",
    signingIn: "Signing In...",
    or: "Or continue with",
    rememberMe: "Remember me",
    security: "Protected by enterprise-grade security",
    errors: {
      email: "Enter a valid email",
      pass: "Minimum 6 characters",
      generic: "Invalid credentials",
    },
    placeholders: {
      email: "Enter your email",
      password: "Enter your password"
    }
  },
  es: {
    title: "Iniciar Sesión",
    subtitle: "Accede a tu panel de salud",
    email: "Dirección de Correo",
    password: "Contraseña",
    forgot: "¿Olvidaste tu contraseña?",
    create: "Crear cuenta",
    btn: "Iniciar Sesión",
    signingIn: "Iniciando Sesión...",
    or: "O continúa con",
    rememberMe: "Recordarme",
    security: "Protegido por seguridad de nivel empresarial",
    errors: {
      email: "Ingresa un email válido",
      pass: "Mínimo 6 caracteres",
      generic: "Credenciales inválidas",
    },
    placeholders: {
      email: "Ingresa tu correo",
      password: "Ingresa tu contraseña"
    }
  },
} as const;

export default function SignIn({ redirectTo = "/dashboard" }: Props) {
  const lang = useUI((s) => s.lang);
  const t = useMemo(() => dict[lang], [lang]);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = async (values: FormData) => {
    setError(null);
    // const { data, error } = await supabase.auth.signInWithPassword(values);
    // if (error) {
    //   setError(error.message || t.errors.generic);
    //   return;
    // }
    // if (data.session) router.replace(redirectTo);
    router.replace(redirectTo);
  };

  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-slate-700/50 p-8 hover:shadow-3xl transition-all duration-500">

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          {t.title}
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          {t.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Email Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            {t.email}
          </label>
          <div className="relative group">
            <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors duration-300 ${focusedField === 'email' ? 'text-blue-500' : 'text-slate-400'
              }`} />
            <input
              {...register("email")}
              type="email"
              inputMode="email"
              autoComplete="email"
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              className="w-full pl-10 pr-4 py-4 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600"
              placeholder={t.placeholders.email}
              aria-invalid={!!errors.email}
            />
            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 transition-opacity duration-300 pointer-events-none ${focusedField === 'email' ? 'opacity-100' : ''
              }`}></div>
          </div>
          {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            {t.password}
          </label>
          <div className="relative group">
            <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors duration-300 ${focusedField === 'password' ? 'text-blue-500' : 'text-slate-400'
              }`} />
            <input
              {...register("password")}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              className="w-full pl-10 pr-12 py-4 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600"
              placeholder={t.placeholders.password}
              aria-invalid={!!errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors duration-200"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600" />
              ) : (
                <Eye className="h-5 w-5 text-slate-400 hover:text-slate-600" />
              )}
            </button>
            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 transition-opacity duration-300 pointer-events-none ${focusedField === 'password' ? 'opacity-100' : ''
              }`}></div>
          </div>
          {errors.password && <span className="text-xs text-red-500">{errors.password.message}</span>}
        </div>

        {error && <div className="text-sm text-red-500">{error}</div>}

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center group cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-colors duration-200"
            />
            <span className="ml-2 text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-200">
              {t.rememberMe}
            </span>
          </label>
          <Link
            href="/reset"
            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200 hover:underline"
          >
            {t.forgot}
          </Link>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center group disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
        >
          {isSubmitting ? (
            <div className="flex items-center">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
              {t.signingIn}
            </div>
          ) : (
            <>
              {t.btn}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </>
          )}
        </button>
      </form>

      {/* Social Login Options */}
      {/* <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
        <p className="text-center text-sm text-slate-600 dark:text-slate-400 mb-4">
          {t.or}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-200 group">
            <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google
          </button>
          <button className="flex items-center justify-center px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-200 group">
            <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Microsoft
          </button>
        </div>
      </div> */}

      {/* Footer */}
      <div className="text-center mt-6">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          🔒 {t.security}
        </p>
      </div>
    </div>
  );
}
