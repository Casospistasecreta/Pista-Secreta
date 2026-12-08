import { Redirect, Switch, Route, Link, useLocation, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import NotFound from "@/pages/not-found";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ClerkProvider, SignIn, SignUp, useClerk } from "@clerk/react";
import { publishableKeyFromHost } from "@clerk/react/internal";
import { shadcn } from "@clerk/themes";
import { enUS, esES, ptBR } from "@clerk/localizations";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import case1Image from "@assets/1.png";
import case2Image from "@assets/2.png";
import case3Image from "@assets/caso-dona-odete.jpg";
import { ProductSlider } from "@/components/ProductSlider";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { GuaranteeFaq } from "@/components/GuaranteeFaq";
import { hasAnalyticsConsent, trackClickBuy, trackEvent, trackViewCase, type CaseName } from "@/lib/analytics";
import { AnalyticsManager } from "@/components/AnalyticsManager";
import { LanguageProvider, useLanguage, useT } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
import { updatePageMetadata } from "@/i18n/metadata";
import { QuizCta, useQuiz } from "@/quiz";
import {
  Search, Users, Heart, Compass,
  Folder, Image as ImageIcon, ClipboardList, MessageSquare, Mic, Video, Music,
} from "lucide-react";

const queryClient = new QueryClient();
const purchaseUrl = "https://kiwify.app/CzueX7E";
// Checkout direto do Caso Dona Odete (Kiwify).
const DONA_ODETE_CHECKOUT_URL = "https://pay.kiwify.com.br/Pyk6u44";
// Caso 004 — Rasputin (Kiwify). Se um dos dois valores ficar vazio/zero, o card volta a mostrar "Em breve".
const RASPUTIN_CHECKOUT_URL: string = "https://pay.kiwify.com.br/77piF2p";
const RASPUTIN_PRICE: number = 7.9; // em reais
const RASPUTIN_AVAILABLE = RASPUTIN_CHECKOUT_URL !== "" && RASPUTIN_PRICE > 0;
const RASPUTIN_PRICE_LABEL = `R$ ${RASPUTIN_PRICE.toFixed(2).replace(".", ",")}`;
const RASPUTIN_CARD_IMAGE = `${import.meta.env.BASE_URL}investigacao/caso-rasputin/card.webp`;
// Caso 005 — Peão Envenenado (Kiwify). Preço provisório igual ao dos casos digitais anteriores: ajuste PEAO_PRICE se for diferente.
const PEAO_CHECKOUT_URL: string = "https://pay.kiwify.com.br/AyH97og";
const PEAO_PRICE: number = 7.9; // em reais
const PEAO_AVAILABLE = PEAO_CHECKOUT_URL !== "" && PEAO_PRICE > 0;
const PEAO_PRICE_LABEL = `R$ ${PEAO_PRICE.toFixed(2).replace(".", ",")}`;
const PEAO_CARD_IMAGE = `${import.meta.env.BASE_URL}investigacao/caso-peao-envenenado/card.webp`;
// Caso 006 — Justin Nobaind. Checkout informado no pacote de implementação.
const JUSTIN_CHECKOUT_URL: string = "https://pay.kiwify.com.br/hOaX7ly";
const JUSTIN_PRICE = 7.9;
const JUSTIN_AVAILABLE = JUSTIN_CHECKOUT_URL !== "" && JUSTIN_PRICE > 0;
const JUSTIN_PRICE_LABEL = `R$ ${JUSTIN_PRICE.toFixed(2).replace(".", ",")}`;
const JUSTIN_CARD_IMAGE = `${import.meta.env.BASE_URL}investigacao/caso-justin-nobaind/card.webp`;
// Caso 007 — Clube das Jinxs.
const JINXS_CHECKOUT_URL: string = "https://pay.kiwify.com.br/ub0dFOL";
const JINXS_PRICE = 7.9;
const JINXS_AVAILABLE = JINXS_CHECKOUT_URL !== "" && JINXS_PRICE > 0;
const JINXS_PRICE_LABEL = `R$ ${JINXS_PRICE.toFixed(2).replace(".", ",")}`;
const JINXS_CARD_IMAGE = `${import.meta.env.BASE_URL}investigacao/caso-jinxs/card.webp`;
// Caso 008 — Seis de Copas.
const SEIS_CHECKOUT_URL: string = "https://pay.kiwify.com.br/yQlrI4P";
const SEIS_PRICE = 7.9;
const SEIS_AVAILABLE = SEIS_CHECKOUT_URL !== "" && SEIS_PRICE > 0;
const SEIS_PRICE_LABEL = `R$ ${SEIS_PRICE.toFixed(2).replace(".", ",")}`;
const SEIS_CARD_IMAGE = `${import.meta.env.BASE_URL}investigacao/caso-seis-de-copas/card.webp`;
const InvestigacaoPage = lazy(() => import("@/investigacao/InvestigacaoPage"));
const PersonalizedPage = lazy(() => import("@/pages/PersonalizedPage"));
const QuizModal = lazy(() => import("@/quiz/QuizModal").then((module) => ({ default: module.QuizModal })));
const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

if (!clerkPubKey) {
  throw new Error("Missing Clerk publishable key.");
}

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: "clerk",
  options: {
    logoPlacement: "inside" as const,
    logoLinkUrl: basePath || "/",
    logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
  },
  variables: {
    colorPrimary: "hsl(45 72% 78%)",
    colorForeground: "hsl(42 30% 94%)",
    colorMutedForeground: "hsl(40 15% 72%)",
    colorDanger: "hsl(0 78% 67%)",
    colorBackground: "hsl(263 45% 15%)",
    colorInput: "hsl(263 38% 19%)",
    colorInputForeground: "hsl(42 30% 94%)",
    colorNeutral: "hsl(42 30% 94%)",
    fontFamily: "'Playfair Display', Georgia, serif",
    borderRadius: "0.75rem",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "bg-[#211a2b] border border-[#d9c994]/20 rounded-2xl w-[440px] max-w-[calc(100vw-2rem)] overflow-hidden",
    card: "!shadow-none !border-0 !bg-transparent !rounded-none",
    footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
    headerTitle: "text-[#fff8e8] font-serif",
    headerSubtitle: "text-[#d4c9b6]",
    socialButtonsBlockButtonText: "text-[#fff8e8]",
    formFieldLabel: "text-[#fff8e8]",
    footerActionLink: "text-[#f0d997] hover:text-[#fff3c2]",
    footerActionText: "text-[#d4c9b6]",
    dividerText: "text-[#d4c9b6]",
    identityPreviewEditButton: "text-[#f0d997]",
    formFieldSuccessText: "text-[#a7e0b3]",
    alertText: "text-[#ffe2df]",
    logoBox: "mx-auto",
    logoImage: "max-h-10",
    socialButtonsBlockButton: "border-[#d9c994]/30 bg-[#17121d] hover:bg-[#2a2234]",
    formButtonPrimary: "bg-[#e6d39e] text-[#211a2b] hover:bg-[#f2e2b4]",
    formFieldInput: "border-[#d9c994]/25 bg-[#17121d] text-[#fff8e8]",
    footerAction: "text-[#d4c9b6]",
    dividerLine: "bg-[#d9c994]/20",
    alert: "border-[#c97070]/40 bg-[#6f2626]/20",
    otpCodeFieldInput: "border-[#d9c994]/30 bg-[#17121d] text-[#fff8e8]",
    formFieldRow: "text-[#fff8e8]",
    main: "text-[#fff8e8]",
  },
};

// Case/product metadata used for analytics events (view_case / click_buy).
const CASES: Record<CaseName, { name: CaseName; productName: string; value: number }> = {
  wendel_jr: { name: "wendel_jr", productName: "O Caso Wendel Jr", value: 27 },
  universitario: { name: "universitario", productName: "O Caso Universitário", value: 27 },
  dona_odete: { name: "dona_odete", productName: "Caso Dona Odete — Investigação Digital", value: 7.9 },
  rasputin: { name: "rasputin", productName: "Caso Rasputin — Investigação Digital", value: RASPUTIN_PRICE },
  peao_envenenado: { name: "peao_envenenado", productName: "Caso Peão Envenenado — Investigação Digital", value: PEAO_PRICE },
  justin_nobaind: { name: "justin_nobaind", productName: "Caso Justin Nobaind — Investigação Digital", value: JUSTIN_PRICE },
  jinxs: { name: "jinxs", productName: "Caso das Jinxs — Investigação Digital", value: JINXS_PRICE },
  seis_de_copas: { name: "seis_de_copas", productName: "Caso Seis de Copas — Investigação Digital", value: SEIS_PRICE },
};

function getApiPath(path: string) {
  return `${import.meta.env.BASE_URL}${path}`.replace(/\/{2,}/g, "/");
}

function LandingPage() {
  const t = useT();
  const { lang } = useLanguage();
  const quiz = useQuiz();
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [caseModalOpen, setCaseModalOpen] = useState(false);
  const [purchaseClicks, setPurchaseClicks] = useState<number | null>(null);
  const showStats = new URLSearchParams(window.location.search).get("stats") === "1";
  const case1CardRef = useRef<HTMLDivElement>(null);
  const case2CardRef = useRef<HTMLDivElement>(null);
  const case3CardRef = useRef<HTMLDivElement>(null);
  const case4CardRef = useRef<HTMLDivElement>(null);
  const case5CardRef = useRef<HTMLDivElement>(null);
  const case6CardRef = useRef<HTMLDivElement>(null);
  const case7CardRef = useRef<HTMLDivElement>(null);
  const case8CardRef = useRef<HTMLDivElement>(null);
  const viewedCasesRef = useRef<Set<CaseName>>(new Set());

  useEffect(() => {
    updatePageMetadata(t("site.title"), t("site.description"), lang);
  }, [lang, t]);

  useEffect(() => {
    if (!showStats) {
      return;
    }

    fetch(getApiPath("api/analytics/purchase-clicks"))
      .then((response) => response.json())
      .then((data: { totalClicks?: number }) => {
        setPurchaseClicks(data.totalClicks ?? 0);
      })
      .catch(() => {
        setPurchaseClicks(0);
      });
  }, [showStats]);

  // view_case: fires once per case when its card in "Casos disponíveis"
  // scrolls into view (this single-page site doesn't have separate
  // case/product pages, so the visible card is the closest equivalent).
  useEffect(() => {
    const targets: Array<{ el: HTMLDivElement | null; caseName: CaseName }> = [
      { el: case1CardRef.current, caseName: "wendel_jr" },
      { el: case2CardRef.current, caseName: "universitario" },
      { el: case3CardRef.current, caseName: "dona_odete" },
      ...(RASPUTIN_AVAILABLE ? [{ el: case4CardRef.current, caseName: "rasputin" as CaseName }] : []),
      ...(PEAO_AVAILABLE ? [{ el: case5CardRef.current, caseName: "peao_envenenado" as CaseName }] : []),
      ...(JUSTIN_AVAILABLE ? [{ el: case6CardRef.current, caseName: "justin_nobaind" as CaseName }] : []),
      ...(JINXS_AVAILABLE ? [{ el: case7CardRef.current, caseName: "jinxs" as CaseName }] : []),
      ...(SEIS_AVAILABLE ? [{ el: case8CardRef.current, caseName: "seis_de_copas" as CaseName }] : []),
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = targets.find((t) => t.el === entry.target);
          if (!target || viewedCasesRef.current.has(target.caseName)) return;

          viewedCasesRef.current.add(target.caseName);
          const caseInfo = CASES[target.caseName];
          trackViewCase({
            case_name: caseInfo.name,
            product_name: caseInfo.productName,
            value: caseInfo.value,
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    targets.forEach(({ el }) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSignup = () => {
    if (!email || !email.includes("@")) {
      trackEvent("newsletter_validation_error", { error_type: "invalid_email" });
      setError(true);
      return;
    }
    trackEvent("newsletter_submit_attempt", { form_id: "landing_newsletter" });
    setError(false);
    setSuccess(true);
    setEmail("");
  };

  const handlePurchaseClick = (caseName: CaseName, destination: string = purchaseUrl) => {
    const caseInfo = CASES[caseName];
    trackClickBuy({
      case_name: caseInfo.name,
      product_name: caseInfo.productName,
      value: caseInfo.value,
    });

    if (hasAnalyticsConsent()) {
      fetch(getApiPath("api/analytics/purchase-click"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination }),
        keepalive: true,
      }).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative selection:bg-secondary selection:text-foreground">
      <div className="noise-overlay" />
      {/* Background Hero */}
      <div className="absolute inset-0 z-0 h-[60vh] md:h-[80vh] overflow-hidden">
        <div className="absolute inset-0 bg-background/80 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-20" />
        <img 
          src="/hero-bg.png" 
          alt={t("site.heroImageAlt")}
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        {/* Atmosfera investigativa sutil — acima do escurecimento para não ficar invisível, mas ainda inteiramente atrás do texto (protegido pelo z-10 do container de conteúdo, fora deste bloco) */}
        <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute -top-10 -right-10 w-72 h-72 bg-secondary/10 blur-[100px] rounded-full mix-blend-screen animate-atmosphere-drift-1" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 blur-[90px] rounded-full mix-blend-screen animate-atmosphere-drift-2" />
          <svg
            className="absolute top-6 right-6 w-40 h-40 md:w-56 md:h-56 opacity-[0.12]"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="animate-atmosphere-threads">
              <path d="M100 40 C 60 90, 150 110, 40 160" stroke="#dc2626" strokeWidth="1" fill="none" />
              <path d="M100 40 C 140 70, 60 130, 150 150" stroke="#dc2626" strokeWidth="1" fill="none" />
            </g>
            <circle cx="100" cy="40" r="7" fill="none" stroke="#dc2626" strokeWidth="0.5" opacity="0.5" />
            <circle cx="100" cy="40" r="4" fill="#dc2626" className="animate-atmosphere-pin" />
          </svg>
        </div>
      </div>
      <div className="smoke-overlay" aria-hidden="true">
        <div className="smoke-wisp smoke-wisp-one" />
        <div className="smoke-wisp smoke-wisp-two" />
        <div className="smoke-wisp smoke-wisp-three" />
      </div>
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-12 md:py-24">
        <header className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both">
          <div className="flex items-center justify-between gap-4 mb-8">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-muted">
              {t("site.tagline")}
            </span>
            <LanguageSwitcher className="shrink-0" />
          </div>

          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-4 tracking-tight">
            {t("site.heroTitle")}
            <br />
            {t("site.heroSubtitle")}
          </h1>
          <p className="text-lg leading-[1.75] max-w-lg font-bold text-primary">{t("site.heroDescription")}</p>
        </header>

        <ProductSlider />

        <div className="flex justify-center my-8 animate-in fade-in duration-1000 delay-200 fill-mode-both">
          <button
            type="button"
            onClick={() => setCaseModalOpen(true)}
            className="bg-primary/90 hover:bg-primary text-background rounded px-8 py-4 font-serif text-lg font-bold transition-all duration-300 ease-out shadow-[0_0_24px_rgba(255,250,205,0.2)] hover:shadow-[0_0_42px_rgba(255,250,205,0.38)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {t("site.startInvestigation")}
          </button>
        </div>

        <Dialog open={caseModalOpen} onOpenChange={setCaseModalOpen}>
          <DialogContent className="bg-background border-primary/20 text-foreground max-w-2xl">
            <DialogTitle className="font-serif text-2xl font-bold mb-0">{t("site.chooseCase")}</DialogTitle>
            <DialogDescription className="font-mono text-[10px] tracking-widest uppercase text-muted mb-2">
              {t("site.availableTwoInvestigations")}
            </DialogDescription>
            {lang !== "pt-BR" && (
              <p className="font-mono text-[10px] text-muted mb-2">{t("site.currencyNote")}</p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col">
                <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
                <div className="p-4">
                  <div className="font-mono text-[9px] tracking-widest text-muted mb-2">{t("site.caseShortLabel", { number: "001" })}</div>
                  <h4 className="font-serif text-lg font-bold mb-1">{t("site.modalWendelName")}</h4>
                  <p className="text-xs text-muted mb-3 leading-snug">
                    {t("site.modalWendelDescription")}
                  </p>
                  <img src={case1Image} alt={t("site.modalCase001ImageAlt")} className="w-full h-20 object-cover rounded border border-primary/10 opacity-90 mb-3" />
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-serif text-xl font-bold text-red-400">R$ 27</span>
                    <span className="font-serif text-sm text-muted/60 line-through">R$ 47</span>
                  </div>
                  <a
                    href="https://pay.kiwify.com.br/LfosEmV"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handlePurchaseClick("wendel_jr", "https://pay.kiwify.com.br/LfosEmV")}
                    className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-2.5 font-serif text-sm font-bold text-center transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {t("site.chooseThisCase")}
                  </a>
                </div>
              </div>

              <div className="relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col">
                <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
                <div className="p-4">
                  <div className="font-mono text-[9px] tracking-widest text-muted mb-2">{t("site.caseShortLabel", { number: "002" })}</div>
                  <h4 className="font-serif text-lg font-bold mb-1">{t("site.modalUniversityName")}</h4>
                  <p className="text-xs text-muted mb-3 leading-snug">
                    {t("site.modalUniversityDescription")}
                  </p>
                  <img src={case2Image} alt={t("site.modalCase002ImageAlt")} className="w-full h-20 object-cover rounded border border-primary/10 opacity-90 mb-3" />
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-serif text-xl font-bold text-red-400">R$ 27</span>
                    <span className="font-serif text-sm text-muted/60 line-through">R$ 47</span>
                  </div>
                  <a
                    href="https://pay.kiwify.com.br/ZG3gabG"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handlePurchaseClick("universitario", "https://pay.kiwify.com.br/ZG3gabG")}
                    className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-2.5 font-serif text-sm font-bold text-center transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {t("site.chooseThisCase")}
                  </a>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <div className="h-px ultraviolet-gradient my-12 opacity-50 animate-in fade-in duration-1000 delay-300 fill-mode-both" />

        <QuizCta onOpen={quiz.openFromCta} />
        <Suspense fallback={null}>
          <QuizModal open={quiz.open} source={quiz.source} onOpenChange={quiz.setOpen} />
        </Suspense>

        <section className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 fill-mode-both">
          <h2 className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted mb-6">
            {t("site.availableCases")}
          </h2>
          {lang !== "pt-BR" && (
            <p className="font-mono text-[10px] text-muted -mt-4 mb-6">{t("site.currencyNote")}</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1 */}
            <div id="caso-wendel-jr" ref={case1CardRef} className="group relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen" />

              <div className="p-6 pb-4">
                <div className="font-mono text-[10px] tracking-widest text-muted mb-3 flex justify-between items-center">
                  <span>{t("site.caseConfidential", { number: "001" })}</span>
                  <span className="inline-block border border-primary/25 rounded px-2 py-0.5 text-[9px] text-primary/55 -rotate-2">
                    {t("site.open")}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-muted/70">{t("site.difficulty")}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`block w-3 h-1.5 rounded-sm ${
                          n <= 4 ? "bg-secondary/80" : "bg-primary/15 border border-primary/20"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[9px] text-muted/70">4/5</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{t("site.caseWendelName")}</h3>
                <p className="text-sm text-muted mb-4">
                  {t("site.caseWendelDescription")}
                </p>
                <img src={case1Image} alt={t("site.case001ImageAlt")} className="w-full h-32 object-cover rounded border border-primary/10 opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="p-6 pt-4 border-t border-primary/10 flex flex-col flex-1 justify-end">
                <div className="flex flex-col mb-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-serif text-4xl font-bold text-red-400 whitespace-nowrap">R$ 27</span>
                    <span className="font-serif text-xl text-muted/60 line-through whitespace-nowrap">R$ 47</span>
                    <span className="inline-block bg-red-400/15 text-red-400 text-[10px] font-mono font-bold tracking-wide rounded px-1.5 py-0.5 whitespace-nowrap">-43%</span>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-red-400/80 mt-1">{t("site.launchPromotion")}</span>
                  <span className="text-sm text-muted mt-1">{t("site.perCase")}</span>
                </div>
                <p className="font-mono text-xs text-muted tracking-wide mt-3 mb-5">
                  {t("site.idealFor", { count: "2–6", audience: t("site.audienceDateFriendsFamily") })}<br />{t("site.averageTime", { duration: t("duration.group") })}
                </p>
                <a
                  href="https://pay.kiwify.com.br/LfosEmV"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handlePurchaseClick("wendel_jr", "https://pay.kiwify.com.br/LfosEmV")}
                  className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-4 font-serif text-lg font-bold text-center transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,250,205,0.1)] hover:shadow-[0_0_30px_rgba(255,250,205,0.2)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >{t("site.startCase")}</a>
              </div>
            </div>

            {/* Card 2 */}
            <div id="caso-universitario" ref={case2CardRef} className="group relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen" />

              <div className="p-6 pb-4">
                <div className="font-mono text-[10px] tracking-widest text-muted mb-3 flex justify-between items-center">
                  <span>{t("site.caseConfidential", { number: "002" })}</span>
                  <span className="inline-block border border-primary/25 rounded px-2 py-0.5 text-[9px] text-primary/55 -rotate-2">
                    {t("site.open")}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-muted/70">{t("site.difficulty")}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`block w-3 h-1.5 rounded-sm ${
                          n <= 3 ? "bg-secondary/80" : "bg-primary/15 border border-primary/20"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[9px] text-muted/70">3/5</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{t("site.caseUniversityName")}</h3>
                <p className="text-sm text-muted mb-4">
                  {t("site.caseUniversityDescription")}
                </p>
                <img src={case2Image} alt={t("site.case002ImageAlt")} className="w-full h-32 object-cover rounded border border-primary/10 opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="p-6 pt-4 border-t border-primary/10 flex flex-col flex-1 justify-end">
                <div className="flex flex-col mb-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-serif text-4xl font-bold text-red-400 whitespace-nowrap">R$ 27</span>
                    <span className="font-serif text-xl text-muted/60 line-through whitespace-nowrap">R$ 47</span>
                    <span className="inline-block bg-red-400/15 text-red-400 text-[10px] font-mono font-bold tracking-wide rounded px-1.5 py-0.5 whitespace-nowrap">-43%</span>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-red-400/80 mt-1">{t("site.launchPromotion")}</span>
                  <span className="text-sm text-muted mt-1">{t("site.perCase")}</span>
                </div>
                <p className="font-mono text-xs text-muted tracking-wide mt-3 mb-5">
                  {t("site.idealFor", { count: "2–6", audience: t("site.audienceDateFriendsFamily") })}<br />{t("site.averageTime", { duration: t("duration.group") })}
                </p>
                <a
                  href="https://pay.kiwify.com.br/ZG3gabG"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handlePurchaseClick("universitario", "https://pay.kiwify.com.br/ZG3gabG")}
                  className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-4 font-serif text-lg font-bold text-center transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,250,205,0.1)] hover:shadow-[0_0_30px_rgba(255,250,205,0.2)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >{t("site.startCase")}</a>
              </div>
            </div>

            {/* Card 3 — Caso Dona Odete (Investigação Digital) */}
            <div id="caso-dona-odete" ref={case3CardRef} className="group relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen" />

              <div className="p-6 pb-4">
                <div className="font-mono text-[10px] tracking-widest text-muted mb-3 flex justify-between items-center">
                  <span>{t("site.caseConfidential", { number: "003" })}</span>
                  <span className="inline-block border border-primary/25 rounded px-2 py-0.5 text-[9px] text-primary/55 -rotate-2">
                    {t("site.open")}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-muted/70">{t("site.difficulty")}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`block w-3 h-1.5 rounded-sm ${
                          n <= 2 ? "bg-secondary/80" : "bg-primary/15 border border-primary/20"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[9px] text-muted/70">2/5</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{t("site.caseOdeteName")}</h3>
                <p className="text-sm text-muted mb-4">
                  {t("site.caseOdeteDescription")}
                </p>
                <img src={case3Image} alt={t("site.case003ImageAlt")} className="w-full h-32 object-cover object-[30%_30%] rounded border border-primary/10 opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="p-6 pt-4 border-t border-primary/10 flex flex-col flex-1 justify-end">
                <div className="flex flex-col mb-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-serif text-4xl font-bold text-red-400 whitespace-nowrap">R$ 7,90</span>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-red-400/80 mt-1">{t("site.launchPromotion")}</span>
                  <span className="text-sm text-muted mt-1">{t("site.perCase")}</span>
                </div>
                <p className="font-mono text-xs text-muted tracking-wide mt-3 mb-5">
                  {t("site.idealFor", { count: "1–2", audience: t("site.audienceDateFriendsFamily") })}<br />{t("site.averageTime", { duration: t("duration.odete") })}
                </p>
                <a
                  href={DONA_ODETE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handlePurchaseClick("dona_odete", DONA_ODETE_CHECKOUT_URL)}
                  className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-4 font-serif text-lg font-bold text-center transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,250,205,0.1)] hover:shadow-[0_0_30px_rgba(255,250,205,0.2)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >{t("site.startCase003")}</a>
              </div>
            </div>

            {/* Card 4 — Caso Rasputin (Investigação Digital) */}
            <div id="caso-rasputin" ref={case4CardRef} className="group relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen" />

              <div className="p-6 pb-4">
                <div className="font-mono text-[10px] tracking-widest text-muted mb-3 flex justify-between items-center">
                  <span>{t("site.caseHistorical", { number: "004" })}</span>
                  <span className="inline-block border border-primary/25 rounded px-2 py-0.5 text-[9px] text-primary/55 -rotate-2">
                    {t("site.open")}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-muted/70">{t("site.difficulty")}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`block w-3 h-1.5 rounded-sm ${
                          n <= 4 ? "bg-secondary/80" : "bg-primary/15 border border-primary/20"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[9px] text-muted/70">4/5</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{t("site.caseRasputinName")}</h3>
                <p className="text-sm text-muted mb-4">
                  {t("site.caseRasputinDescription")}
                </p>
                <div className="relative"><img src={RASPUTIN_CARD_IMAGE} alt={t("site.case004ImageAlt")} className="w-full h-32 object-cover object-[50%_28%] rounded border border-primary/10 opacity-90 transition-opacity duration-300 group-hover:opacity-100" /><span className="pointer-events-none absolute bottom-2 right-2 -rotate-6 rounded-sm border-2 border-red-500/80 bg-black/35 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-red-400/90 backdrop-blur-[1px]">{t("site.evidenceBadge")}</span></div>
              </div>

              <div className="p-6 pt-4 border-t border-primary/10 flex flex-col flex-1 justify-end">
                <div className="flex flex-col mb-1">
                  {RASPUTIN_AVAILABLE ? (
                    <>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-serif text-4xl font-bold text-red-400 whitespace-nowrap">{RASPUTIN_PRICE_LABEL}</span>
                      </div>
                      <span className="text-sm text-muted mt-1">{t("site.perCase")}</span>
                    </>
                  ) : (
                    <span className="font-mono text-[10px] tracking-widest uppercase text-primary/60">{t("site.comingSoon")}</span>
                  )}
                </div>
                <p className="font-mono text-xs text-muted tracking-wide mt-3 mb-5">
                  {t("site.idealFor", { count: "1–3", audience: t("site.audienceDateFriendsFamily") })}<br />{t("site.averageTime", { duration: t("duration.rasputin") })}
                </p>
                {RASPUTIN_AVAILABLE ? (
                  <a
                    href={RASPUTIN_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handlePurchaseClick("rasputin", RASPUTIN_CHECKOUT_URL)}
                    className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-4 font-serif text-lg font-bold text-center transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,250,205,0.1)] hover:shadow-[0_0_30px_rgba(255,250,205,0.2)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none"
                  >{t("site.startCase")}</a>
                ) : (
                  <div className="block w-full border border-primary/20 text-primary/50 rounded p-4 font-serif text-lg font-bold text-center cursor-not-allowed select-none" aria-disabled="true">{t("site.comingSoonShort")}</div>
                )}
              </div>
            </div>

            {/* Card 5 — Caso Peão Envenenado (Investigação Digital) */}
            <div id="caso-peao-envenenado" ref={case5CardRef} className="group relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen" />

              <div className="p-6 pb-4">
                <div className="font-mono text-[10px] tracking-widest text-muted mb-3 flex justify-between items-center">
                  <span>{t("site.caseConfidential", { number: "005" })}</span>
                  <span className="inline-block border border-primary/25 rounded px-2 py-0.5 text-[9px] text-primary/55 -rotate-2">
                    {t("site.open")}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-muted/70">{t("site.difficulty")}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`block w-3 h-1.5 rounded-sm ${
                          n <= 2 ? "bg-secondary/80" : "bg-primary/15 border border-primary/20"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[9px] text-muted/70">2/5</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{t("site.casePeaoName")}</h3>
                <p className="text-sm text-muted mb-4">
                  {t("site.casePeaoDescription")}
                </p>
                <img src={PEAO_CARD_IMAGE} alt={t("site.case005ImageAlt")} className="w-full h-40 object-cover object-[50%_40%] rounded border border-primary/10" />
              </div>

              <div className="p-6 pt-4 border-t border-primary/10 flex flex-col flex-1 justify-end">
                <div className="flex flex-col mb-1">
                  {PEAO_AVAILABLE ? (
                    <>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-serif text-4xl font-bold text-red-400 whitespace-nowrap">{PEAO_PRICE_LABEL}</span>
                      </div>
                      <span className="text-sm text-muted mt-1">{t("site.perCase")}</span>
                    </>
                  ) : (
                    <span className="font-mono text-[10px] tracking-widest uppercase text-primary/60">{t("site.comingSoon")}</span>
                  )}
                </div>
                <p className="font-mono text-xs text-muted tracking-wide mt-3 mb-5">
                  {t("site.idealFor", { count: "1–2", audience: t("site.audienceDateFriendsFamily") })}<br />{t("site.averageTime", { duration: t("duration.peao") })}
                </p>
                {PEAO_AVAILABLE ? (
                  <a
                    href={PEAO_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handlePurchaseClick("peao_envenenado", PEAO_CHECKOUT_URL)}
                    className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-4 font-serif text-lg font-bold text-center transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,250,205,0.1)] hover:shadow-[0_0_30px_rgba(255,250,205,0.2)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none"
                  >{t("site.startCase")}</a>
                ) : (
                  <div className="block w-full border border-primary/20 text-primary/50 rounded p-4 font-serif text-lg font-bold text-center cursor-not-allowed select-none" aria-disabled="true">{t("site.comingSoonShort")}</div>
                )}
              </div>
            </div>

            {/* Card 6 — Caso Justin Nobaind (Investigação Digital) */}
            <div id="caso-justin-nobaind" ref={case6CardRef} className="group relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen" />
              <div className="p-6 pb-4">
                <div className="font-mono text-[10px] tracking-widest text-muted mb-3 flex justify-between items-center">
                  <span>{t("site.case006Label")}</span>
                  <span className="inline-block border border-primary/25 rounded px-2 py-0.5 text-[9px] text-primary/55 -rotate-2">{t("site.open")}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-muted/70">{t("site.difficulty")}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`block w-3 h-1.5 rounded-sm ${n <= 4 ? "bg-secondary/80" : "bg-primary/15 border border-primary/20"}`} />)}
                  </div>
                  <span className="font-mono text-[9px] text-muted/70">4/5</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{t("site.caseJustinName")}</h3>
                <p className="text-sm text-muted mb-3">{t("site.caseJustinDescription")}</p>
                <p className="text-sm text-muted mb-4">{t("site.caseJustinStory")}</p>
                <img src={JUSTIN_CARD_IMAGE} alt={t("site.case006ImageAlt")} className="w-full h-40 object-cover object-[50%_30%] rounded border border-primary/10 opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <div className="p-6 pt-4 border-t border-primary/10 flex flex-col flex-1 justify-end">
                <div className="flex flex-col mb-1">
                  {JUSTIN_AVAILABLE ? (
                    <>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-serif text-4xl font-bold text-red-400 whitespace-nowrap">{JUSTIN_PRICE_LABEL}</span>
                      </div>
                      <span className="text-sm text-muted mt-1">{t("site.perCase")}</span>
                    </>
                  ) : <span className="font-mono text-[10px] tracking-widest uppercase text-primary/60">{t("site.comingSoon")}</span>}
                </div>
                <p className="font-mono text-xs text-muted tracking-wide mt-3 mb-5">
                  {t("site.idealFor", { count: "1–3", audience: t("site.audienceDateFriendsFamily") })}<br />
                  {t("site.averageTime", { duration: t("duration.justin") })}
                </p>
                {JUSTIN_AVAILABLE ? (
                  <a
                    href={JUSTIN_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handlePurchaseClick("justin_nobaind", JUSTIN_CHECKOUT_URL)}
                    className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-4 font-serif text-lg font-bold text-center transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,250,205,0.1)] hover:shadow-[0_0_30px_rgba(255,250,205,0.2)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >{t("site.startCase")}</a>
                ) : (
                  <div className="block w-full border border-primary/20 text-primary/50 rounded p-4 font-serif text-lg font-bold text-center cursor-not-allowed select-none" aria-disabled="true">{t("site.comingSoonShort")}</div>
                )}
              </div>
            </div>

            {/* Card 7 — Clube das Jinxs (Investigação Digital) */}
            <div id="caso-jinxs" ref={case7CardRef} className="group relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen" />
              <div className="p-6 pb-4">
                <div className="font-mono text-[10px] tracking-widest text-muted mb-3 flex justify-between items-center gap-3">
                  <span>{t("site.case007Label")}</span>
                  <span className="inline-block border border-primary/25 rounded px-2 py-0.5 text-[9px] text-primary/70">{t("site.open")}</span>
                </div>
                <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-primary/70 mb-3">{t("site.case007ArchiveSeal")}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-muted/70">{t("site.difficulty")}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`block w-3 h-1.5 rounded-sm ${n <= 4 ? "bg-secondary/80" : "bg-primary/15 border border-primary/20"}`} />)}
                  </div>
                  <span className="font-mono text-[9px] text-muted/70">4/5</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{t("site.caseJinxsName")}</h3>
                <p className="text-sm text-muted mb-4">{t("site.caseJinxsDescription")}</p>
                <img
                  src={JINXS_CARD_IMAGE}
                  alt={t("site.case007ImageAlt")}
                  className="w-full h-40 object-cover object-[50%_42%] rounded border border-primary/10 opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <div className="p-6 pt-4 border-t border-primary/10 flex flex-col flex-1 justify-end">
                <div className="flex flex-col mb-1">
                  {JINXS_AVAILABLE ? (
                    <>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-serif text-4xl font-bold text-red-400 whitespace-nowrap">{JINXS_PRICE_LABEL}</span>
                      </div>
                      <span className="text-sm text-muted mt-1">{t("site.perCase")}</span>
                    </>
                  ) : <span className="font-mono text-[10px] tracking-widest uppercase text-primary/60">{t("site.comingSoon")}</span>}
                </div>
                <p className="font-mono text-xs text-muted tracking-wide mt-3 mb-5">
                  {t("site.idealFor", { count: "1–4", audience: t("site.audienceDateFriendsFamily") })}<br />
                  {t("site.averageTime", { duration: t("duration.jinxs") })} · 14+
                </p>
                {JINXS_AVAILABLE ? (
                  <a
                    href={JINXS_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handlePurchaseClick("jinxs", JINXS_CHECKOUT_URL)}
                    className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-4 font-serif text-lg font-bold text-center transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,250,205,0.1)] hover:shadow-[0_0_30px_rgba(255,250,205,0.2)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >{t("site.startCase")}</a>
                ) : (
                  <div className="block w-full border border-primary/20 text-primary/50 rounded p-4 font-serif text-lg font-bold text-center cursor-not-allowed select-none" aria-disabled="true">{t("site.comingSoonShort")}</div>
                )}
              </div>
            </div>

            {/* Card 8 — Seis de Copas (Investigação Digital) */}
            <div id="caso-seis-de-copas" ref={case8CardRef} className="group relative bg-white/5 border border-primary/15 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] card-gradient-top opacity-70" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen" />
              <div className="p-6 pb-4">
                <div className="font-mono text-[10px] tracking-widest text-muted mb-3 flex justify-between items-center gap-3">
                  <span>{t("site.case008Label")}</span>
                  <span className="inline-block border border-primary/25 rounded px-2 py-0.5 text-[9px] text-primary/70">{t("site.open")}</span>
                </div>
                <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-primary/70 mb-3">{t("site.case008ArchiveSeal")}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-muted/70">{t("site.difficulty")}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`block w-3 h-1.5 rounded-sm ${n <= 4 ? "bg-secondary/80" : "bg-primary/15 border border-primary/20"}`} />)}
                  </div>
                  <span className="font-mono text-[9px] text-muted/70">4/5</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{t("site.caseSeisName")}</h3>
                <p className="text-sm text-muted mb-4">{t("site.caseSeisDescription")}</p>
                <img
                  src={SEIS_CARD_IMAGE}
                  alt={t("site.case008ImageAlt")}
                  className="w-full h-40 object-cover object-[50%_88%] rounded border border-primary/10 opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <div className="p-6 pt-4 border-t border-primary/10 flex flex-col flex-1 justify-end">
                <div className="flex flex-col mb-1">
                  {SEIS_AVAILABLE ? (
                    <>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-serif text-4xl font-bold text-red-400 whitespace-nowrap">{SEIS_PRICE_LABEL}</span>
                      </div>
                      <span className="text-sm text-muted mt-1">{t("site.perCase")}</span>
                    </>
                  ) : <span className="font-mono text-[10px] tracking-widest uppercase text-primary/60">{t("site.comingSoon")}</span>}
                </div>
                <p className="font-mono text-xs text-muted tracking-wide mt-3 mb-5">
                  {t("site.idealFor", { count: "1–3", audience: t("site.audienceDateFriendsFamily") })}<br />
                  {t("site.averageTime", { duration: t("duration.seis") })} · 16+
                </p>
                {SEIS_AVAILABLE ? (
                  <a
                    href={SEIS_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handlePurchaseClick("seis_de_copas", SEIS_CHECKOUT_URL)}
                    className="block w-full bg-primary/90 hover:bg-primary text-background rounded p-4 font-serif text-lg font-bold text-center transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,250,205,0.1)] hover:shadow-[0_0_30px_rgba(255,250,205,0.2)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >{t("site.startCase")}</a>
                ) : (
                  <div className="block w-full border border-primary/20 text-primary/50 rounded p-4 font-serif text-lg font-bold text-center cursor-not-allowed select-none" aria-disabled="true">{t("site.comingSoonShort")}</div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-600 fill-mode-both">
          <h2 className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted mb-6">
            {t("site.forWhom")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { text: t("site.audienceMystery"), Icon: Search },
                { text: t("site.audienceChallenge"), Icon: Users },
                { text: t("site.audienceCouples"), Icon: Heart },
                { text: t("site.audienceDates"), Icon: Compass },
            ].map((item, i) => (
              <div key={i} className="flex gap-3 items-center text-muted text-base md:text-lg font-medium">
                <span className="shrink-0 w-7 h-7 flex items-center justify-center rounded border border-primary/20 bg-white/5 text-primary/70 -rotate-2">
                  <item.Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
                <span className="text-primary/80 text-lg font-serif shrink-0">›</span>
                <span className="leading-snug">{item.text}</span>
              </div>
            ))}
          </div>
        </section>

        <TestimonialsSlider />

        <section className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 fill-mode-both">
          <h2 className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted mb-6">
            {t("site.howItWorks")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
            {[
              { n: "01", title: t("site.buy"), desc: t("site.step1Description") },
              { n: "02", title: t("site.investigate"), desc: t("site.step2Description") },
              { n: "03", title: t("site.discover"), desc: t("site.step3Description") },
            ].map((step, i) => (
              <div
                key={i}
                className={`flex flex-col gap-1 ${
                  i > 0 ? "sm:pl-4 sm:border-l sm:border-primary/10 pt-4 sm:pt-0 border-t sm:border-t-0 border-primary/10" : ""
                }`}
              >
                <span className="font-serif text-2xl font-bold text-primary/70">{step.n}</span>
                <h3 className="font-serif text-base font-bold">{step.title}</h3>
                <p className="text-sm text-muted leading-snug">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-800 fill-mode-both">
          <h2 className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted mb-6">
            {t("site.evidenceKit")}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: t("site.kitDossier"), Icon: Folder },
              { label: t("site.kitPhotos"), Icon: ImageIcon },
              { label: t("site.kitReports"), Icon: ClipboardList },
              { label: t("site.kitConversations"), Icon: MessageSquare },
              { label: t("site.kitAudio"), Icon: Mic },
              { label: t("site.kitVideos"), Icon: Video },
              { label: t("site.kitSoundtrack"), Icon: Music },
            ].map((item, i) => (
              <div
                key={i}
                className="group flex flex-col items-center gap-2 bg-white/5 border border-primary/15 rounded-lg py-4 px-2 text-center transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07]"
              >
                <span className="w-9 h-9 flex items-center justify-center rounded border border-primary/25 bg-white/5 text-primary/80 -rotate-2 group-hover:rotate-0 transition-transform duration-300">
                  <item.Icon className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-[9px] tracking-widest uppercase text-muted">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-testid="section-personalized-cta"
          className="relative mb-12 overflow-hidden rounded-lg border border-primary/15 bg-white/[0.025] px-5 py-6 animate-in fade-in duration-1000 delay-900 fill-mode-both md:px-8 md:py-7"
        >
          <div className="absolute inset-x-0 top-0 h-px ultraviolet-gradient opacity-60" />
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary/70">
                {t("personalized.landingEyebrow")}
              </p>
              <h2 className="mt-2 font-serif text-xl font-bold leading-tight md:text-2xl">
                {t("personalized.landingTitle")}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {t("personalized.landingDescription")}
              </p>
              <p className="mt-2 text-xs leading-5 text-primary/65">
                {t("personalized.landingSupport")}
              </p>
            </div>
            <Link
              data-testid="link-personalized-cta"
              href="/personalizados"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded border border-primary/35 bg-primary/[0.06] px-5 py-3 font-mono text-xs font-bold tracking-wide text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background md:self-center"
            >
              {t("personalized.landingCta")}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <GuaranteeFaq />

        <footer className="mt-12 animate-in fade-in duration-1000 delay-1000">
          <p className="text-[10px] md:text-xs text-primary/45 text-center font-mono tracking-widest uppercase">
            {t("site.immediateDelivery")} &nbsp;&middot;&nbsp; {t("site.noSubscription")} &nbsp;&middot;&nbsp; {t("site.anyDevice")}
          </p>
          {showStats && (
            <p className="mt-4 text-[10px] md:text-xs text-primary/40 text-center font-mono tracking-widest uppercase">
              {t("site.clicks")}: {purchaseClicks ?? t("site.loading")}
            </p>
          )}
        </footer>
      </div>
    </div>
  );
}

function Router() {
  const investigacao = (
    <Suspense fallback={<div style={{ minHeight: "100dvh", background: "#060409" }} />} >
      <InvestigacaoPage />
    </Suspense>
  );
  return (
    <Switch>
      <Route path="/sign-in/*?" component={SignInPage} />
      <Route path="/sign-up/*?" component={SignUpPage} />
      <Route path="/personalizados">
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <PersonalizedPage />
        </Suspense>
      </Route>
      <Route path="/" component={LandingPage} />
      <Route path="/investigacao">{investigacao}</Route>
      <Route path="/investigacao/:slug">{investigacao}</Route>
      <Route path="/caso-rasputin">
        <Redirect to="/investigacao/caso-rasputin" />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function SignInPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-background px-4 py-8">
      <SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} />
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-background px-4 py-8">
      <SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} />
    </div>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const queryClient = useQueryClient();
  const previousUserId = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const userId = user?.id ?? null;
      if (previousUserId.current !== undefined && previousUserId.current !== userId) {
        queryClient.clear();
      }
      previousUserId.current = userId;
    });
    return unsubscribe;
  }, [addListener, queryClient]);

  return null;
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();
  const { lang } = useLanguage();
  const localization = lang === "pt-BR" ? ptBR : lang === "en" ? enUS : esES;

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      localization={localization}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <ClerkQueryClientCacheInvalidator />
      <Router />
      <AnalyticsManager />
      <Toaster />
    </ClerkProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <ClerkProviderWithRoutes />
          </WouterRouter>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
