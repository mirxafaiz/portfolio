"use client";

import { useEffect, useRef, useState } from "react";

export default function MaskText({ as: Tag = "span", lines, className = "", lineClassName = "", step = 90 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`${shown ? "is-in" : ""} ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className={`mask-line ${lineClassName}`} style={{ "--d": `${i * step}ms` }}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
