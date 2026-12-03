// Barra de topo: mês e ano, e botões dos avisos e dos filtros.
import { BellIcon } from "@/app/components/icons";

interface TopBarProps {
  monthName: string;
  year: number;
  onOpenFilters: () => void;
  /** Número de filtros ativos, mostrado no botão. */
  activeFilterCount: number;
  /** Sem esta função (no computador), não mostra o botão dos avisos. */
  onOpenNotifications?: () => void;
  /** Testes com estrela que ainda vão acontecer, mostrado no botão. */
  upcomingStarredCount: number;
  /** Mostra o botão para voltar a hoje (quando o mês aberto não é o atual). */
  showToday: boolean;
  onGoToday: () => void;
  /** Botões para o mês anterior e o seguinte. Só no computador, onde não se desliza. */
  onPrevMonth?: () => void;
  onNextMonth?: () => void;
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

const ROUND_BUTTON =
  "relative w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground shadow-xs transition-transform active:scale-95";
const COUNT_BADGE =
  "absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-[10px] font-bold text-white flex items-center justify-center";

export function TopBar({
  monthName,
  year,
  onOpenFilters,
  activeFilterCount,
  onOpenNotifications,
  upcomingStarredCount,
  showToday,
  onGoToday,
  onPrevMonth,
  onNextMonth,
}: TopBarProps) {
  return (
    <div className="flex items-center justify-between w-full px-1 shrink-0">
      <div className="flex items-center">
        {/* Fora do mês atual, o botão aparece à esquerda e empurra o mês para o lado. */}
        <div
          inert={!showToday}
          className={`shrink-0 h-12 -my-1 flex items-center overflow-hidden transition-[width,margin,opacity] duration-300 ease-out motion-reduce:transition-none ${
            showToday ? "w-10 mr-2 opacity-100" : "w-0 mr-0 opacity-0"
          }`}
        >
          <button onClick={onGoToday} className={ROUND_BUTTON} title="Hoje" aria-label="Voltar a hoje">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
              <circle cx="12" cy="16" r="1.5" fill="currentColor" />
            </svg>
          </button>
        </div>

        {onPrevMonth && (
          <button onClick={onPrevMonth} className={`${ROUND_BUTTON} mr-2`} title="Mês anterior" aria-label="Mês anterior">
            <Chevron direction="left" />
          </button>
        )}

        {/* No computador a largura é fixa (cabe "SETEMBRO 2026"), para as setas não saltarem ao mudar de mês. */}
        <div
          className={`flex items-center h-10 border border-border rounded-full px-4 shadow-xs ${
            onPrevMonth ? "w-40 justify-center" : ""
          }`}
        >
          <h1 className="text-foreground font-bold text-sm tracking-tight uppercase tabular-nums whitespace-nowrap">
            {monthName} {year}
          </h1>
        </div>

        {onNextMonth && (
          <button onClick={onNextMonth} className={`${ROUND_BUTTON} ml-2`} title="Mês seguinte" aria-label="Mês seguinte">
            <Chevron direction="right" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        {onOpenNotifications && (
          <button
            onClick={onOpenNotifications}
            className={ROUND_BUTTON}
            title="Avisos"
            aria-label={
              upcomingStarredCount > 0 ? `Avisos (${upcomingStarredCount} testes com estrela)` : "Avisos"
            }
          >
            <BellIcon className="w-4 h-4" />
            {upcomingStarredCount > 0 && <span className={COUNT_BADGE}>{upcomingStarredCount}</span>}
          </button>
        )}

        <button
          onClick={onOpenFilters}
          className={ROUND_BUTTON}
          title="Filtros"
          aria-label={activeFilterCount > 0 ? `Filtros (${activeFilterCount} ativos)` : "Filtros"}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          {activeFilterCount > 0 && <span className={COUNT_BADGE}>{activeFilterCount}</span>}
        </button>
      </div>
    </div>
  );
}
