import { useState, useEffect, useRef } from 'react';

interface StatCounterProps {
  end: number;
  suffix?: string;
  label: string;
  isYear?: boolean;
}

export default function StatCounter({ end, suffix = '', label, isYear = false }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    if (isYear) {
      setCount(end);
      return;
    }

    const duration = 1500;
    const steps = 40;
    const increment = end / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [started, end, isYear]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl font-bold text-gold font-heading">
        {isYear ? count : count}
        <span className="text-gold-light text-2xl sm:text-3xl">{suffix}</span>
      </div>
      <div className="text-white/70 mt-2 text-sm sm:text-base">{label}</div>
    </div>
  );
}
