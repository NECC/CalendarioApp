"use client";
// Grelha do mês: cada dia mostra o número e uma etiqueta por cada evento.
import { memo, useMemo } from "react";
import { StarIcon } from "@/app/components/icons";
import { eventRowStyle, getCategoryColor } from "@/lib/category-colors";
import { dayKey, isSameDay } from "@/lib/date-utils";
import type { CalendarEvent } from "@/types/calendar";

interface MonthGridProps {
  date: Date;
  events: CalendarEvent[];
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  /** IDs dos eventos com estrela (o seu dia mostra uma pequena estrela). */
  starredIds: Set<string>;
  /** Dias maiores, para o ecrã do computador. */
  large?: boolean;
}

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const MAX_LABELS = 2;
const MAX_LABELS_LARGE = 3;

export const MonthGrid = memo(function MonthGrid({
  date,
  events,
  selectedDate,
  onSelectDate,
  starredIds,
  large = false,
}: MonthGridProps) {
  const year = date.getFullYear();
  const month = date.getMonth();

  // Só as semanas de que o mês precisa (4, 5 ou 6), a dividir a altura toda.
  const { cells, weeks } = useMemo(() => {
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const weeks = Math.ceil((firstWeekday + daysInMonth) / 7);
    const cells = Array.from({ length: weeks * 7 }, (_, i) => {
      const d = new Date(year, month, 1 - firstWeekday + i);
      return { date: d, inMonth: d.getMonth() === month };
    });
    return { cells, weeks };
  }, [year, month]);

  const eventsByDay = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const event of events) {
      const key = dayKey(new Date(event.startTimestampnz));
      const list = map.get(key) ?? [];
      list.push(event);
      map.set(key, list);
    }
    return map;
  }, [events]);

  const starredDays = useMemo(() => {
    const set = new Set<string>();
    for (const event of events) {
      if (starredIds.has(event.id)) set.add(dayKey(new Date(event.startTimestampnz)));
    }
    return set;
  }, [events, starredIds]);

  const today = new Date();

  return (
    <div className={`w-full flex-1 min-h-0 flex flex-col rounded-3xl ${large ? "p-6" : "p-4"}`}>
      <div className="grid grid-cols-7 mb-2 shrink-0">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-[11px] font-bold uppercase tracking-wider"
          >
            {day}
          </div>
        ))}
      </div>

      <div
        className={`flex-1 min-h-0 grid grid-cols-7 ${large ? "gap-x-2 gap-y-1" : "gap-x-1"}`}
        style={{ gridTemplateRows: `repeat(${weeks}, minmax(0, 1fr))` }}
      >
        {cells.map(({ date: cellDate, inMonth }) => {
          const day = cellDate.getDate();

          // Dias de outros meses: uma célula vazia, que mantém os dias da semana alinhados.
          if (!inMonth) {
            return <div key={`out-${cellDate.getTime()}`} aria-hidden="true" />;
          }

          const isToday = isSameDay(cellDate, today);
          const isSelected = isSameDay(cellDate, selectedDate);
          const dayEvents = eventsByDay.get(dayKey(cellDate)) ?? [];
          const maxLabels = large ? MAX_LABELS_LARGE : MAX_LABELS;
          const labels =
            dayEvents.length > maxLabels ? dayEvents.slice(0, maxLabels - 1) : dayEvents;
          const dayStyle = isSelected
            ? "bg-foreground/15 text-foreground shadow-sm"
            : isToday
              ? "bg-accent/15 text-accent border border-accent/30"
              : "text-foreground";

          return (
            <div key={`day-${day}`} className="relative min-h-0">
              <button
                onClick={() => onSelectDate(cellDate)}
                aria-pressed={isSelected}
                aria-current={isToday ? "date" : undefined}
                aria-label={cellDate.toLocaleDateString("pt-PT", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
                className={`w-full h-full flex flex-col items-center overflow-hidden rounded-xl transition-all active:scale-95 ${
                  large ? "gap-1 pt-1 px-1" : "gap-0.5 pt-0.5 px-0.5"
                }`}
              >
                <span
                  className={`shrink-0 flex items-center justify-center rounded-full font-semibold ${
                    large ? "w-8 h-8 text-base" : "w-6 h-6 text-sm"
                  } ${dayStyle}`}
                >
                  {day}
                </span>
                {labels.map((event) => (
                  <span
                    key={event.id}
                    className={`w-full shrink-0 truncate rounded px-1 font-semibold ${
                      large ? "text-xs leading-4" : "text-[10px] leading-3"
                    }`}
                    style={eventRowStyle(getCategoryColor(event.category))}
                  >
                    {event.subject ?? event.title}
                  </span>
                ))}
                {labels.length < dayEvents.length && (
                  <span
                    className={`shrink-0 font-semibold text-foreground/60 ${
                      large ? "text-xs leading-4" : "text-[10px] leading-3"
                    }`}
                  >
                    +{dayEvents.length - labels.length}
                  </span>
                )}
              </button>

              {starredDays.has(dayKey(cellDate)) && (
                <StarIcon
                  className="absolute -top-0.5 -right-0.5 w-3 h-3 text-amber-400 pointer-events-none"
                  filled
                  outlined={false}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});
