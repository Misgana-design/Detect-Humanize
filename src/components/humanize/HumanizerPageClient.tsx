"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, Check, Coins, Copy, Download, FileText, Lock, Sparkles, X, Zap } from "lucide-react";
import { TextUploadField } from "@/components/forms/TextUploadField";
import { useHumanizer, type DetectorTarget } from "@/hooks/useHumanizer";
import { useProfile } from "@/hooks/userProfile";
import { type Tone } from "@/services/ai/humanizerService";
import { exportHtmlDoc, exportMarkdown, exportPlainText } from "@/lib/clientExports";
import { type SupportedLanguage } from "@/lib/languages";
import { LanguageSelect } from "@/components/workspace/LanguageSelect";
import { QuotaInline } from "@/components/workspace/QuotaInline";
import { ExtraCreditsCard } from "@/components/billing/ExtraCreditsCard";
import { getPlanDefinition, getRemainingWords } from "@/lib/billing/plans";

type ToneOption = { value: Tone; label: string; proOnly: boolean };

const TONES: ToneOption[] = [
  { value: "standard",     label: "Standard",      proOnly: false },
  { value: "casual",       label: "Casual",        proOnly: false },
  { value: "professional", label: "Professional",  proOnly: true  },
  { value: "academic",     label: "Academic",      proOnly: true  },
  { value: "formal",       label: "Formal",        proOnly: true  },
  { value: "creative",     label: "Creative",      proOnly: true  },
  { value: "friendly",     label: "Friendly",      proOnly: true  },
  { value: "storytelling", label: "Storytelling",  proOnly: true  },
];

// Rotating status lines shown beside the spinner while the model works.
const STATUS_MESSAGES = [
  "Changing the vocabulary",
  "Improving readability",
  "Refining sentence flow",
  "Adjusting sentence rhythm",
  "Adding natural variation",
  "Removing robotic phrasing",
];

function SpinnerLoader({ isFree }: { isFree: boolean }) {
  const [messageIdx, setMessageIdx] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessageIdx((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 2000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div
      className="flex h-full flex-col items-center justify-center gap-5 p-10 text-center"
      role="status"
      aria-live="polite"
    >
      <span
        className="h-10 w-10 animate-spin rounded-full border-[3px] border-indigo-100 border-t-indigo-600"
        aria-hidden="true"
      />
      <p key={messageIdx} className="status-fade text-sm font-semibold text-slate-700">
        {STATUS_MESSAGES[messageIdx]}
      </p>
      <p className="text-xs text-slate-400">
        {isFree
          ? "This may take a few seconds..."
          : "Bigger texts can take up to a minute..."}
      </p>
    </div>
  );
}

type HumanizerWorkspaceProps = {
  initialText?: string | null;
  initialDocumentId?: string | null;
  fromExternal?: boolean;
  restoreDocumentIdFromSession?: boolean;
  variant?: "page" | "home";
};

function QuotaExceededModal({
  isFree,
  planName,
  onClose,
}: {
  isFree: boolean;
  planName: string;
  onClose: () => void;
}) {
  // Lock body scroll while the modal is open.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Close on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Word quota exceeded"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
        {/* Header with message + X dismiss */}
        <div className="relative border-b border-indigo-100 bg-linear-to-r from-indigo-50 to-emerald-50 px-6 py-5 pr-14">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100">
              <AlertCircle size={20} className="text-indigo-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                You&apos;ve hit your word quota
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {isFree
                  ? "The Free plan includes 250 words per month. Upgrade your plan to keep humanizing."
                  : `Your ${planName} plan quota for this period is used up. Extra credits apply on top of your plan and never expire.`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Dismiss"
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-slate-600 hover:shadow-sm"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
          {isFree ? (
            /* Credit packs are for subscribers — free users upgrade instead. */
            <div className="rounded-2xl border border-indigo-100 bg-linear-to-br from-white to-indigo-50/50 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100">
                <Lock size={22} className="text-indigo-600" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Upgrade to keep humanizing
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
                Basic, Pro, and Ultra include up to 45,000 words per month,
                every tone, and the full 3-stage pipeline.
              </p>
              <a
                href="/pricing"
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
              >
                View plans <ArrowRight size={15} />
              </a>
            </div>
          ) : (
            <ExtraCreditsCard layout="stack" />
          )}
        </div>
      </div>
    </div>
  );
}

export function HumanizerWorkspace({
  initialText = "",
  initialDocumentId = null,
  fromExternal = false,
  restoreDocumentIdFromSession = false,
  variant = "page",
}: HumanizerWorkspaceProps) {
  const isHomeVariant = variant === "home";

  const resolveInitialText = () => {
    if (fromExternal) {
      try {
        const stored = sessionStorage.getItem("humanize_prefill_text");
        if (stored) { sessionStorage.removeItem("humanize_prefill_text"); return stored; }
      } catch { /* ignore */ }
    }
    return initialText ?? "";
  };

  const resolveInitialDocId = () => {
    if (restoreDocumentIdFromSession) {
      try {
        const stored = sessionStorage.getItem("humanize_prefill_docId");
        if (stored) { sessionStorage.removeItem("humanize_prefill_docId"); return stored; }
      } catch { /* ignore */ }
    }
    return initialDocumentId;
  };

  const [text, setText] = useState(() => resolveInitialText());
  const [tone, setTone] = useState<Tone>("standard");
  const [language, setLanguage] = useState<SupportedLanguage>(() => {
    try {
      return (sessionStorage.getItem("humanize_language") as SupportedLanguage) || "auto";
    } catch {
      return "auto";
    }
  });
  const [documentId] = useState<string | null>(() => resolveInitialDocId());
  const [copied, setCopied] = useState(false);
  const [detectorTarget, setDetectorTarget] = useState<DetectorTarget>("quillbot-grammarly");

  const { mutate, data, isPending, error, streamedText } = useHumanizer();
  const { data: profile } = useProfile();

  const isFree = !profile?.subscription_tier || profile.subscription_tier === "free";
  const isToneLocked = (t: ToneOption) => isFree && t.proOnly;
  const plan = getPlanDefinition(profile?.subscription_tier);
  const quotaExceeded =
    !!error && (error as { status?: number }).status === 402;

  // Modal shown when the user is out of quota. Opens automatically on a
  // humanize attempt that hits the 402, and can be re-opened from the inline
  // notice while quotaExceeded is still true.
  const [showQuotaModal, setShowQuotaModal] = useState(false);

  // Auto-open the modal when a humanize attempt fails with 402 (quota hit).
  useEffect(() => {
    if (quotaExceeded) setShowQuotaModal(true);
  }, [quotaExceeded]);

  // Task 2: Lock ZeroGPT for free users; force them off the "other" target.
  const zeroGPTLocked = isFree;
  useEffect(() => {
    if (isFree && detectorTarget === "other") {
      setDetectorTarget("quillbot-grammarly");
    }
  }, [isFree, detectorTarget]);

  // Task 4: Conditional copy button label and behavior.
  const isDefaultTargets = detectorTarget === "quillbot-grammarly";

  const handleCopy = async () => {
    if (!data?.humanizedText) return;
    await navigator.clipboard.writeText(data.humanizedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    if (isDefaultTargets) {
      window.open(
        "https://www.grammarly.com/ai-detector",
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  useEffect(() => {
    try {
      if (text.trim()) sessionStorage.setItem("humanizer_draft", text);
      sessionStorage.setItem("humanize_language", language);
    } catch {
      // ignore
    }
  }, [text, language]);

  const handleRestoreDraft = () => {
    try {
      const draft = sessionStorage.getItem("humanizer_draft");
      if (draft) setText(draft);
    } catch {
      // ignore
    }
  };

  const handleHumanize = () => {
    // Local pre-check: when the remaining quota is already known to be too
    // small for this input, open the quota modal immediately instead of
    // firing a request we know will come back as a 402. The server still
    // verifies authoritatively on every real request — this only removes the
    // loading flash (and the pointless round-trip) for over-quota users.
    const remaining = getRemainingWords(
      profile?.subscription_tier,
      profile?.words_used,
      profile?.extra_credits,
    );
    if (remaining !== null && wordCount > remaining) {
      setShowQuotaModal(true);
      return;
    }
    mutate({ text, tone, language, documentId, detectorTarget });
  };

  const handleExport = (format: "txt" | "md" | "doc") => {
    if (!data?.humanizedText) return;
    const payload = {
      title: "Humanized Output",
      metadata: {
        Tone: tone,
        Pipeline: isFree ? "1-pass" : "3-pass",
      },
      body: data.humanizedText,
    };
    if (format === "txt") exportPlainText(payload);
    if (format === "md") exportMarkdown(payload);
    if (format === "doc") exportHtmlDoc(payload);
  };

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  // Keeps the newest streamed text in view while it grows.
  const streamRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = streamRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [streamedText]);

  // Panel height matches the input surface for a balanced side-by-side workspace.
  const PANEL_HEIGHT = isHomeVariant ? "h-[555px]" : "h-[calc(420px+56px)]";
  const TEXTAREA_HEIGHT = isHomeVariant ? "h-[420px]" : "min-h-[420px]";

  return (
    <div
      className={
        isHomeVariant
          ? "mx-auto max-w-7xl"
          : "mx-auto max-w-7xl px-4 py-6 sm:p-6"
      }
    >
      {/* Header */}
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          {isHomeVariant && (
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
              Humanizer workspace
            </p>
          )}
          <h1
            className={`flex items-center gap-2 font-bold tracking-tight text-slate-900 ${
              isHomeVariant ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
            }`}
          >
            AI Humanizer <Sparkles className="text-indigo-500" size={22} />
          </h1>
          <p
            className={`mt-2 text-sm text-slate-500 ${
              isHomeVariant ? "max-w-2xl leading-6" : ""
            }`}
          >
            Transform robotic AI text into natural phrasing.{" "}
            {isFree
              ? "Free plan uses a single-stage rewrite."
              : "Your plan uses a 3-stage pipeline for deeper humanization."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <LanguageSelect value={language} onChange={setLanguage} />
          {documentId && (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5">
              <FileText size={14} className="text-amber-600" />
              <span className="text-[10px] font-bold uppercase tracking-tight text-amber-700">
                Updating Existing Scan
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Tone selector */}
      <div
        className={`mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${
          isHomeVariant ? "shadow-indigo-100/60" : ""
        }`}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">
            Select Tone
          </span>
          {isFree && (
            <a
              href="/pricing"
              className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
            >
              <Lock size={10} /> Upgrade to unlock all tones
            </a>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {TONES.map((t) => {
            const isLocked = isToneLocked(t);
            const isActive = tone === t.value;
            return (
              <button
                key={t.value}
                onClick={() => !isLocked && setTone(t.value)}
                disabled={isLocked}
                title={isLocked ? "Upgrade to unlock this tone" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-slate-900 text-white shadow-md hover:cursor-pointer"
                    : isLocked
                      ? "cursor-not-allowed bg-slate-100 text-slate-400"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:cursor-pointer"
                }`}
              >
                {isLocked && <Lock size={11} className="shrink-0" />}
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Detector target selector ── */}
      <div className={`mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${isHomeVariant ? "shadow-indigo-100/60" : ""}`}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">Bypass Target</span>
          {isFree ? (
            <a href="/pricing" className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 transition hover:bg-amber-100">
              <Lock size={10} /> Upgrade to unlock ZeroGPT
            </a>
          ) : (
            <span className="text-xs text-slate-400">Which tool to write past</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {/* ── Standard humanizer / ZeroGPT ── */}
          {zeroGPTLocked ? (
            <button
              disabled
              title="Upgrade to unlock ZeroGPT bypass"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-400"
            >
              <Lock size={11} className="shrink-0" />
              {/* Generic detector icon */}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="8" cy="8" r="3" fill="currentColor" />
              </svg>
              ZeroGPT
            </button>
          ) : (
            <button
              onClick={() => setDetectorTarget("other")}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all hover:cursor-pointer ${
                detectorTarget === "other"
                  ? "border-indigo-300 bg-indigo-600 text-white shadow-md shadow-indigo-100"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              {/* Generic detector icon */}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="8" cy="8" r="3" fill="currentColor" />
              </svg>
              ZeroGPT
            </button>
          )}

          {/* ── QuillBot + Grammarly ── */}
          <button
            onClick={() => setDetectorTarget("quillbot-grammarly")}
            className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2 text-sm font-semibold transition-all hover:cursor-pointer ${
              detectorTarget === "quillbot-grammarly"
                ? "border-emerald-400 bg-emerald-600 text-white shadow-md shadow-emerald-100"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
            }`}
          >
            {/* QuillBot Q mark */}
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-black ${detectorTarget === "quillbot-grammarly" ? "bg-white text-emerald-600" : "bg-emerald-100 text-emerald-700"}`}>
              Q
            </span>
            QuillBot
            <span className={`mx-0.5 text-xs ${detectorTarget === "quillbot-grammarly" ? "text-emerald-200" : "text-slate-300"}`}>+</span>
            {/* Grammarly G mark */}
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-black ${detectorTarget === "quillbot-grammarly" ? "bg-white text-emerald-600" : "bg-green-100 text-green-700"}`}>
              G
            </span>
            Grammarly
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* ── Input ── */}
        <div className="flex flex-col space-y-4">
          <TextUploadField
            value={text}
            onChange={setText}
            placeholder="Paste or drop your text here..."
            minHeightClassName={TEXTAREA_HEIGHT}
          />
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <QuotaInline profile={profile} wordCount={wordCount} />
              <button
                type="button"
                onClick={handleRestoreDraft}
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Restore saved draft
              </button>
            </div>
            <button
              onClick={handleHumanize}
              disabled={isPending || wordCount < 50}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <Sparkles size={16} />
              )}
              {isPending
                ? "Humanizing..."
                : documentId
                  ? "Update & Humanize"
                  : "Humanize Text"}
            </button>
          </div>
          {wordCount < 50 && (
            <p className="px-1 text-xs font-medium text-slate-400">
              Minimum 50 words required before humanization.
            </p>
          )}
          {quotaExceeded && isFree && (
            <div className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
              <div className="h-1 w-full bg-linear-to-r from-amber-500 to-orange-500" />
              <div className="p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100">
                    <Lock size={18} className="text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">
                      You&apos;ve used your free quota
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      The Free plan includes 250 words per month. Upgrade to
                      Basic, Pro, or Ultra for up to 45,000 words per month and
                      unlock every tone.
                    </p>
                    <a
                      href="/pricing"
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-indigo-700"
                    >
                      Upgrade plan <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {quotaExceeded && !isFree && (
            <button
              onClick={() => setShowQuotaModal(true)}
              className="w-full rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-left text-sm font-medium text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-100"
            >
              You&apos;ve hit your {plan.name} quota for this period.{" "}
              <span className="font-semibold underline underline-offset-2">
                Top up with a credit pack
              </span>{" "}
              to keep going — extra credits apply on top of your plan and never
              expire.
            </button>
          )}

          {error && !quotaExceeded && (
            <div className="overflow-hidden rounded-2xl border border-red-200 bg-white shadow-sm">
              <div className="h-1 w-full bg-linear-to-r from-red-500 to-rose-500" />
              <div className="p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100">
                    <AlertCircle size={18} className="text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">
                      Humanization failed
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {error.message}
                    </p>
                    <button
                      onClick={handleHumanize}
                      disabled={isPending || wordCount < 50}
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Sparkles size={12} /> Try again
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Output — fixed height, internal scroll ── */}
        <div className="flex min-h-0 flex-col space-y-4 self-stretch">
          <div
            className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${PANEL_HEIGHT}`}
          >
            {/* Empty state */}
            {!data && !isPending && (
              <div className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 shadow-inner">
                  <Sparkles className="h-8 w-8 text-slate-200" />
                </div>
                <div>
                  <p className="font-semibold text-slate-700">
                    Ready to humanize
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Paste at least 50 words and click Humanize Text.
                  </p>
                </div>
              </div>
            )}

            {/* Loading — spinner + rotating status, until the first chunk */}
            {isPending && !streamedText && <SpinnerLoader isFree={isFree} />}

            {/* Streaming — spinner is gone, output grows as it generates */}
            {isPending && streamedText && (
              <div className="flex h-full min-h-0 flex-col">
                <div className="shrink-0 border-b border-slate-100 bg-linear-to-r from-indigo-50 to-sky-50 px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 shadow-sm shadow-indigo-200">
                        <Sparkles size={13} className="text-white" />
                      </div>
                      <span className="text-sm font-bold text-indigo-800">
                        Humanizing...
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full bg-indigo-100 px-2.5 py-1 text-[11px] font-bold text-indigo-700">
                      <Zap size={10} className="fill-current" />
                      {isFree ? "1-pass" : "3-pass Pro"}
                    </div>
                  </div>
                </div>

                <div ref={streamRef} className="min-h-0 flex-1 overflow-y-auto p-4">
                  <div className="space-y-4 rounded-xl border border-indigo-100 bg-linear-to-br from-white to-indigo-50/30 p-4 shadow-sm ring-1 ring-indigo-100">
                    {streamedText.split(/\n+/).filter(Boolean).map((para, i, arr) => (
                      <p key={i} style={{ fontSize: "1rem", lineHeight: "1.75rem", color: "#1e293b", margin: 0 }}>
                        {para}
                        {i === arr.length - 1 && (
                          <span
                            className="ml-0.5 inline-block h-4 w-2 animate-pulse rounded-sm bg-indigo-400 align-middle"
                            aria-hidden="true"
                          />
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Result */}
            {data && !isPending && (
              <div className="flex h-full min-h-0 flex-col">
                {/* Result header */}
                <div className="shrink-0 border-b border-slate-100 bg-linear-to-r from-emerald-50 to-teal-50 px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 shadow-sm shadow-emerald-200">
                        <Sparkles size={13} className="text-white" />
                      </div>
                      <span className="text-sm font-bold text-emerald-800">
                        Humanized Output
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      <Zap size={10} className="fill-current" />
                      {isFree ? "1-pass" : "3-pass Pro"}
                    </div>
                  </div>
                </div>

                {/* Scrollable content */}
                <div className="min-h-0 flex-1 overflow-y-auto p-4">
                  {/* Humanized text */}
                  <div className="space-y-4 rounded-xl border border-emerald-100 bg-linear-to-br from-white to-emerald-50/30 p-4 shadow-sm ring-1 ring-emerald-100">
                    {data.humanizedText.split(/\n+/).filter(Boolean).map((para, i) => (
                      <p key={i} style={{ fontSize: "1rem", lineHeight: "1.75rem", color: "#1e293b", margin: 0 }}>
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Humanized badge */}
                  <div className="mt-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                      <Check size={12} className="text-emerald-500" />
                      Humanized
                    </span>
                    <span className="text-xs text-slate-400">{isFree ? "1-pass" : "3-pass"} pipeline</span>
                  </div>
                  <div className="mt-4 hidden rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                          Verification
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-800">
                          Run a detector pass on the humanized text.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Copy button — pinned to bottom */}
                <div className="grid shrink-0 gap-2 border-t border-slate-100 bg-white p-3 sm:grid-cols-[1fr_auto]">
                  <button
                    onClick={handleCopy}
                    className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                      copied
                        ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check size={16} /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={16} /> {isDefaultTargets ? "Copy and Verify" : "Copy Result"}
                      </>
                    )}
                  </button>
                  <div className="flex gap-2">
                    {(["txt", "md", "doc"] as const).map((format) => (
                      <button
                        key={format}
                        onClick={() => handleExport(format)}
                        className="inline-flex h-10 items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold uppercase text-slate-600 transition hover:bg-slate-50"
                        title={`Download ${format.toUpperCase()}`}
                      >
                        <Download size={14} />
                        {format}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Copy button when no result yet */}
          {(!data || isPending) && !quotaExceeded && (
            <button
              disabled
              className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-400 opacity-50"
            >
              <Copy size={16} /> {isDefaultTargets ? "Copy and Verify" : "Copy Result"}
            </button>
          )}

          {/* Quota notice — re-opens the credits modal when quota is exhausted */}
          {quotaExceeded && !isFree && (
            <button
              onClick={() => setShowQuotaModal(true)}
              className="flex flex-1 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/50 p-6 text-center transition hover:border-indigo-300 hover:bg-indigo-50"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100">
                <Coins size={20} className="text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  You&apos;ve hit your word quota
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Top up with a credit pack to keep humanizing.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700">
                View credit packs <ArrowRight size={12} />
              </span>
            </button>
          )}
          {data && !isPending && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  <Check size={12} className="text-emerald-500" />
                  Humanized
                </span>
                <span className="text-xs text-slate-400">{isFree ? "1-pass" : "3-pass"} pipeline · ready to use</span>
              </div>
              <p className="px-1 text-xs text-slate-400">
                If flagged as AI, humanize it again until it reads like human.
              </p>
            </section>
          )}
        </div>
      </div>

      {/* Quota-exceeded modal */}
      {showQuotaModal && (
        <QuotaExceededModal
          isFree={isFree}
          planName={plan.name}
          onClose={() => setShowQuotaModal(false)}
        />
      )}
    </div>
  );
}

export function HumanizerPageClient() {
  const searchParams = useSearchParams();
  const initialText = searchParams.get("text");
  const initialDocumentId = searchParams.get("documentId");
  const fromHistory = searchParams.get("fromHistory") === "1";
  const fromHome = searchParams.get("fromHome") === "1";

  return (
    <HumanizerWorkspace
      initialText={initialText}
      initialDocumentId={initialDocumentId}
      fromExternal={fromHistory || fromHome}
      restoreDocumentIdFromSession={fromHistory}
    />
  );
}
