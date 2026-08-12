import { useInView } from "framer-motion";
import { useRef } from "react";
import { useCounter } from "../../hooks/useCounter";

export default function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useCounter(value, isInView);

  return (
    <span ref={ref} className="animatedCounter">
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}