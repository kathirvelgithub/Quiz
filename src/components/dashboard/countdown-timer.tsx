"use client";

import { useState, useEffect, useCallback } from 'react';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { useDoc } from '@/firebase/firestore/use-doc';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Timer } from 'lucide-react';

type CountdownTimerProps = {
  duration: number; // total hackathon duration in seconds
  variant?: 'full' | 'mini'; // 'full' = big dashboard card, 'mini' = compact header widget
  onTimeUp?: () => void; // callback when timer reaches 0
};

export default function CountdownTimer({ duration, variant = 'full', onTimeUp }: CountdownTimerProps) {
  const { user } = useUser();
  const firestore = useFirestore();
  const [timeLeft, setTimeLeft] = useState(duration);
  const [hasTriggeredTimeUp, setHasTriggeredTimeUp] = useState(false);

  // Read the participant's startTime from Firestore
  const timerRef = useMemoFirebase(
    () => user ? doc(firestore, 'participants', user.uid) : null,
    [firestore, user]
  );
  const { data: participant, isLoading } = useDoc<{ startTime?: Timestamp }>(timerRef);

  // On first load, stamp a startTime if the participant doc doesn't already have one
  useEffect(() => {
    if (isLoading || !user || !participant) return;

    if (!participant.startTime) {
      const ref = doc(firestore, 'participants', user.uid);
      setDocumentNonBlocking(ref, { startTime: serverTimestamp() }, { merge: true });
    }
  }, [isLoading, user, participant, firestore]);

  // Calculate remaining time from the persisted startTime
  const calcRemaining = useCallback(() => {
    if (!participant?.startTime) return duration;
    const startMs = participant.startTime.toMillis();
    const elapsed = Math.floor((Date.now() - startMs) / 1000);
    return Math.max(0, duration - elapsed);
  }, [participant, duration]);

  // Sync timeLeft whenever participant data arrives or changes
  useEffect(() => {
    setTimeLeft(calcRemaining());
  }, [calcRemaining]);

  // Tick every second
  useEffect(() => {
    if (timeLeft <= 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft(calcRemaining());
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft, calcRemaining]);

  // Fire onTimeUp callback once when timer reaches 0
  useEffect(() => {
    if (timeLeft <= 0 && !hasTriggeredTimeUp && onTimeUp) {
      setHasTriggeredTimeUp(true);
      onTimeUp();
    }
  }, [timeLeft, hasTriggeredTimeUp, onTimeUp]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const isLow = timeLeft < 600; // last 10 minutes
  const isExpired = timeLeft <= 0;

  const timeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  /* ── Mini variant: compact chip for the header bar ── */
  if (variant === 'mini') {
    return (
      <div
        className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-mono font-bold transition-colors ${
          isExpired
            ? 'bg-destructive text-destructive-foreground'
            : isLow
              ? 'bg-destructive/15 text-destructive animate-pulse'
              : 'bg-secondary text-secondary-foreground'
        }`}
      >
        <Timer className="h-4 w-4" />
        <span>{isExpired ? "TIME UP" : timeString}</span>
      </div>
    );
  }

  /* ── Full variant: big blocks for the dashboard page ── */
  return (
    <div className="grid grid-flow-col gap-5 text-center auto-cols-max">
        <div className={`flex flex-col p-4 rounded-lg ${isLow ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-secondary-foreground'}`}>
            <span className="font-mono text-5xl font-extrabold">
                {String(hours).padStart(2, '0')}
            </span>
            hours
        </div>
        <div className={`flex flex-col p-4 rounded-lg ${isLow ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-secondary-foreground'}`}>
            <span className="font-mono text-5xl font-extrabold">
                {String(minutes).padStart(2, '0')}
            </span>
            min
        </div>
        <div className={`flex flex-col p-4 rounded-lg ${isLow ? 'bg-destructive/10 text-destructive animate-pulse' : 'bg-secondary text-secondary-foreground'}`}>
            <span className="font-mono text-5xl font-extrabold">
                {String(seconds).padStart(2, '0')}
            </span>
            sec
        </div>
    </div>
  );
}
