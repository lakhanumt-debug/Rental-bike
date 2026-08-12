import { animate } from "framer-motion";
import { useEffect, useState } from "react";

export function useCounter(end: number, isActive: boolean, duration = 1.8) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) {
      return undefined;
    }

    const controls = animate(0, end, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => setCount(Math.round(latest)),
    });

    return () => controls.stop();
  }, [duration, end, isActive]);

  return count;
}