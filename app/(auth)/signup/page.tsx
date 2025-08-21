'use client';
import { supabase } from '@/lib/supabase/client';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Minimum 6 characters'),
});
type FormData = z.infer<typeof schema>;

export default function SignupPage(){
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const r = useRouter();

  const onSubmit = async (values: FormData) => {
    setErr(null); setMsg(null);
    const { error } = await supabase.auth.signUp(values);
    if (error) { setErr(error.message); return; }
    setMsg('Check your email to confirm your account.');
    setTimeout(()=> r.push('/login'), 1500);
  };

  return (
    <main className="min-h-screen grid place-items-center bg-[var(--bg-soft)] p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="card max-w-md w-full p-8">
        <h1 className="text-2xl font-bold mb-2">Create your account</h1>
        <p className="text-sm text-[var(--muted)] mb-6">Sign up to access NestTest Admin.</p>
        <label className="block text-sm font-medium">Email
          <input {...register('email')} type="email" className="input mt-2" />
        </label>
        {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
        <label className="block text-sm font-medium mt-4">Password
          <input {...register('password')} type="password" className="input mt-2" />
        </label>
        {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>}
        {err && <p className="text-sm text-red-600 mt-3">{err}</p>}
        {msg && <p className="text-sm text-green-600 mt-3">{msg}</p>}
        <button disabled={isSubmitting} className="btn btn-primary w-full mt-6">{isSubmitting ? 'Creating…' : 'Create account'}</button>
        <a href="/login" className="text-sm text-primary hover:underline mt-4 inline-block">Already have an account? Sign in</a>
      </form>
    </main>
  );
}
