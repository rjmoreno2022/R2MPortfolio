'use client';

import { useEffect, useState } from 'react';
import type { ProfileContent } from '@/content/schema';
import { Navbar } from './Navbar';
import { RecruiterQuickModal } from './RecruiterQuickModal';

interface ExecutiveShellProps {
  profile: ProfileContent;
}

/**
 * Orquestador cliente mínimo del shell superior: conecta Navbar,
 * modal de resumen ejecutivo y el atajo de teclado global Ctrl+K / Cmd+K.
 */
export function ExecutiveShell({ profile }: ExecutiveShellProps) {
  const [quickModalOpen, setQuickModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        const target = event.target as HTMLElement | null;
        const isEditable =
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          Boolean(target?.isContentEditable);

        if (isEditable) {
          return;
        }

        event.preventDefault();
        setQuickModalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <Navbar
        profile={profile}
        onOpenQuickModal={() => setQuickModalOpen(true)}
      />
      <RecruiterQuickModal
        profile={profile}
        open={quickModalOpen}
        onOpenChange={setQuickModalOpen}
      />
    </>
  );
}
