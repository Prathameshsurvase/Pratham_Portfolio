"use client";

/* ─── Hand-drawn SVG doodles scattered across the page ─── */
export type DoodleShape = "smiley" | "sparkle" | "asterisk" | "arrow-down" | "arrow-curl" |
  "cloud" | "loop" | "wave" | "star" | "scribble-circle" | "tick";

interface D {
  id: string; top: string;
  left?: string; right?: string;
  size: number; opacity: number;
  rotate?: number;
  color: string;
  anim: string;
  shape: DoodleShape;
}

const DOODLES: D[] = [
  // Hero area
  { id:"d1",  shape:"cloud",           top:"8vh",   left:"3vw",   size:58,  opacity:0.40, rotate:-5,  color:"var(--ink)", anim:"doodle-float 6s ease-in-out infinite 1s" },
  { id:"d2",  shape:"sparkle",         top:"12vh",  right:"11vw", size:32,  opacity:0.45, rotate:0,   color:"var(--muted)", anim:"doodle-float 4s ease-in-out infinite" },
  { id:"d3",  shape:"sparkle",         top:"18vh",  right:"18vw", size:18,  opacity:0.35, rotate:0,   color:"var(--muted)", anim:"doodle-wiggle 3s ease-in-out infinite 0.5s" },
  { id:"d4",  shape:"smiley",          top:"28vh",  left:"5vw",   size:44,  opacity:0.35, rotate:8,   color:"var(--ink)", anim:"doodle-float 7s ease-in-out infinite 2s" },
  // Tools area
  { id:"d5",  shape:"arrow-down",      top:"48vh",  right:"6vw",  size:46,  opacity:0.45, rotate:-10, color:"var(--ink)", anim:"doodle-float 4.5s ease-in-out infinite" },
  { id:"d6",  shape:"asterisk",        top:"58vh",  left:"7vw",   size:26,  opacity:0.45, rotate:0,   color:"var(--muted)", anim:"doodle-spin 9s linear infinite" },
  { id:"d7",  shape:"scribble-circle", top:"70vh",  right:"8vw",  size:52,  opacity:0.25, rotate:12,  color:"var(--ink)", anim:"doodle-float 5s ease-in-out infinite 1s" },
  // Experience area
  { id:"d8",  shape:"wave",            top:"100vh", right:"5vw",  size:60,  opacity:0.25, rotate:0,   color:"var(--ink)", anim:"doodle-float 5.5s ease-in-out infinite" },
  { id:"d9",  shape:"sparkle",         top:"118vh", left:"6vw",   size:30,  opacity:0.45, rotate:0,   color:"var(--muted)", anim:"doodle-wiggle 4s ease-in-out infinite 1s" },
  { id:"d10", shape:"arrow-curl",      top:"135vh", right:"9vw",  size:50,  opacity:0.35, rotate:0,   color:"var(--ink)", anim:"doodle-float 4s ease-in-out infinite" },
  { id:"d11", shape:"tick",            top:"155vh", left:"4vw",   size:36,  opacity:0.40, rotate:-8,  color:"var(--muted)", anim:"doodle-wiggle 5s ease-in-out infinite 0.5s" },
  // Projects area
  { id:"d12", shape:"star",            top:"185vh", left:"5vw",   size:40,  opacity:0.40, rotate:15,  color:"var(--ink)", anim:"doodle-spin 14s linear infinite reverse" },
  { id:"d13", shape:"cloud",           top:"210vh", right:"7vw",  size:48,  opacity:0.25, rotate:5,   color:"var(--ink)", anim:"doodle-float 7s ease-in-out infinite 1.5s" },
  { id:"d14", shape:"loop",            top:"240vh", left:"6vw",   size:46,  opacity:0.30, rotate:0,   color:"var(--ink)", anim:"doodle-float 5s ease-in-out infinite 1s" },
  { id:"d15", shape:"asterisk",        top:"268vh", right:"10vw", size:22,  opacity:0.40, rotate:0,   color:"var(--muted)", anim:"doodle-spin 8s linear infinite" },
  // CTA area
  { id:"d16", shape:"sparkle",         top:"295vh", left:"7vw",   size:34,  opacity:0.45, rotate:0,   color:"var(--muted)", anim:"doodle-float 4.5s ease-in-out infinite 2s" },
  { id:"d17", shape:"arrow-down",      top:"320vh", right:"8vw",  size:42,  opacity:0.40, rotate:10,  color:"var(--ink)", anim:"doodle-float 5s ease-in-out infinite" },
  { id:"d18", shape:"smiley",          top:"345vh", left:"5vw",   size:50,  opacity:0.30, rotate:-6,  color:"var(--ink)", anim:"doodle-float 6.5s ease-in-out infinite 1s" },
];

export function Shape({ shape, size, fill }: { shape: D["shape"]; size: number; fill: string }) {
  const sw = "1.9";
  const lc = "round";
  switch (shape) {
    case "smiley":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="13" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
          <circle cx="11" cy="13" r="1.5" fill={fill}/>
          <circle cx="21" cy="13" r="1.5" fill={fill}/>
          <path d="M10 20 Q16 26 22 20" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
        </svg>
      );
    case "sparkle":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 2C12.3 7.5 16 10 22 12C16 14 12.3 16.5 12 22C11.7 16.5 8 14 2 12C8 10 11.7 7.5 12 2Z" fill={fill}/>
        </svg>
      );
    case "asterisk":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="3" x2="12" y2="21" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
          <line x1="3" y1="12" x2="21" y2="12" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
          <line x1="5.5" y1="5.5" x2="18.5" y2="18.5" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
          <line x1="18.5" y1="5.5" x2="5.5" y2="18.5" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
        </svg>
      );
    case "arrow-down":
      return (
        <svg width={size} height={size} viewBox="0 0 24 32" fill="none">
          <path d="M12 2C11 10 13 18 12 28" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
          <path d="M7 23 Q12 30 17 23" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
        </svg>
      );
    case "arrow-curl":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M18 4C22 8 22 15 16 18C10 21 4 18 4 12C4 8 7 5 11 5C14 5 16 7 15 10C14 12.5 11 13 9 11" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
          <path d="M6 11L9 11L9 14" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
        </svg>
      );
    case "cloud":
      return (
        <svg width={size} height={size} viewBox="0 0 32 24" fill="none">
          <path d="M8 20Q4 20 4 16Q4 12 8 11.5Q8 8 12 7Q16 6 18 9Q20 7 23 9Q27 11 26 15.5Q25.5 20 21.5 20Z" stroke={fill} strokeWidth={sw} strokeLinecap={lc} strokeLinejoin="round"/>
          <circle cx="12" cy="22" r="1" fill={fill} opacity="0.4"/>
          <circle cx="17" cy="23" r="0.8" fill={fill} opacity="0.3"/>
          <circle cx="22" cy="21.5" r="0.7" fill={fill} opacity="0.3"/>
        </svg>
      );
    case "loop":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 20C20 20 24 14 20 8C16 2 8 4 6 8C4 12 8 15 12 13C16 11 14 6 10 8C7 9.5 8 13.5 11 14" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
        </svg>
      );
    case "wave":
      return (
        <svg width={size} height={size} viewBox="0 0 40 24" fill="none">
          <path d="M2 10C5 6 8 6 11 10C14 14 17 14 20 10C23 6 26 6 29 10C32 14 35 14 38 10" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
          <path d="M2 17C5 13 8 13 11 17C14 21 17 21 20 17C23 13 26 13 29 17C32 21 35 21 38 17" stroke={fill} strokeWidth={sw} strokeLinecap={lc} opacity="0.4"/>
        </svg>
      );
    case "star":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L14.5 9.5H22L16 14L18.5 21.5L12 17L5.5 21.5L8 14L2 9.5H9.5Z" stroke={fill} strokeWidth={sw} strokeLinejoin="round" strokeLinecap={lc}/>
        </svg>
      );
    case "scribble-circle":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path d="M16 4C22 3 28 8 28 16C28 24 22 29 14 28C7 27 3 22 4 15C5 8 11 4 18 5C23 6 27 11 26 17C25 22 20 25 15 23C11 22 9 18 11 14C13 11 17 11 19 14C20 16 19 19 16 19" stroke={fill} strokeWidth={sw} strokeLinecap={lc}/>
        </svg>
      );
    case "tick":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M4 13L9 19L20 6" stroke={fill} strokeWidth="2.2" strokeLinecap={lc} strokeLinejoin="round"/>
        </svg>
      );
    default:
      return null;
  }
}

export default function Doodles() {
  return (
    <div
      aria-hidden="true"
      className="doodles-layer"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1,
        overflow: "hidden",
      }}
    >
      {DOODLES.map((d) => (
        <div
          key={d.id}
          style={{
            position: "absolute",
            top: d.top,
            ...(d.left  ? { left:  d.left  } : {}),
            ...(d.right ? { right: d.right } : {}),
            opacity: d.opacity,
            animation: d.anim,
            transform: d.rotate ? `rotate(${d.rotate}deg)` : undefined,
          }}
        >
          <Shape shape={d.shape} size={d.size} fill={d.color} />
        </div>
      ))}
    </div>
  );
}
