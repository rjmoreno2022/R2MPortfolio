'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CopyButtonProps {
  value: string;
  label: string;
  copiedLabel: string;
  ariaLabel?: string;
  className?: string;
}

/**
 * Botón accesible de copiado al portapapeles con confirmación visual temporal (2.5 s).
 */
export function CopyButton({
  value,
  label,
  copiedLabel,
  ariaLabel,
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel ?? (copied ? copiedLabel : label)}
      className={cn(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border-subtle',
        'bg-surface px-3.5 py-2 text-sm font-medium text-text-primary transition-colors',
        'hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo',
        copied && 'border-status-available/50 bg-status-available/10',
        className,
      )}
    >
      {copied ? (
        <Check
          className="h-4 w-4 shrink-0 text-status-available"
          aria-hidden="true"
        />
      ) : (
        <Copy className="h-4 w-4 shrink-0 text-text-secondary" aria-hidden="true" />
      )}
      <span aria-live="polite" className={cn(copied && 'text-emerald-800 dark:text-status-available')}>
        {copied ? copiedLabel : label}
      </span>
    </button>
  );
}
