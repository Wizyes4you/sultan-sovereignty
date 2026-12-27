import { createContext, useContext } from "react";
import type { SignalPulse } from "./signal-sync";

export interface SignalSyncValue {
  running: boolean;
  toggleRunning: () => void;
  pulse: SignalPulse | null;
  lastPulse: SignalPulse | null;
  probeZone: (zone: number) => void;
}

export const SignalSyncContext = createContext<SignalSyncValue | null>(null);

export function useSignalSync(): SignalSyncValue {
  const value = useContext(SignalSyncContext);
  if (!value) throw new Error("useSignalSync must be used inside SignalSyncProvider");
  return value;
}
