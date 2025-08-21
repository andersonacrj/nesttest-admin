'use client';
import { supabase } from '@/lib/supabase/client';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';

const schema = z.object({ email: z.string().email('Enter a valid email') });
type FormData = z.infer<typeof schema>;

export default function ResetPage(){
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (values: FormData) => {
    setErr(null); setMsg(null);
    const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
      redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/login` : undefined
    });
    if (error) { setErr(error.message); return; }
    setMsg('If your email exists, a reset link was sent.');
  };

  return (
    <main className="min-h-screen grid place-items-center bg-[var(--bg-soft)] p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="card max-w-md w-full p-8">
        <h1 className="text-2xl font-bold mb-2">Reset password</h1>
        <p className="text-sm text-[var(--muted)] mb-6">We will email you a reset link.</p>
        <label className="block text-sm font-medium">Email
          <input {...register('email')} type="email" className="input mt-2" />
        </label>
        {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
        {err && <p className="text-sm text-red-600 mt-3">{err}</p>}
        {msg && <p className="text-sm text-green-600 mt-3">{msg}</p>}
        <button disabled={isSubmitting} className="btn btn-primary w-full mt-6">{isSubmitting ? 'Sending…' : 'Send reset link'}</button>
        <a href="/login" className="text-sm text-primary hover:underline mt-4 inline-block">Back to login</a>
      </form>
    </main>
  );
}
