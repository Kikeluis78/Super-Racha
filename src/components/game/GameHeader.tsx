import { Flame, Coins, Star } from "lucide-react";

export interface GameHeaderProps {
  /** Reservado para el futuro: id del usuario autenticado */
  userId?: string;
  userName?: string;
  /** Slot para la imagen 3D del avatar (por ahora placeholder dibujado) */
  avatarUrl?: string;
  streak?: number;
  coins?: number;
  points?: number;
}

export function GameHeader({
  userId = "guest-0001",
  userName = "Jugador",
  avatarUrl,
  streak = 0,
  coins = 0,
  points = 0,
}: GameHeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full border-b-4 border-border bg-card/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-md items-center gap-3 px-3 py-2">
        {/* Avatar redondeado: listo para recibir imagen 3D */}
        <div className="relative size-12 shrink-0 overflow-hidden rounded-full border-4 border-gold bg-secondary shadow-pop">
          {avatarUrl ? (
            <img src={avatarUrl} alt={`Avatar de ${userName}`} className="size-full object-cover" />
          ) : (
            <div className="flex size-full items-center justify-center bg-sky/40 text-lg font-bold">
              {userName.charAt(0)}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold leading-tight">{userName}</p>
          <p className="truncate text-[10px] uppercase tracking-widest text-muted-foreground">
            ID {userId}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <Stat icon={<Flame className="size-4 text-flame" />} value={streak} label="racha" />
          <Stat icon={<Coins className="size-4 text-gold" />} value={coins} label="monedas" />
          <Stat icon={<Star className="size-4 text-accent" />} value={points} label="puntos" />
        </div>
      </div>
    </header>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div
      aria-label={`${value} ${label}`}
      className="flex items-center gap-1 rounded-full border-2 border-border bg-secondary px-2 py-1"
    >
      {icon}
      <span className="text-xs font-bold tabular-nums">{value}</span>
    </div>
  );
}
