import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { SignalSyncContext, type SignalSyncValue } from "@/lib/signal-sync-context";
import {
  nextStreamPulse,
  probeSignal,
  PULSE_MS,
  SIGNAL_MS,
  type SignalPulse,
} from "@/lib/signal-sync";

export function SignalSyncProvider({ children }: { children: ReactNode }) {
  const [running, setRunning] = useState(false);
  const [pulse, setPulse] = useState<SignalPulse | null>(null);
  const [lastPulse, setLastPulse] = useState<SignalPulse | null>(null);
  const lastRef = useRef<SignalPulse | null>(null);
  const clearTimer = useRef<number | undefined>(undefined);

  const emit = useCallback((next: SignalPulse) => {
    lastRef.current = next;
    setPulse(next);
    setLastPulse(next);
    if (clearTimer.current !== undefined) window.clearTimeout(clearTimer.current);
    clearTimer.current = window.setTimeout(() => setPulse(null), PULSE_MS);
  }, []);

  useEffect(() => {
    if (!running) return;
    emit(nextStreamPulse(lastRef.current));
    const interval = window.setInterval(() => {
      emit(nextStreamPulse(lastRef.current));
    }, SIGNAL_MS);
    return () => window.clearInterval(interval);
  }, [running, emit]);

  useEffect(() => {
    if (running) return;
    if (clearTimer.current !== undefined) window.clearTimeout(clearTimer.current);
    setPulse(null);
  }, [running]);

  useEffect(
    () => () => {
      if (clearTimer.current !== undefined) window.clearTimeout(clearTimer.current);
    },
    [],
  );

  const toggleRunning = useCallback(() => setRunning((active) => !active), []);

  const probeZone = useCallback(
    (zone: number) => {
      emit(probeSignal(lastRef.current, zone));
    },
    [emit],
  );

  const value = useMemo<SignalSyncValue>(
    () => ({ running, toggleRunning, pulse, lastPulse, probeZone }),
    [running, toggleRunning, pulse, lastPulse, probeZone],
  );

  return <SignalSyncContext.Provider value={value}>{children}</SignalSyncContext.Provider>;
}
