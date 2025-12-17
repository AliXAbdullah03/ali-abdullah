'use client';
import { useState, useEffect } from 'react';
import { getBackgroundAnimation } from '@/app/actions';
import { StarsBackground } from './backgrounds/stars';
import { ParticlesBackground } from './backgrounds/particles';
import { GradientBackground } from './backgrounds/gradient';

type AnimationType = 'stars' | 'particles' | 'gradient' | null;

export function DynamicBackground({ pageContent }: { pageContent: string }) {
  const [animation, setAnimation] = useState<AnimationType>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      async function fetchAnimation() {
        const animName = await getBackgroundAnimation(pageContent);
        // Ensure the returned name is one of the valid types
        if (['stars', 'particles', 'gradient'].includes(animName)) {
            setAnimation(animName as AnimationType);
        } else {
            setAnimation('particles'); // Default to particles for AI theme
        }
      }
      fetchAnimation();
    }
  }, [pageContent, isMounted]);
  
  if (!isMounted) {
    return (
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>
      </div>
    );
  }

  const renderBackground = () => {
    switch (animation) {
      case 'stars':
        return <StarsBackground />;
      case 'particles':
        return <ParticlesBackground />;
      case 'gradient':
        return <GradientBackground />;
      default:
        // Enhanced AI-themed background
        return (
          <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Animated gradient orbs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
              <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse-slow"></div>
              <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-pulse-slow delay-2000"></div>
            </div>
            
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
            
            {/* Floating particles */}
            <div className="absolute inset-0">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-blue-400 rounded-full animate-float opacity-60"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 6}s`,
                    animationDuration: `${6 + Math.random() * 4}s`
                  }}
                />
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 -z-10">
        {renderBackground()}
    </div>
  );
}
