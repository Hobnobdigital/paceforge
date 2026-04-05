'use client';

import { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { X, Share, Plus } from 'lucide-react';

export function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) return;

    // Check dismissal
    const dismissed = localStorage.getItem('paceforge-install-dismissed');
    if (dismissed) {
      const dismissedAt = new Date(dismissed);
      const daysSince = (Date.now() - dismissedAt.getTime()) / (1000 * 60 * 60 * 24);
      if (daysSince < 7) return;
    }

    const ua = navigator.userAgent;
    const iOS = /iPad|iPhone|iPod/.test(ua);
    setIsIOS(iOS);

    if (iOS) {
      // Show iOS instructions after a delay
      const timer = setTimeout(() => setShowPrompt(true), 3000);
      return () => clearTimeout(timer);
    }

    // Android/Desktop: listen for beforeinstallprompt
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const dismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('paceforge-install-dismissed', new Date().toISOString());
  };

  const install = async () => {
    if (deferredPrompt && 'prompt' in deferredPrompt) {
      (deferredPrompt as any).prompt();
    }
    dismiss();
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 animate-[countdown-pop_0.3s_ease-out]">
      <GlassCard glowColor="cyan" className="relative">
        <button onClick={dismiss} className="absolute top-2 right-2 text-white/40 hover:text-white">
          <X className="w-4 h-4" />
        </button>
        <p className="font-orbitron text-sm text-forge-cyan font-semibold mb-2">Install PaceForge</p>
        {isIOS ? (
          <div className="space-y-2 text-xs text-white/60 font-inter">
            <p className="flex items-center gap-2">
              <Share className="w-4 h-4 text-forge-cyan" /> Tap the Share button
            </p>
            <p className="flex items-center gap-2">
              <Plus className="w-4 h-4 text-forge-cyan" /> Tap &quot;Add to Home Screen&quot;
            </p>
            <p>PaceForge will appear as an app on your home screen!</p>
          </div>
        ) : (
          <div>
            <p className="text-xs text-white/60 font-inter mb-3">
              Install PaceForge for the full-screen experience!
            </p>
            <NeonButton variant="cyan" size="sm" onClick={install}>
              Install App
            </NeonButton>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
