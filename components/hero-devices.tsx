"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";

/**
 * A website, a phone and a smart thermostat, drawn as simple shapes. The switch on the
 * phone turns on, the thermostat warms up and the chart on the website rises.
 * The "demo-" animations for this are in globals.css.
 */
export function HeroDevices() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[10/9] w-full max-w-[36rem]">
      <Floating className="top-0 left-0 w-[88%]" drift={30} delay={100}>
        <Website />
      </Floating>
      <Floating className="bottom-0 left-[8%] w-[41%]" drift={90} delay={300}>
        <Thermostat />
      </Floating>
      <Floating className="top-[20%] right-0 w-[35%] rotate-3" drift={140} delay={200}>
        <Phone />
      </Floating>
    </div>
  );
}

type FloatingProps = {
  className: string;
  /** How far it moves up while the hero scrolls away. */
  drift: number;
  delay: number;
  children: ReactNode;
};

function Floating({ className, drift, delay, children }: FloatingProps) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, -drift]);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`absolute ${className}`}
      style={reduceMotion ? undefined : { y }}
    >
      <div className="animate-arrive" style={{ animationDelay: `${delay}ms` }}>
        <div
          className="animate-float drop-shadow-2xl"
          style={{ animationDelay: `${-drift * 45}ms` }}
        >
          {children}
        </div>
      </div>
    </motion.div>
  );
}

const bars = [40, 62, 50, 78, 98];

function Website() {
  return (
    <svg viewBox="0 0 480 320" className="block w-full">
      <rect width="480" height="320" rx="18" fill="#ffffff" />
      <path d="M0 40V18A18 18 0 0 1 18 0h444a18 18 0 0 1 18 18v22Z" fill="#dbe6ec" />
      {[22, 40, 58].map((x) => (
        <circle key={x} cx={x} cy="20" r="5" fill="#a9bfca" />
      ))}
      <rect x="150" y="11" width="180" height="18" rx="9" fill="#f3f7f9" />

      {/* Headline, text and button */}
      <rect x="32" y="70" width="170" height="18" rx="6" fill="#08222f" />
      <rect x="32" y="97" width="120" height="18" rx="6" fill="#08222f" />
      <rect x="32" y="130" width="150" height="8" rx="4" fill="#b7cad4" />
      <rect x="32" y="146" width="128" height="8" rx="4" fill="#b7cad4" />
      <rect x="32" y="170" width="78" height="26" rx="13" fill="#c41f3a" />

      {/* Chart */}
      <rect x="226" y="64" width="226" height="150" rx="14" fill="#edf3f6" />
      {bars.map((height, index) => (
        <rect
          key={index}
          x={240 + index * 23}
          y={198 - height}
          width="15"
          height={height}
          rx="5"
          fill={index === 4 ? "#c41f3a" : "#1f6f9f"}
          className="demo-bar"
          style={{ animationDelay: `${index * 70}ms` }}
        />
      ))}

      {[32, 176, 320].map((x) => (
        <g key={x}>
          <rect x={x} y="234" width="132" height="62" rx="12" fill="#edf3f6" />
          <rect x={x + 14} y="250" width="60" height="8" rx="4" fill="#7f9aa8" />
          <rect x={x + 14} y="268" width="92" height="8" rx="4" fill="#d3dfe5" />
        </g>
      ))}
    </svg>
  );
}

function Phone() {
  return (
    <svg viewBox="0 0 200 410" className="block w-full">
      <rect width="200" height="410" rx="34" fill="#04121b" />
      <rect x="1" y="1" width="198" height="408" rx="33" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2" />
      <rect x="9" y="9" width="182" height="392" rx="26" fill="#ffffff" />
      <rect x="72" y="19" width="56" height="15" rx="7.5" fill="#04121b" />

      <rect x="26" y="56" width="58" height="9" rx="4.5" fill="#a9bfca" />
      <rect x="26" y="74" width="96" height="14" rx="6" fill="#08222f" />

      {/* Dial */}
      <circle cx="100" cy="168" r="50" fill="none" stroke="#e3ecf0" strokeWidth="13" />
      <circle
        cx="100"
        cy="168"
        r="50"
        fill="none"
        stroke="#1f6f9f"
        strokeWidth="13"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        transform="rotate(-90 100 168)"
        className="demo-dial"
      />
      <path d="m106 144-18 28h12l-6 20 18-28h-12Z" fill="#c41f3a" />

      {/* Rows with switches. The first one is the one that moves. */}
      {[246, 294].map((y, index) => (
        <g key={y}>
          <rect x="22" y={y} width="156" height="40" rx="13" fill="#f0f5f7" />
          <rect x="36" y={y + 16} width="58" height="8" rx="4" fill="#7f9aa8" />
          <rect
            x="130"
            y={y + 10}
            width="36"
            height="20"
            rx="10"
            fill="#b7cad4"
            className={index === 0 ? "demo-track" : undefined}
          />
          <circle
            cx="140"
            cy={y + 20}
            r="7.5"
            fill="#ffffff"
            className={index === 0 ? "demo-knob" : undefined}
          />
        </g>
      ))}
      <rect x="22" y="350" width="156" height="32" rx="16" fill="#08222f" />
      <rect x="72" y="362" width="56" height="8" rx="4" fill="#ffffff" />
    </svg>
  );
}

/** Three quarters of a circle, open at the bottom. */
const gauge = "M64.8 175.2A78 78 0 1 1 175.2 175.2";

/** A round smart thermostat. It warms up when the phone switches it on. */
function Thermostat() {
  const arc = {
    d: gauge,
    fill: "none",
    strokeWidth: 11,
    strokeLinecap: "round",
  } as const;
  const number = {
    x: 126,
    y: 137,
    textAnchor: "middle",
    fontSize: 54,
    fontWeight: 600,
    letterSpacing: -2,
    fill: "#ffffff",
  } as const;

  return (
    <svg viewBox="0 0 240 240" className="block w-full">
      <defs>
        <linearGradient id="thermostat-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b7cad4" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="120" r="118" fill="url(#thermostat-rim)" />
      <circle cx="120" cy="120" r="104" fill="#08222f" />

      <path {...arc} stroke="#1c4153" />
      <path {...arc} stroke="#4d9fce" pathLength="100" strokeDasharray="100 200" className="demo-dial" />
      <g className="demo-light">
        <path {...arc} stroke="#ff5a75" pathLength="100" strokeDasharray="100 200" className="demo-dial" />
      </g>

      <text {...number} className="demo-idle">
        18°
      </text>
      <text {...number} className="demo-light">
        24°
      </text>

      {/* Wi-Fi sign */}
      <g fill="none" stroke="#8fb0c0" strokeWidth="4.5" strokeLinecap="round">
        <path d="M106 176a20 20 0 0 1 28 0M112.5 183.5a11 11 0 0 1 15 0" />
      </g>
      <circle cx="120" cy="191" r="3" fill="#8fb0c0" />
    </svg>
  );
}
