'use client';

import Link from 'next/link';

import { cn } from '@/lib/utils'; // se não tiver, troque por simples concatenação

type Props = {
    withText?: boolean;
    className?: string;
    size?: number; // padrão 40
};

export default function Logo({ withText = true, className, size = 40 }: Props) {
    return (
        <Link href="/" className={cn('flex items-center gap-3 group', className)}>
            <div
                style={{ width: size, height: size, borderRadius: 12 }}
                className="
          grid place-items-center font-extrabold text-white
          shadow-[0_4px_20px_rgba(102,126,234,0.30)]
          transition-transform duration-300
          group-hover:-rotate-1 group-hover:scale-[1.03]
          bg-gradient-to-br from-[#667eea] to-[#764ba2]
        "
            >
                N
            </div>

            {withText && (
                <span
                    className="
            text-[20px] font-bold tracking-tight
            text-slate-900 dark:text-slate-100
          "
                >
                    NestTest
                </span>
            )}
        </Link>
    );
}
