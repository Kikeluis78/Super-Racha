"use client";

import { GameHeader } from "@/components/game/GameHeader";
import { GameFooter } from "@/components/game/GameFooter";
import { StreakPath } from "@/components/game/StreakPath";
import { GameBackground } from "@/components/game/GameBackground";
import { useStreak } from "@/hooks/useStreak";

/** Pantalla Home del juego — caminito de la racha */
export default function App() {
  const { nodes, currentIndex, doneCount } = useStreak();

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Fondo cartoon japonés */}
      <GameBackground />

      <GameHeader userName="Jugador" streak={doneCount} coins={120} points={340} />

      <main className="relative z-10 mx-auto w-full max-w-md flex-1 overflow-y-auto px-4 pb-6 pt-5">
        {/* Título */}
        <section className="mb-6 text-center">
          <h3 className="text-outline text-4xl uppercase text-gold drop-shadow-lg">
            Inicia tu racha ganadora.
          </h3>
        </section>

        {/* Caminito */}
        <StreakPath nodes={nodes} currentIndex={currentIndex} />
      </main>

      <GameFooter />
    </div>
  );
}
