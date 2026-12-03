import { Phone, PhoneIncoming, PhoneMissed, PhoneOutgoing, Voicemail as VoicemailIcon } from "lucide-react";
import { useState } from "react";
import { useDevice } from "../state/DeviceProvider";
import { AppShell } from "../components/AppShell";
import { Avatar } from "../components/Media";
import { EvidenceToggle } from "../components/EvidenceToggle";
import type { CallEntry, Voicemail } from "../types";
import { useLanguage, useT } from "@/i18n/LanguageProvider";
import type { ResolvedLocalized } from "@/i18n/types";
import { formatDuration } from "../components/formatDuration";

const ACCENT = "#9be7a6";

/** Procura o avatar da pessoa (por id) entre as conversas do caso. */
function usePerson(personId?: string, name = "") {
  const { caseData } = useDevice();
  const person = personId ? caseData.messages.find((c) => c.person.id === personId)?.person : undefined;
  return { seed: person?.avatarSeed ?? name, src: person?.avatarSrc };
}

function CallRow({ call }: { call: ResolvedLocalized<CallEntry> }) {
  const { seed, src } = usePerson(call.personId, call.name);
  const t = useT();
  const { lang } = useLanguage();
  const Icon = call.kind === "missed" ? PhoneMissed : call.kind === "outgoing" ? PhoneOutgoing : PhoneIncoming;
  const color = call.kind === "missed" ? "var(--inv-danger)" : ACCENT;
  const label = t(`calls.${call.kind}` as "calls.missed" | "calls.outgoing" | "calls.received");
  const ringing = call.kind === "missed" || (call.kind === "outgoing" && Boolean(call.note));
  const title = `${call.name}${call.count && call.count > 1 ? ` (${call.count})` : ""}`;
  return (
    <li className="border-b border-[var(--inv-line)] py-3">
      <div className="flex items-center gap-3">
        <Avatar name={call.name} seed={seed} src={src} size={42} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px]" style={{ color: call.kind === "missed" ? "var(--inv-danger)" : undefined }}>{title}</p>
          <p className="inv-mono flex items-center gap-1.5 text-[10px] uppercase tracking-[.1em] text-[var(--inv-dim)]"><Icon size={11} style={{ color }} />{label}{call.duration ? ` · ${ringing ? t("calls.rangFor", { duration: formatDuration(call.duration, lang) }) : formatDuration(call.duration, lang)}` : ""}</p>
        </div>
        <span className="inv-mono shrink-0 text-right text-[10px] text-[var(--inv-dim-2)]">{call.at}</span>
      </div>
      <div className="pl-[54px] pt-2">
        <EvidenceToggle compact accent={ACCENT} item={{ id: `calls:${call.id}`, appId: "calls", title: `${label} · ${call.name}${call.duration ? ` · ${call.duration}` : ""}`, subtitle: `${t("app.calls")} · ${call.at}`, target: { app: "calls", view: "recents" } }} />
      </div>
    </li>
  );
}

function VoicemailRow({ voicemail }: { voicemail: Voicemail }) {
  const { seed, src } = usePerson(voicemail.personId, voicemail.name);
  const t = useT();
  return (
    <li className="border-b border-[var(--inv-line)] py-4">
      <div className="flex items-center gap-3">
        <Avatar name={voicemail.name} seed={seed} src={src} size={42} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px]">{voicemail.name}</p>
          <p className="inv-mono text-[10px] uppercase tracking-[.1em] text-[var(--inv-dim)]">{t("calls.voicemail")} · {voicemail.duration}</p>
        </div>
        <span className="inv-mono shrink-0 text-right text-[10px] text-[var(--inv-dim-2)]">{voicemail.at}</span>
      </div>
      <div className="mt-3 rounded-2xl border border-[var(--inv-line)] bg-[var(--inv-surface)] px-3.5 py-3">
        <p className="inv-mono pb-1.5 text-[9px] uppercase tracking-[.2em] text-[var(--inv-dim-2)]">{t("calls.transcript")}</p>
        <p className="whitespace-pre-line text-[14px] leading-snug">{voicemail.transcript}</p>
      </div>
      <div className="pt-2.5">
        <EvidenceToggle compact accent={ACCENT} item={{ id: `calls:${voicemail.id}`, appId: "calls", title: `${t("calls.voicemail")} · ${voicemail.name}`, subtitle: `${t("app.calls")} · ${voicemail.at}`, target: { app: "calls", view: "voicemail" } }} />
      </div>
    </li>
  );
}

export function CallsApp() {
  const { caseData, current, open } = useDevice();
  const t = useT();
  const { lang } = useLanguage();
  const calls = caseData.calls;
  const [tab, setTab] = useState<"recents" | "voicemail">(current?.view === "voicemail" ? "voicemail" : "recents");
  if (Array.isArray(calls)) {
    const selectedCall = current?.view === "call" ? calls.find((call) => call.id === current.id) : undefined;
    if (selectedCall) {
      const kindLabel = t(`calls.${selectedCall.kind}` as "calls.missed" | "calls.outgoing" | "calls.received");
      const ringing = selectedCall.kind === "missed" || (selectedCall.kind === "outgoing" && Boolean(selectedCall.note));
      const rows: [string, string][] = [
        [t("calls.dateTime"), selectedCall.at],
        [t("calls.kind"), `${kindLabel}${selectedCall.count && selectedCall.count > 1 ? ` (${selectedCall.count}x)` : ""}`],
        [t(ringing ? "calls.ringTime" : "calls.duration"), selectedCall.duration ? formatDuration(selectedCall.duration, lang) : t("calls.notCompleted")],
        ...(selectedCall.note ? [[t("calls.note"), selectedCall.note] as [string, string]] : []),
      ];
      return (
        <AppShell accent={ACCENT} title={t("calls.details")} subtitle={selectedCall.at}>
          <div className="flex flex-col items-center gap-3 pt-4">
            <Avatar name={selectedCall.name} seed={selectedCall.name} src={selectedCall.avatarSrc} size={84} ring />
            <p className="inv-display text-[22px]">{selectedCall.name}</p>
          </div>
          <div className="mt-6 rounded-2xl border bg-[var(--inv-surface)]">
            {rows.map(([label, value], index) => (
              <div key={label} className={`flex justify-between gap-4 px-4 py-3.5 text-[13px] ${index ? "border-t" : ""}`}>
                <span className="inv-mono text-[10px] uppercase tracking-[.16em] text-[var(--inv-dim-2)]">{label}</span>
                <span className="text-right">{value}</span>
              </div>
            ))}
          </div>
          <div className="pt-5">
            <EvidenceToggle
              accent={ACCENT}
              item={{
                id: `calls:${selectedCall.id}`,
                appId: "calls",
                title: `${kindLabel} · ${selectedCall.name}`,
                subtitle: `${t("app.calls")} · ${selectedCall.at}`,
                target: { app: "calls", view: "call", id: selectedCall.id },
              }}
            />
          </div>
        </AppShell>
      );
    }
    return (
      <AppShell
        accent={ACCENT}
        title={<span className="inv-display text-[22px]">{t("calls.recent")}</span>}
        subtitle={t("calls.recentCount", { count: calls.length })}
        padded={false}
      >
        <div className="px-2 pb-6">
          {calls.map((call) => {
            const missed = call.kind === "missed";
            const ringing = missed || (call.kind === "outgoing" && Boolean(call.note));
            const kindLabel = t(`calls.${call.kind}` as "calls.missed" | "calls.outgoing" | "calls.received");
            return (
              <button
                key={call.id}
                type="button"
                onClick={() => open({ app: "calls", view: "call", id: call.id })}
                aria-label={`${t("calls.details")}: ${call.name}`}
                className="inv-press flex w-full items-center gap-3 border-b border-[var(--inv-line)] px-2 py-3 text-left"
              >
                <Avatar name={call.name} seed={call.name} src={call.avatarSrc} size={42} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px]" style={{ color: missed ? "var(--inv-danger)" : undefined }}>
                    {call.name}{call.count && call.count > 1 ? ` (${call.count})` : ""}
                  </span>
                  <span className="flex items-center gap-1.5 text-[12px] text-[var(--inv-dim)]">
                    {call.kind === "missed" ? <PhoneMissed size={12} /> : call.kind === "outgoing" ? <PhoneOutgoing size={12} /> : <PhoneIncoming size={12} />}
                    {kindLabel}{call.duration ? ` · ${ringing ? t("calls.rangFor", { duration: formatDuration(call.duration, lang) }) : formatDuration(call.duration, lang)}` : ""}
                  </span>
                </span>
                <span className="inv-mono text-[10px] text-[var(--inv-dim-2)]">{call.at}</span>
                <Phone size={17} style={{ color: ACCENT }} />
              </button>
            );
          })}
        </div>
      </AppShell>
    );
  }
  if (!calls) return <AppShell accent={ACCENT} title={t("app.calls")}><p className="text-[14px] text-[var(--inv-dim)]">{t("calls.empty")}</p></AppShell>;
  const tabs = [
    { id: "recents" as const, label: t("calls.recent"), Icon: Phone },
    { id: "voicemail" as const, label: t("calls.voicemail"), Icon: VoicemailIcon },
  ];
  return (
    <AppShell
      accent={ACCENT}
      title={<span className="inv-display text-[20px]">{t("app.calls")}</span>}
      subtitle={tab === "recents" ? t("calls.recentCount", { count: calls.recents.length }) : t("calls.voicemailCount", { count: calls.voicemails.length })}
      headerBackground="linear-gradient(180deg,rgba(60,140,80,.2),transparent)"
      below={
        <div className="mt-3 flex gap-2 px-1">
          {tabs.map(({ id, label, Icon }) => (
            <button key={id} type="button" onClick={() => setTab(id)} aria-pressed={tab === id} className="inv-press inv-mono flex flex-1 items-center justify-center gap-2 rounded-full border px-3 py-2 text-[10px] uppercase tracking-[.14em]" style={{ borderColor: tab === id ? ACCENT : "var(--inv-line-strong)", color: tab === id ? ACCENT : "var(--inv-dim)", background: tab === id ? `${ACCENT}14` : "transparent" }}>
              <Icon size={13} />{label}
            </button>
          ))}
        </div>
      }
    >
      {tab === "recents"
        ? <ul>{calls.recents.map((call) => <CallRow key={call.id} call={call} />)}</ul>
        : calls.voicemails.length === 0
          ? <p className="pt-8 text-center text-[14px] text-[var(--inv-dim)]">{t("calls.noVoicemail")}</p>
          : <ul>{calls.voicemails.map((voicemail) => <VoicemailRow key={voicemail.id} voicemail={voicemail} />)}</ul>}
    </AppShell>
  );
}
