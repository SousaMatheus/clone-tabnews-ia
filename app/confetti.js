'use client';

import { useState, useEffect } from 'react';
import Confetti from 'react-confetti';

export default function ConfettiEffect() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isClient, setIsClient] = useState(false);
  const [recycle, setRecycle] = useState(true);
  const [confettiKey, setConfettiKey] = useState(0);

  useEffect(() => {
    setIsClient(true);
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);

    // Stop creating new particles after 4.5 seconds so they fall gracefully
    const timer = setTimeout(() => {
      setRecycle(false);
    }, 4500);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, [confettiKey]);

  const triggerAgain = () => {
    setRecycle(true);
    setConfettiKey((prev) => prev + 1);
  };

  return (
    <>
      {isClient && dimensions.width > 0 && (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}>
          <Confetti
            key={confettiKey}
            width={dimensions.width}
            height={dimensions.height}
            recycle={recycle}
            numberOfPieces={350}
            gravity={0.22}
          />
        </div>
      )}
      <button
        type="button"
        onClick={triggerAgain}
        className="confetti-btn"
        title="Disparar confete novamente"
      >
        🎉 Jogar confete
      </button>
    </>
  );
}
