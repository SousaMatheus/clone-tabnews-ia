'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';

const Confetti = dynamic(() => import('react-confetti'), {
  ssr: false,
});

const CONFETTI_DURATION_MS = 4500;

export default function ConfettiEffect() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isActive, setIsActive] = useState(false);
  const [recycle, setRecycle] = useState(true);

  const stopTimerRef = useRef(null);
  const recycleRef = useRef(true);
  const hasStartedRef = useRef(false);

  const launchConfetti = useCallback(() => {
    hasStartedRef.current = true;
    const width = window.innerWidth;
    const height = window.innerHeight;

    setDimensions((prev) =>
      prev.width === width && prev.height === height ? prev : { width, height }
    );

    recycleRef.current = true;
    setRecycle(true);
    setIsActive(true);

    if (stopTimerRef.current) {
      clearTimeout(stopTimerRef.current);
    }

    // Interrompe emissão após 4,5s para que as partículas existentes caiam naturalmente
    stopTimerRef.current = setTimeout(() => {
      recycleRef.current = false;
      setRecycle(false);
    }, CONFETTI_DURATION_MS);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return () => {
        if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
      };
    }

    // Adia o download e execução do canvas de confete para após a hidratação/primeira pintura
    let cancelled = false;
    let idleHandle;
    const start = () => {
      if (!cancelled && !hasStartedRef.current) launchConfetti();
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(start, { timeout: 600 });
    } else {
      idleHandle = window.requestAnimationFrame(start);
    }

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      } else {
        window.cancelAnimationFrame(idleHandle);
      }
      if (stopTimerRef.current) {
        clearTimeout(stopTimerRef.current);
      }
    };
  }, [launchConfetti]);

  useEffect(() => {
    if (!isActive) return;

    let rafId = 0;

    const handleResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const width = window.innerWidth;
        const height = window.innerHeight;
        setDimensions((prev) =>
          prev.width === width && prev.height === height
            ? prev
            : { width, height }
        );
      });
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isActive]);

  const handleConfettiComplete = useCallback(() => {
    if (!recycleRef.current) {
      setIsActive(false);
    }
  }, []);

  return (
    <>
      {isActive && dimensions.width > 0 ? (
        <div className="confetti-overlay" aria-hidden="true">
          <Confetti
            width={dimensions.width}
            height={dimensions.height}
            recycle={recycle}
            numberOfPieces={350}
            gravity={0.22}
            onConfettiComplete={handleConfettiComplete}
          />
        </div>
      ) : null}
      <button
        type="button"
        onClick={launchConfetti}
        className="confetti-btn"
        title="Disparar confete novamente"
      >
        🎉 Jogar confete
      </button>
    </>
  );
}
