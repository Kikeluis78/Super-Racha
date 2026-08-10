"use client";

import { useState } from "react";
import App from "@/App";
import { LoadingScreen } from "@/components/game/LoadingScreen";
import { OnboardingScreen } from "@/components/game/OnboardingScreen";
import { emptySession, type WorldSession } from "@/worldcoin/types";

export default function HomePage() {
  const [loaded, setLoaded] = useState<boolean>(false);
  const [entered, setEntered] = useState<boolean>(false);
  const [session, setSession] = useState<WorldSession>(emptySession);

  if (!loaded) return <LoadingScreen onFinish={() => setLoaded(true)} />;

  if (!entered) {
    return (
      <OnboardingScreen
        session={session}
        onConnectWallet={() =>
          setSession((prev: WorldSession) => ({
            ...prev,
            wallet: "connected",
            walletInfo: { address: "0x7f...9a21", username: "jugador.world" },
          }))
        }
        onVerify={() =>
          setSession((prev: WorldSession) => ({
            ...prev,
            verification: "verified",
            verificationLevel: "orb",
          }))
        }
        onEnter={() => setEntered(true)}
      />
    );
  }

  return <App />;
}
