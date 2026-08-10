"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Map, Trophy, User } from "lucide-react";

interface NavItem {
  href: "/" | "/niveles";
  label: string;
  icon: React.ReactNode;
  enabled: boolean;
}

const items: NavItem[] = [
  { href: "/", label: "Home", icon: <Home className="size-6" />, enabled: true },
  { href: "/niveles", label: "Niveles", icon: <Map className="size-6" />, enabled: true },
  { href: "/", label: "Ranking", icon: <Trophy className="size-6" />, enabled: false },
  { href: "/", label: "Perfil", icon: <User className="size-6" />, enabled: false },
];

export function GameFooter() {
  const pathname = usePathname();

  return (
    <nav className="sticky bottom-0 z-30 w-full border-t-4 border-border bg-card/90 backdrop-blur-sm">
      <ul className="mx-auto flex max-w-md items-center justify-around px-3 py-2">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.label}>
              {item.enabled ? (
                <Link
                  href={item.href}
                  className={[
                    "flex size-14 flex-col items-center justify-center gap-0.5 rounded-full border-4 transition-transform active:scale-95",
                    isActive
                      ? "border-gold bg-secondary text-gold"
                      : "border-border bg-secondary/50 text-muted-foreground",
                  ].join(" ")}
                >
                  {item.icon}
                  <span className="text-[9px] font-bold uppercase">{item.label}</span>
                </Link>
              ) : (
                <span
                  aria-disabled
                  className="flex size-14 flex-col items-center justify-center gap-0.5 rounded-full border-4 border-border bg-locked/40 text-muted-foreground opacity-60"
                >
                  {item.icon}
                  <span className="text-[9px] font-bold uppercase">{item.label}</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
