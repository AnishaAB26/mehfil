import { useState, useEffect, useMemo, useCallback } from 'react';
import { TimePhaseId, TimePhaseConfig, TIME_PHASES, getCurrentTimePhaseId, formatTimeOfDay } from '../utils/timeShift';

export function useTimeShift() {
  const [manualPhase, setManualPhase] = useState<TimePhaseId | null>(null);
  const [realTimePhase, setRealTimePhase] = useState<TimePhaseId>(() => getCurrentTimePhaseId());
  const [currentTimeStr, setCurrentTimeStr] = useState<string>(() => formatTimeOfDay());

  // Periodically check real-world time every 30 seconds
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setRealTimePhase(getCurrentTimePhaseId(now));
      setCurrentTimeStr(formatTimeOfDay(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const activePhaseId = manualPhase ?? realTimePhase;
  const isAuto = manualPhase === null;

  const config: TimePhaseConfig = useMemo(() => {
    return TIME_PHASES[activePhaseId] || TIME_PHASES.twilight;
  }, [activePhaseId]);

  const setTimePhaseManual = useCallback((phase: TimePhaseId | 'auto') => {
    if (phase === 'auto') {
      setManualPhase(null);
    } else {
      setManualPhase(phase);
    }
  }, []);

  const cycleNextPhase = useCallback(() => {
    const order: Array<TimePhaseId | 'auto'> = ['auto', 'dawn', 'day', 'sunset', 'twilight', 'midnight'];
    const currentKey = manualPhase === null ? 'auto' : manualPhase;
    const currentIndex = order.indexOf(currentKey);
    const nextKey = order[(currentIndex + 1) % order.length];
    setTimePhaseManual(nextKey);
  }, [manualPhase, setTimePhaseManual]);

  return {
    activePhaseId,
    config,
    isAuto,
    realTimePhase,
    currentTimeStr,
    setTimePhaseManual,
    cycleNextPhase,
  };
}
