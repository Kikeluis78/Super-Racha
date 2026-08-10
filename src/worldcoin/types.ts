/** Tipos para la integración con World App (SDK Worldcoin) */

export type WalletState = "idle" | "connected" | "disconnected";
export type VerificationState = "idle" | "verified" | "failed";

export interface WalletInfo {
  address: string;
  username: string;
}

export interface VerificationInfo {
  level: "phone" | "orb";
  credential: string;
}

export interface WorldSession {
  wallet: WalletState;
  walletInfo?: WalletInfo;
  verification: VerificationState;
  verificationLevel?: "phone" | "orb";
  verificationCredential?: string;
}

export const emptySession: WorldSession = {
  wallet: "idle",
  verification: "idle",
};
