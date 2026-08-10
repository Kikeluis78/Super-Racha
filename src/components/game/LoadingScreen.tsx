"use client";

import { useEffect, useState } from "react";

const DURATION_MS = 5000;

// Monedas fijas para lluvia (caen desde arriba) - distribuidas mejor
const COIN_RAIN = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: 5 + (i * 15), // Más separadas: 5%, 13%, 21%, 29%...
  delay: i * 0.2, // Delays más escalonados: 0s, 0.4s, 0.8s, 1.2s...
  duration: 3 + (i % 2) * 0.5, // Duraciones: 3s o 3.5s
  size: 48 + (i % 2) * 8, // Tamaños: 48px o 56px
}));

export function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(Math.floor((elapsed / DURATION_MS) * 100), 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(onFinish, 600);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-slate-900 pb-16 pt-12">

      {/* Fondo - ajustado igual que el Home */}
      <div 
        className="absolute inset-0 bg-cover"
        style={{ 
          backgroundImage: "url('/assets/spinner/background.png')",
          backgroundPosition: "58% center"
        }}
      />

      {/* Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/40" />

      {/* Lluvia de monedas */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {COIN_RAIN.map((coin) => (
          <div
            key={coin.id}
            className="absolute"
            style={{
              left: `${coin.left}%`,
              top: "-10%",
              animation: `coinFall ${coin.duration}s ${coin.delay}s linear infinite`,
            }}
          >
            <img 
              src="/assets/spinner/coin.png"
              alt=""
              className="drop-shadow-lg"
              style={{
                width: `${coin.size}px`,
                height: `${coin.size}px`,
              }}
            />
          </div>
        ))}
      </div>

    
      {/* Espaciador */}
      <div className="flex-1" />

      {/* Barra de progreso horizontal + contador */}
      <div className="relative z-20 w-full max-w-sm px-6 pb-20">
        <div className="mb-3 text-center">
          <span className="text-6xl font-black tabular-nums text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
            {progress}
          </span>
        </div>
        
        <div className="h-4 w-full overflow-hidden rounded-full border-4 border-white/20 bg-black/40 shadow-xl">
          <div
            className="h-full rounded-full bg-linear-to-r from-yellow-400 to-yellow-500 transition-all duration-100 ease-linear"
            style={{ 
              width: `${progress}%`,
              boxShadow: "0 0 12px rgba(245, 197, 24, 0.8)"
            }}
          />
        </div>
        
        <p className="mt-3 text-center text-sm font-bold uppercase tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          Preparando tu experiencia...
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes coinFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
        .animate-fadeIn { animation: fadeIn 0.8s ease both; }
      `}</style>
    </main>
  );
}
