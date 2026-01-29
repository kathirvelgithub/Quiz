"use client";

import { useState, useEffect } from 'react';

type CountdownTimerProps = {
  duration: number; // in seconds
};

export default function CountdownTimer({ duration }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="grid grid-flow-col gap-5 text-center auto-cols-max">
        <div className="flex flex-col p-4 bg-secondary rounded-lg text-secondary-foreground">
            <span className="font-mono text-5xl font-extrabold">
                {String(hours).padStart(2, '0')}
            </span>
            hours
        </div>
        <div className="flex flex-col p-4 bg-secondary rounded-lg text-secondary-foreground">
            <span className="font-mono text-5xl font-extrabold">
                {String(minutes).padStart(2, '0')}
            </span>
            min
        </div>
        <div className="flex flex-col p-4 bg-secondary rounded-lg text-secondary-foreground">
            <span className="font-mono text-5xl font-extrabold">
                {String(seconds).padStart(2, '0')}
            </span>
            sec
        </div>
    </div>
  );
}
