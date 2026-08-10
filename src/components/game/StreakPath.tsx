"use client";

import { useRouter } from "next/navigation";
import { Flame, Lock, MapPin } from "lucide-react";
import type { StreakNode } from "@/lib/streak";

interface StreakPathProps {
  nodes: StreakNode[];
  currentIndex: number;
}

const X_POSITIONS = [50, 20, 80, 20, 80];
const NODE_GAP = 100;
const NODE_SIZE = 64;

export function StreakPath({ nodes, currentIndex }: StreakPathProps) {
  const router = useRouter();
  const totalHeight = nodes.length * NODE_GAP + NODE_SIZE;

  function handleNodeClick(node: StreakNode) {
    if (node.state === "locked") return;
    router.push(`/nivel/${node.id}`);
  }

  return (
    <div className="relative mx-auto w-full max-w-xs" style={{ height: totalHeight }}>
      {/* SVG líneas conectoras */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 300 ${totalHeight}`}
        preserveAspectRatio="none"
      >
        {nodes.slice(0, -1).map((node, i) => {
          const x1 = (X_POSITIONS[i] / 100) * 300;
          const y1 = i * NODE_GAP + NODE_SIZE / 2;
          const x2 = ((X_POSITIONS[i + 1] ?? 50) / 100) * 300;
          const y2 = (i + 1) * NODE_GAP + NODE_SIZE / 2;
          return (
            <line
              key={node.id}
              x1={x1} y1={y1} x2={x2} y2={y2}
              strokeWidth={5}
              strokeDasharray="10 6"
              strokeLinecap="round"
              stroke={node.state === "done" ? "#f5c518" : "#6b7280"}
            />
          );
        })}
      </svg>

      {/* Nodos */}
      {nodes.map((node, index) => {
        const xPercent = X_POSITIONS[index] ?? 50;
        const top = index * NODE_GAP;
        const clickable = node.state !== "locked";

        return (
          <div
            key={node.id}
            className="absolute flex flex-col items-center"
            style={{ left: `${xPercent}%`, top, transform: "translateX(-50%)" }}
          >
            {/* Pin animado */}
            {node.state === "current" && (
              <div className="absolute -top-9 animate-bounce">
                <MapPin className="size-7 fill-gold text-gold drop-shadow-lg" />
              </div>
            )}

            {/* Nodo clickeable */}
            <button
              type="button"
              disabled={!clickable}
              onClick={() => handleNodeClick(node)}
              className={`focus:outline-none ${clickable ? "active:scale-90 transition-transform" : "cursor-not-allowed"}`}
            >
              <NodeCircle node={node} />
            </button>

            {/* Etiqueta resaltada */}
            <span
              className="mt-1 text-center text-[11px] font-black uppercase tracking-wide drop-shadow-lg"
              style={{
                color: node.state === "locked" ? "#9ca3af" : "#ffffff",
                textShadow: node.state !== "locked" ? "0 1px 4px #000, 0 0 8px #f5c51888" : "none",
              }}
            >
              {node.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Nodo individual ─────────────────────────────── */

function NodeCircle({ node }: { node: StreakNode }) {
  if (node.state === "done") {
    return (
      <div className="flex size-16 flex-col items-center justify-center rounded-full border-4 border-gold bg-grass/80 shadow-pop">
        <Flame className="size-5 fill-gold text-gold" />
        <span className="text-[10px] font-black text-white">{node.day}</span>
      </div>
    );
  }

  if (node.state === "current") {
    return (
      <div className="pulse-ring flex size-16 flex-col items-center justify-center rounded-full border-4 border-gold bg-flame-grad shadow-pop">
        <Flame className="size-6 text-flame-foreground" strokeWidth={2.5} />
        <span className="text-[10px] font-black text-flame-foreground">{node.day}</span>
      </div>
    );
  }

  return (
    <div className="flex size-14 flex-col items-center justify-center rounded-full border-4 border-border bg-card/60 opacity-60 shadow-md">
      <Lock className="size-4 text-muted-foreground" />
      <span className="text-[10px] font-black text-muted-foreground">{node.day}</span>
    </div>
  );
}
