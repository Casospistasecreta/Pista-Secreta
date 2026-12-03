import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, ChevronUp, Delete, Fingerprint, Flashlight } from "lucide-react";
import { useDevice } from "../state/DeviceProvider";
import { useDeviceClock } from "./StatusBar";
import { useT } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];

export function LockScreen() {
  const { caseData } = useDevice();
  return caseData.device.passcode ? <PasscodeLock /> : <SwipeLock />;
}

function LockBackground() {
  const { caseData } = useDevice();
  return (
    <>
      {caseData.device.wallpaperSrc && <>
        <img src={caseData.device.wallpaperSrc} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/80" />
      </>}
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(90% 55% at 50% 0%, rgba(123,63,228,0.28), transparent 65%), radial-gradient(70% 40% at 50% 100%, rgba(255,250,205,0.06), transparent 70%)" }} />
    </>
  );
}

function PasscodeLock() {
  const { caseData, unlockDevice } = useDevice();
  const time = useDeviceClock();
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const t = useT();

  useEffect(() => {
    if (code.length < 4) return;
    if (!unlockDevice(code)) {
      setError(true);
      window.setTimeout(() => { setError(false); setCode(""); }, 460);
    }
  }, [code, unlockDevice]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") press("del");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [error]); // eslint-disable-line react-hooks/exhaustive-deps

  function press(key: string) {
    if (error) return;
    if (key === "del") { setCode((previous) => previous.slice(0, -1)); return; }
    if (key) setCode((previous) => previous.length >= 4 ? previous : previous + key);
  }

  return (
    <div className="inv-anim-fade relative flex h-full flex-col">
      <LockBackground />
      <div className="absolute right-4 top-10 z-20">
        <LanguageSwitcher />
      </div>
      <div className="relative flex flex-1 flex-col items-center justify-center px-8 pb-2 pt-6">
        <p className="inv-mono text-[10px] uppercase tracking-[0.3em] text-[var(--inv-dim)]">{caseData.device.dateLabel}</p>
        <p className="inv-display mt-1 text-[68px] leading-none tracking-tight">{time}</p>
        <p className="mt-6 text-[13px] uppercase tracking-[0.22em] text-[var(--inv-chiffon)]/80">{caseData.victim.name}</p>
        <p className="inv-mono mt-1 text-[10px] uppercase tracking-[0.18em] text-[var(--inv-dim-2)]">{t("investigation.deviceLocked")}</p>
      </div>
      <div className="relative px-8 pb-8">
        <div className={`mb-6 flex justify-center gap-4 ${error ? "inv-anim-shake" : ""}`}>
          {[0, 1, 2, 3].map((i) => <span key={i} className="h-3 w-3 rounded-full border transition-all duration-200" style={{ borderColor: error ? "var(--inv-danger)" : "var(--inv-line-strong)", background: code.length > i ? error ? "var(--inv-danger)" : "var(--inv-chiffon)" : "transparent" }} />)}
        </div>
        <div className="mx-auto grid max-w-[260px] grid-cols-3 gap-x-5 gap-y-3">
          {KEYS.map((key, index) => key === "" ? <span key={`empty-${index}`} /> : key === "del" ? (
            <button key="del" type="button" onClick={() => press("del")} className="inv-press flex h-[62px] items-center justify-center text-[var(--inv-dim)]" aria-label={t("investigation.erase")}><Delete size={20} /></button>
          ) : (
            <button key={key} type="button" onClick={() => press(key)} className="inv-press flex h-[62px] w-[62px] items-center justify-center justify-self-center rounded-full border border-[var(--inv-line)] bg-white/[0.04] text-xl font-light backdrop-blur-sm hover:bg-white/[0.08]">{key}</button>
          ))}
        </div>
        <div className="mt-7 flex flex-col items-center gap-2 text-[var(--inv-dim-2)]">
          <Fingerprint size={18} className="opacity-50" />
          <p className="inv-mono text-[10px] uppercase tracking-[0.18em]">{t("investigation.recoveredPasscode", { passcode: caseData.device.passcode ?? "" })}</p>
        </div>
      </div>
    </div>
  );
}

function SwipeLock() {
  const { caseData, unlockDevice } = useDevice();
  const time = useDeviceClock();
  const t = useT();
  const startY = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const notifications = caseData.messages.filter((conversation) => conversation.unread && !conversation.archived).slice(0, 3);

  const openDevice = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    setOffset(-760);
    window.setTimeout(() => unlockDevice(""), 260);
  }, [leaving, unlockDevice]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof HTMLElement && event.target.closest("button, a, input, select, textarea, [role='button']")) return;
      if (event.key === "Enter" || event.key === " " || event.key === "ArrowUp") {
        event.preventDefault();
        openDevice();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openDevice]);

  return (
    <div className="inv-anim-fade relative flex h-full flex-col select-none overflow-hidden">
      <LockBackground />
      <div className="absolute right-4 top-10 z-20"><LanguageSwitcher /></div>
      <div
        className="relative flex flex-1 touch-none flex-col items-center px-7 pt-16"
        style={{
          transform: `translateY(${offset}px)`,
          opacity: leaving ? 0 : 1 - Math.min(0.5, Math.abs(offset) / 600),
          transition: startY.current === null ? "transform .26s ease-out, opacity .26s ease-out" : "none",
        }}
        onPointerDown={(event) => {
          if (leaving) return;
          startY.current = event.clientY;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (startY.current !== null && !leaving) setOffset(Math.min(0, event.clientY - startY.current));
        }}
        onPointerUp={(event) => {
          if (startY.current === null) return;
          const delta = event.clientY - startY.current;
          startY.current = null;
          if (delta < -84) openDevice();
          else setOffset(0);
        }}
        onPointerCancel={() => { startY.current = null; setOffset(0); }}
      >
        <p className="inv-mono text-[10px] uppercase tracking-[0.3em] text-[var(--inv-dim)]">{caseData.device.dateLabel}</p>
        <p className="inv-display mt-2 text-[72px] leading-none tracking-tight">{time}</p>
        <p className="mt-7 text-[13px] uppercase tracking-[0.22em] text-[var(--inv-chiffon)]/80">{caseData.victim.name}</p>
        <div className="mt-8 flex w-full max-w-[320px] flex-col gap-2">
          {notifications.map((conversation) => (
            <div key={conversation.id} className="rounded-[22px] border border-white/20 bg-white/[.14] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_12px_30px_-14px_rgba(0,0,0,.7)] backdrop-blur-2xl">
              <div className="flex items-center justify-between text-[11px] text-white/70">
                <span className="uppercase tracking-[.14em]">{t("app.messages")}</span>
                <span>{conversation.time}</span>
              </div>
              <p className="truncate pt-0.5 text-[14px] font-medium text-white">{conversation.person.name}</p>
              <p className="truncate text-[13px] text-white/80">{conversation.preview}</p>
            </div>
          ))}
        </div>
        <div className="mt-auto flex w-full items-center justify-between px-3 pb-4 pt-6 text-white/80">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[.14] backdrop-blur-xl" aria-hidden="true"><Flashlight size={19} /></span>
          <span className="flex flex-col items-center gap-1">
            <ChevronUp size={18} className="animate-bounce" aria-hidden="true" />
            <button
              type="button"
              onClick={openDevice}
              className="inv-press rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-[11px] uppercase tracking-[.18em] text-white/90 backdrop-blur-lg"
            >
              {t("investigation.swipeToOpen")}
            </button>
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[.14] backdrop-blur-xl" aria-hidden="true"><Camera size={19} /></span>
        </div>
      </div>
      <div className="relative mx-auto mb-2 h-[5px] w-[134px] rounded-full bg-white/70" aria-hidden="true" />
    </div>
  );
}