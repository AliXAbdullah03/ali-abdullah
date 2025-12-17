'use client';

import { Button } from '@/components/ui/button';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full shadow-lg neon-glow"
      size="icon"
    >
      <ArrowUp className="h-5 w-5" />
    </Button>
  );
}
