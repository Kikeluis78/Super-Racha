"use client";

import { Wallet, ShieldCheck, Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WorldSession } from "@/worldcoin/types";

export interface OnboardingScreenProps {
  session: WorldSession;
  onConnectWallet: () => void;
  onVerify: () => void;
  onEnter: () => void;
}

/** Puerta de entrada al juego: conectar wallet y verificar identidad (estático). */
export function OnboardingScreen({
  session,
  onConnectWallet,
  onVerify,
  onEnter,
}: OnboardingScreenProps) {
  const walletDone = session.wallet === "connected";
  const verifyDone = session.verification === "verified";

  return (
    <div
      className="flex min-h-screen flex-col items-center px-5 py-40"
      style={{
        backgroundImage: "url('/assets/home/fondoHome.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
         backgroundPosition: "37% center"
      }}
    >
      {/* Subtítulo en la parte superior, debajo del logo de la imagen */}
      <p className="text-xl font-bold text-blue-900 ">
        Entra cada día, reclama tus tokens 
        </p> <p  className="text-xl font-bold text-red-900 "  > y no rompas tu racha.</p>
      

      <main className="relative z-10 w-full max-w-md text-center">
        <ol className="mt-8 flex flex-col gap-3 text-left">
          <StepCard
            index={1}
            title="Conectar wallet"
            description="Vincula tu wallet de World App para guardar tu progreso."
            icon={<Wallet className="size-5" />}
            done={walletDone}
            actionLabel={walletDone ? "Conectada" : "Conectar"}
            onAction={onConnectWallet}
          />
          <StepCard
            index={2}
            title="Verificar identidad"
            description="Confirma que eres humano con World ID para reclamar premios."
            icon={<ShieldCheck className="size-5" />}
            done={verifyDone}
            disabled={!walletDone}
            actionLabel={verifyDone ? "Verificado" : "Verificar"}
            onAction={onVerify}
          />
        </ol>

        <Button
          size="lg"
          disabled={!walletDone || !verifyDone}
          onClick={onEnter}
          className="mt-8 w-full rounded-full border-4 border-border shadow-pop"
        >
          Entrar al juego
          <ChevronRight className="size-5" />
        </Button>

        <p className="mt-4 text-[11px] font-semibold text-muted-foreground">
          Maquetación estática — la conexión real llega en la siguiente fase.
        </p>
      </main>
    </div>
  );
}

interface StepCardProps {
  index: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  done: boolean;
  disabled?: boolean;
  actionLabel: string;
  onAction: () => void;
}

function StepCard({
  index,
  title,
  description,
  icon,
  done,
  disabled = false,
  actionLabel,
  onAction,
}: StepCardProps) {
  return (
    <li
      className={`flex items-center gap-3 rounded-2xl border-4 border-border bg-card/90 p-3 shadow-pop ${
        disabled ? "opacity-50" : ""
      }`}
    >
      <div
        className={`flex size-11 shrink-0 items-center justify-center rounded-full border-4 border-border ${
          done ? "bg-grass text-foreground" : "bg-secondary"
        }`}
      >
        {done ? <Check className="size-5" /> : icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold leading-tight">
          {index}. {title}
        </p>
        <p className="text-[11px] font-semibold text-muted-foreground">{description}</p>
      </div>
      <Button
        size="sm"
        variant={done ? "secondary" : "default"}
        disabled={disabled || done}
        onClick={onAction}
        className="rounded-full border-2 border-border"
      >
        {actionLabel}
      </Button>
    </li>
  );
}
