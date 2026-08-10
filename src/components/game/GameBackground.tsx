"use client";

/**
 * Fondo animado estilo japonés cartoon — sin imagen externa.
 * Mismo estilo que fondoHome.png y background.png del proyecto.
 */
export function GameBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* ── Cielo degradado ── */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, #87CEEB 0%, #b8e4f7 50%, #d4f0a0 100%)" }}
      />

      {/* ── Sol ── */}
      <div
        className="absolute rounded-full"
        style={{ width: 60, height: 60, top: 30, left: "60%", background: "#FFE066", boxShadow: "0 0 30px 10px #FFE06688" }}
      />

      {/* ── Nubes ── */}
      <Cloud top={40} left="10%" size={90} />
      <Cloud top={25} left="55%" size={70} />
      <Cloud top={55} left="75%" size={50} />

      {/* ── Montaña nevada ── */}
      <svg className="absolute bottom-[38%] left-1/2 -translate-x-1/2" width="320" height="200" viewBox="0 0 320 200">
        {/* cuerpo montaña */}
        <polygon points="160,0 320,200 0,200" fill="#6b9e6b" />
        {/* lado oscuro */}
        <polygon points="160,0 240,200 160,200" fill="#5a8a5a" />
        {/* nieve */}
        <polygon points="160,0 195,60 125,60" fill="white" />
        <polygon points="160,0 185,45 135,45" fill="#f0f8ff" />
      </svg>

      {/* ── Pasto inferior ── */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: "42%", background: "linear-gradient(to bottom, #5cb85c 0%, #4a9e4a 100%)", borderRadius: "60% 60% 0 0 / 20% 20% 0 0" }}
      />

      {/* ── Camino de tierra ── */}
      <svg className="absolute bottom-0 left-1/2 -translate-x-1/2" width="200" height="160" viewBox="0 0 200 160">
        <path d="M80,160 Q90,80 100,40 Q110,80 120,160 Z" fill="#c8a46e" />
        <path d="M85,160 Q93,80 100,40 Q107,80 115,160 Z" fill="#d4b07a" />
      </svg>

      {/* ── Río ── */}
      <svg className="absolute bottom-0 right-4" width="40" height="120" viewBox="0 0 40 120">
        <path d="M30,0 Q20,40 25,80 Q28,100 20,120" stroke="#5bc0de" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M30,0 Q20,40 25,80 Q28,100 20,120" stroke="#7dd4ec" strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>

      {/* ── Torii (derecha) ── */}
      <svg className="absolute bottom-[35%] right-4" width="70" height="90" viewBox="0 0 70 90">
        {/* pilares */}
        <rect x="8"  y="30" width="8" height="60" fill="#c0392b" rx="2" />
        <rect x="54" y="30" width="8" height="60" fill="#c0392b" rx="2" />
        {/* travesaño superior curvo */}
        <path d="M0,20 Q35,5 70,20" stroke="#c0392b" strokeWidth="10" fill="none" strokeLinecap="round" />
        {/* travesaño inferior */}
        <rect x="5" y="32" width="60" height="7" fill="#922b21" rx="2" />
      </svg>

      {/* ── Árbol cerezo izquierda ── */}
      <CherryTree bottom="32%" left="2%" />
      {/* ── Árbol cerezo derecha ── */}
      <CherryTree bottom="32%" left="75%" />

      {/* ── Pétalos flotando ── */}
      <Petal top="20%" left="30%" delay="0s" />
      <Petal top="35%" left="15%" delay="0.8s" />
      <Petal top="25%" left="65%" delay="0.4s" />
      <Petal top="40%" left="50%" delay="1.2s" />

      {/* ── Monedas flotando ── */}
      <Coin top="18%" left="40%" delay="0s" />
      <Coin top="28%" left="70%" delay="0.6s" />
    </div>
  );
}

/* ─── Sub-componentes ──────────────────────────────── */

function Cloud({ top, left, size }: { top: number; left: string; size: number }) {
  return (
    <div className="absolute" style={{ top, left }}>
      <div style={{ width: size, height: size * 0.5, background: "white", borderRadius: 999, opacity: 0.9, boxShadow: `${size * 0.3}px 0 0 ${size * 0.2}px white, -${size * 0.2}px 0 0 ${size * 0.15}px white` }} />
    </div>
  );
}

function CherryTree({ bottom, left }: { bottom: string; left: string }) {
  return (
    <div className="absolute" style={{ bottom, left }}>
      {/* tronco */}
      <div className="mx-auto" style={{ width: 10, height: 50, background: "#7a5230", borderRadius: 4 }} />
      {/* copa */}
      <div
        className="absolute -top-12 -left-8"
        style={{ width: 60, height: 60, background: "radial-gradient(circle, #f9a8d4 0%, #f472b6 60%, #ec4899 100%)", borderRadius: "50% 50% 40% 40%", boxShadow: "0 4px 12px #f9a8d466" }}
      />
      <div
        className="absolute -top-8 -left-4"
        style={{ width: 44, height: 44, background: "radial-gradient(circle, #fce7f3 0%, #f9a8d4 100%)", borderRadius: "50%", opacity: 0.7 }}
      />
    </div>
  );
}

function Petal({ top, left, delay }: { top: string; left: string; delay: string }) {
  return (
    <div
      className="absolute animate-bounce"
      style={{ top, left, animationDelay: delay, animationDuration: "3s" }}
    >
      <div style={{ width: 8, height: 8, background: "#f9a8d4", borderRadius: "50% 0 50% 0", transform: "rotate(45deg)", opacity: 0.8 }} />
    </div>
  );
}

function Coin({ top, left, delay }: { top: string; left: string; delay: string }) {
  return (
    <div
      className="absolute animate-bounce"
      style={{ top, left, animationDelay: delay, animationDuration: "2s" }}
    >
      <div style={{ width: 18, height: 18, background: "radial-gradient(circle at 35% 35%, #FFE066, #f5a623)", borderRadius: "50%", border: "2px solid #c8860a", boxShadow: "0 2px 6px #f5a62366" }} />
    </div>
  );
}
