import { ChevronRight, Repeat } from "lucide-react";
import { useState } from "react";
import { useDevice } from "../state/DeviceProvider";
import { AppShell } from "../components/AppShell";
import { EvidenceToggle } from "../components/EvidenceToggle";
import type { CalendarData, CalendarEvent } from "../types";
import { useT } from "@/i18n/LanguageProvider";
import type { ResolvedLocalized } from "@/i18n/types";

const ACCENT = "#ff7a7a";
const WEEK_KEYS = [
  "calendar.weekday.sun",
  "calendar.weekday.mon",
  "calendar.weekday.tue",
  "calendar.weekday.wed",
  "calendar.weekday.thu",
  "calendar.weekday.fri",
  "calendar.weekday.sat",
] as const;

type ResolvedCalendarData = ResolvedLocalized<CalendarData>;
type ResolvedCalendarEvent = ResolvedLocalized<CalendarEvent>;

const colorOf = (calendar: ResolvedCalendarData, id: string) => (
  calendar.calendars.find((entry) => entry.id === id)?.color ?? ACCENT
);
const nameOf = (calendar: ResolvedCalendarData, id: string, fallback: string) => (
  calendar.calendars.find((entry) => entry.id === id)?.name ?? fallback
);

function EventRow({ event, calendar }: { event: ResolvedCalendarEvent; calendar: ResolvedCalendarData }) {
  const { open } = useDevice();
  return (
    <button
      type="button"
      onClick={() => open({ app: "calendar", view: "event", id: event.id })}
      className="inv-press flex w-full items-stretch gap-3 border-b border-[var(--inv-line)] py-3 text-left"
    >
      <span className="w-1 shrink-0 rounded-full" style={{ background: colorOf(calendar, event.calendar) }} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px]">{event.title}</span>
        <span className="inv-mono block truncate text-[10px] text-[var(--inv-dim-2)]">
          {event.time ? `${event.dateLabel} · ${event.time}` : event.dateLabel}
          {event.subtitle ? ` · ${event.subtitle}` : ""}
        </span>
      </span>
      <ChevronRight size={15} className="self-center text-[var(--inv-dim-2)]" />
    </button>
  );
}

export function CalendarApp() {
  const { caseData, current } = useDevice();
  const t = useT();
  const calendar = caseData.calendar;
  const [selected, setSelected] = useState(calendar?.todayDay ?? 1);
  if (!calendar) return null;

  if (current?.view === "event") {
    const event = calendar.events.find((entry) => entry.id === current.id);
    if (event) {
      return (
        <AppShell
          accent={ACCENT}
          title={t("calendar.event")}
          subtitle={nameOf(calendar, event.calendar, t("calendar.title"))}
        >
          <div
            className="mt-2 rounded-2xl border bg-[var(--inv-surface)] p-4"
            style={{ borderLeft: `4px solid ${colorOf(calendar, event.calendar)}` }}
          >
            <h2 className="inv-display text-[22px] leading-tight">{event.title}</h2>
            <p className="inv-mono pt-2 text-[11px] uppercase tracking-[.14em] text-[var(--inv-dim)]">
              {event.dateLabel}{event.time ? ` · ${event.time}` : ""}
            </p>
            {event.yearly && (
              <p className="inv-mono flex items-center gap-1.5 pt-2 text-[10px] uppercase tracking-[.14em] text-[var(--inv-dim-2)]">
                <Repeat size={11} /> {t("calendar.yearly")}
              </p>
            )}
            {event.subtitle && <p className="whitespace-pre-line pt-3 text-[14px] leading-relaxed">{event.subtitle}</p>}
          </div>
          <div className="pt-5">
            <EvidenceToggle
              accent={ACCENT}
              item={{
                id: `calendar:${event.id}`,
                appId: "calendar",
                title: event.title,
                subtitle: `${t("calendar.title")} · ${event.dateLabel}${event.time ? ` ${event.time}` : ""}`,
                target: { app: "calendar", view: "event", id: event.id },
              }}
            />
          </div>
        </AppShell>
      );
    }
  }

  const { startWeekday, days, label } = calendar.month;
  const cells: (number | null)[] = [...Array(startWeekday).fill(null), ...Array.from({ length: days }, (_, index) => index + 1)];
  const eventsOnDay = (day: number) => calendar.events.filter((event) => event.day === day);
  const dayEvents = eventsOnDay(selected);
  const yearlyEvents = calendar.events.filter((event) => event.yearly);

  return (
    <AppShell
      accent={ACCENT}
      title={<span className="inv-display text-[20px]">{t("calendar.title")}</span>}
      subtitle={label}
      padded={false}
      headerBackground="linear-gradient(180deg,rgba(255,122,122,.14),transparent)"
    >
      <div className="px-4 pt-4">
        <p className="inv-display text-[26px]" style={{ color: ACCENT }}>{label}</p>
        <div className="mt-3 grid grid-cols-7 text-center">
          {WEEK_KEYS.map((key) => <span key={key} className="inv-mono pb-2 text-[10px] text-[var(--inv-dim-2)]">{t(key)}</span>)}
          {cells.map((day, index) => {
            if (day === null) return <span key={`blank-${index}`} />;
            const events = eventsOnDay(day);
            const active = day === selected;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelected(day)}
                aria-label={t("calendar.dayAria", { day })}
                aria-pressed={active}
                className="inv-press flex flex-col items-center gap-1 py-1"
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[14px]"
                  style={{
                    background: active ? ACCENT : "transparent",
                    color: active ? "#1a0b0b" : day === calendar.todayDay ? ACCENT : "inherit",
                    fontWeight: active || day === calendar.todayDay ? 600 : 400,
                  }}
                >
                  {day}
                </span>
                <span className="flex h-1.5 gap-[2px]">
                  {events.slice(0, 3).map((event) => (
                    <span key={event.id} className="h-1.5 w-1.5 rounded-full" style={{ background: colorOf(calendar, event.calendar) }} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="px-4 pb-8 pt-4">
        <p className="inv-mono pb-1 text-[10px] uppercase tracking-[.2em] text-[var(--inv-dim-2)]">
          {t("calendar.selectedDay", { day: selected, month: label.toLowerCase() })}
        </p>
        {dayEvents.length === 0
          ? <p className="py-4 text-[13px] text-[var(--inv-dim)]">{t("calendar.noEvents")}</p>
          : dayEvents.map((event) => <EventRow key={event.id} event={event} calendar={calendar} />)}
        {yearlyEvents.length > 0 && (
          <>
            <p className="inv-mono pb-1 pt-6 text-[10px] uppercase tracking-[.2em] text-[var(--inv-dim-2)]">{t("calendar.yearly")}</p>
            {yearlyEvents.map((event) => <EventRow key={event.id} event={event} calendar={calendar} />)}
          </>
        )}
      </div>
    </AppShell>
  );
}
