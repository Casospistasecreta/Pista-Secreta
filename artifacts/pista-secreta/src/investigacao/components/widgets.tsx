import { Briefcase, CalendarDays, MapPin, MessageCircle } from "lucide-react";
import { useDevice } from "../state/DeviceProvider";
import type { WidgetId } from "../types";
import { useT } from "@/i18n/LanguageProvider";

const GLASS = "inv-press relative flex h-[156px] flex-col overflow-hidden rounded-[26px] border border-white/10 bg-white/[.08] p-3.5 text-left shadow-[0_10px_30px_-12px_rgba(0,0,0,.7)] backdrop-blur-xl";

function CalendarWidget() {
  const { caseData, open } = useDevice();
  const t = useT();
  const calendar = caseData.calendar;
  if (!calendar) return null;
  const day = calendar.featuredDay ?? calendar.todayDay;
  const events = calendar.events.filter((event) => event.day === day).slice(0, 3);
  return (
    <button type="button" className={GLASS} onClick={() => open({ app: "calendar" })} aria-label={t("widget.openCalendar")}>
      <span className="inv-mono text-[10px] uppercase tracking-[.16em]" style={{ color: "#ff7a7a" }}>
        {calendar.featuredLabel ?? calendar.month.label}
      </span>
      <span className="inv-display text-[40px] leading-none">{day}</span>
      <span className="mt-2 flex min-w-0 flex-col gap-1">
        {events.length === 0 && <span className="text-[11px] text-[var(--inv-dim)]">{t("widget.calendarNothing")}</span>}
        {events.map((event) => (
          <span key={event.id} className="flex min-w-0 items-center gap-1.5 text-[11px] leading-tight">
            <span
              className="h-3 w-[3px] shrink-0 rounded-full"
              style={{ background: calendar.calendars.find((entry) => entry.id === event.calendar)?.color ?? "#ff7a7a" }}
            />
            <span className="truncate">{event.time ? `${event.time} ` : ""}{event.title}</span>
          </span>
        ))}
      </span>
      <CalendarDays size={14} className="absolute right-3 top-3 text-[var(--inv-dim-2)]" />
    </button>
  );
}

function LocationWidget() {
  const { caseData, open } = useDevice();
  const t = useT();
  const day = caseData.locations[0];
  const stop = day ? [...day.stops].reverse().find((entry) => !entry.redacted) : undefined;
  if (!day || !stop) return null;
  return (
    <button type="button" className={GLASS} onClick={() => open({ app: "location" })} aria-label={t("widget.openLocation")}>
      <span className="inv-mono text-[10px] uppercase tracking-[.16em]" style={{ color: "#8fb8ff" }}>{t("widget.locationLast")}</span>
      <MapPin size={26} className="mt-3" style={{ color: "#8fb8ff" }} />
      <span className="mt-auto text-[13px] leading-snug">{stop.title}</span>
      <span className="inv-mono pt-1 text-[10px] text-[var(--inv-dim-2)]">{day.label} · {stop.time}</span>
    </button>
  );
}

function UnreadWidget() {
  const { caseData, open } = useDevice();
  const t = useT();
  const unread = caseData.messages.reduce((count, conversation) => count + (conversation.unread ?? 0), 0);
  const last = [...caseData.messages].find((conversation) => conversation.unread);
  return (
    <button type="button" className={GLASS} onClick={() => open({ app: "messages" })} aria-label={t("widget.openMessages")}>
      <span className="inv-mono text-[10px] uppercase tracking-[.16em]" style={{ color: "#7fd1a8" }}>{t("widget.messages")}</span>
      <span className="inv-display mt-2 text-[40px] leading-none">{unread}</span>
      <span className="text-[11px] text-[var(--inv-dim)]">{t("widget.unread")}</span>
      {last && <span className="mt-auto truncate text-[11px]">{last.person.name}: {last.preview}</span>}
      <MessageCircle size={14} className="absolute right-3 top-3 text-[var(--inv-dim-2)]" />
    </button>
  );
}

function CaseWidget() {
  const { caseData, evidence, open } = useDevice();
  const t = useT();
  return (
    <button type="button" className={GLASS} onClick={() => open({ app: "casefile" })} aria-label={t("widget.openCase")}>
      <span className="inv-mono text-[10px] uppercase tracking-[.16em]" style={{ color: "#c7a2ff" }}>{t("widget.case")}</span>
      <span className="inv-display mt-2 text-[40px] leading-none">{evidence.length}</span>
      <span className="text-[11px] text-[var(--inv-dim)]">{t("widget.evidenceCount")}</span>
      <span className="mt-auto truncate text-[11px] text-[var(--inv-dim)]">{caseData.title}</span>
      <Briefcase size={14} className="absolute right-3 top-3 text-[var(--inv-dim-2)]" />
    </button>
  );
}

export function HomeWidget({ id }: { id: WidgetId }) {
  if (id === "calendar") return <CalendarWidget />;
  if (id === "location") return <LocationWidget />;
  if (id === "unread") return <UnreadWidget />;
  return <CaseWidget />;
}
