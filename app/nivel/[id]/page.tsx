"use client";

import { useParams, useRouter } from "next/navigation";
import { Flame, Lock, ArrowLeft, Check } from "lucide-react";
import { GameBackground } from "@/components/game/GameBackground";
import { GameHeader } from "@/components/game/GameHeader";
import { GameFooter } from "@/components/game/GameFooter";

/** 7 días de racha para cada nivel */
const STREAK_DAYS = [
  { day: 1, label: "Día 1", state: "done"    },
  { day: 2, label: "Día 2", state: "done"    },
  { day: 3, label: "Día 3", state: "current" },
  { day: 4, label: "Día 4", state: "locked"  },
  { day: 5, label: "Día 5", state: "locked"  },
  { day: 6, label: "Día 6", state: "locked"  },
  { day: 7, label: "Día 7", state: "locked"  },
] as const;

type DayState = "done" | "current" | "locked";

interface StreakDay {
  day: number;
  label: string;
  state: DayState;
}

export default function NivelPage() {
  const params = useParams();
  const router = useRouter();
  const nivelId = params.id as string;

  return (
    <div className="relative flex min-h-screen flex-col">
      <GameBackground />

      <GameHeader userName="Jugador" streak={2} coins={120} points={340} />

      <main className="relative z-10 mx-auto w-full max-w-md flex-1 px-4 pb-6 pt-4">

        {/* Botón volver */}
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-4 flex items-center gap-1 rounded-full border-2 border-white/40 bg-black/30 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm active:scale-95 transition-transform"
        >
          <ArrowLeft className="size-4" />
          Volver
        </button>

        {/* Título del nivel */}
        <section className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70 drop-shadow">
            Racha de 7 días
          </p>
          <h1
            className="mt-1 text-4xl font-black uppercase tracking-wide"
            style={{ color: "#FFE066", textShadow: "0 2px 8px #000, 0 0 20px #f5c51866" }}
          >
            Nivel {nivelId}
          </h1>
          <p className="mt-1 text-sm font-semibold text-white drop-shadow">
            Entra cada día y completa tu racha completa.
          </p>
        </section>

        {/* Grilla de 7 días */}
        <section className="grid grid-cols-4 gap-3">
          {(STREAK_DAYS as readonly StreakDay[]).map((item) => (
            <DayCard key={item.day} item={item} />
          ))}
        </section>

        {/* Botón reclamar — solo si hay día actual */}
        <section className="mt-8 text-center">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border-4 border-gold bg-flame-grad px-8 py-4 text-lg font-black uppercase text-flame-foreground shadow-pop active:scale-95 transition-transform"
          >
            <Flame className="size-6" strokeWidth={2.5} />
            Reclamar día 3
          </button>
        </section>

      </main>

      <GameFooter />
    </div>
  );
}

/* ─── Tarjeta de día ──────────────────────────────── */

function DayCard({ item }: { item: StreakDay }) {
  if (item.state === "done") {
    return (
      <div className="flex flex-col items-center gap-1 rounded-2xl border-2 border-gold bg-grass/70 px-2 py-3 shadow-pop">
        <Check className="size-5 text-gold" strokeWidth={3} />
        <span className="text-[10px] font-black text-white drop-shadow">{item.label}</span>
      </div>
    );
  }

  if (item.state === "current") {
    return (
      <div className="pulse-ring flex flex-col items-center gap-1 rounded-2xl border-2 border-gold bg-flame-grad px-2 py-3 shadow-pop">
        <Flame className="size-5 text-flame-foreground" strokeWidth={2.5} />
        <span className="text-[10px] font-black text-flame-foreground drop-shadow">{item.label}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl border-2 border-border bg-card/50 px-2 py-3 opacity-50 shadow-md">
      <Lock className="size-4 text-muted-foreground" />
      <span className="text-[10px] font-black text-muted-foreground">{item.label}</span>
    </div>
  );
}
