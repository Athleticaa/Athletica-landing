import { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copy, type Locale } from "@/i18n/translations";
import { useRegistrationStats } from "@/components/WaitlistCounter";

type Step = "contact" | "questions" | "done";


export default function LeadForm({ locale }: { locale: Locale }) {
  const t = copy[locale].form;
  const questions = t.questions;
  const [step, setStep] = useState<Step>("contact");
  const [currentQ, setCurrentQ] = useState(0);
  const stats = useRegistrationStats();
  const foundingFull = stats !== null && stats.foundingRemaining <= 0;
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");
  const [registrationType, setRegistrationType] = useState<"founding" | "waitlist">("founding");
  const [seatNumber, setSeatNumber] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [emailError, setEmailError] = useState("");
  const [whatsappError, setWhatsappError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const totalSteps = 1 + questions.length;
  const currentStepNum = step === "contact" ? 1 : step === "done" ? totalSteps : 1 + (currentQ + 1);
  const progress = (currentStepNum / totalSteps) * 100;

  function validateContact() {
    let valid = true;
    if (!name.trim()) { setNameError(t.nameError); valid = false; } else setNameError("");
    if (!email || !/\S+@\S+\.\S+/.test(email.trim())) {
      setEmailError(t.emailError);
      valid = false;
    } else {
      setEmailError("");
    }

    if (!whatsapp || whatsapp.trim().length < 8) {
      setWhatsappError(t.whatsappError);
      valid = false;
    } else {
      setWhatsappError("");
    }

    return valid;
  }

  function handleContactNext(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (validateContact()) {
      setStep("questions");
    }
  }

  async function handleSelectOption(option: string) {
    const q = questions[currentQ];
    const newAnswers = { ...answers, [q.id]: option };
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setTimeout(() => setCurrentQ((c) => c + 1), 200);
    } else {
      // Submit complete form payload
      setSubmitting(true);
      setSubmitError("");
      try {
        const payload = {
          name: name.trim(),
          registration_type: foundingFull ? "waitlist" : registrationType,
          locale,
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          ...newAnswers,
        };

        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          throw new Error("Server error");
        }
        const data = await res.json().catch(() => null);
        setSeatNumber(typeof data?.seat_number === "number" ? data.seat_number : null);
        setStep("done");
      } catch (err) {
        // Never show the success state when the submission was not saved.
        // The error is shown on the questions step with a retry.
        console.error("Waitlist submission failed:", err);
        setSubmitError(t.submitError);
      } finally {
        setSubmitting(false);
      }
    }
  }

  return (
    <section id="waitlist" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-20">
      <div className="max-w-xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5A0BFB]/10 border border-[#5A0BFB]/25 text-[#5A0BFB] text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#5A0BFB] animate-pulse" />
            {t.badge}
          </span>
          <h2 className="font-['Cervino'] font-black text-3xl sm:text-4xl text-white mb-3 leading-tight">
            {t.titleLead}<br />{t.titleAccent}
          </h2>
          <p className="text-[#8B8B9E] text-sm sm:text-base">
            {t.sub}
          </p>
        </div>

        {/* Card */}
        <div className="glass-strong rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(90,11,251,0.12)]">

          {/* Progress bar */}
          <div className="h-[3px] bg-[#1E1E2E]">
            <div
              className="h-full bg-gradient-to-r from-[#5A0BFB] to-[#9D66FF] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="p-6 sm:p-9">

            {/* Step indicator */}
            {step !== "done" && (
              <div className="flex items-center justify-between mb-6 text-xs text-[#8B8B9E]">
                <span>
                  {t.stepOf(currentStepNum, totalSteps)}
                </span>
                {step === "questions" && (
                  <button
                    onClick={() => {
                      if (currentQ > 0) setCurrentQ((c) => c - 1);
                      else setStep("contact");
                    }}
                    className="hover:text-white transition-colors min-h-[44px] px-2 -me-2 inline-flex items-center"
                  >
                    {t.back}
                  </button>
                )}
              </div>
            )}

            {/* ── STEP 1: Contact Form ── */}
            {step === "contact" && (
              <form onSubmit={handleContactNext} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/90 mb-1.5 uppercase tracking-wider">{t.typeLabel}</label>
                  <div className="flex flex-col gap-2.5">
                    <button type="button" disabled={foundingFull} onClick={() => setRegistrationType("founding")}
                      className={`w-full min-h-[52px] text-start px-4 py-3.5 rounded-xl border text-sm sm:text-base font-medium transition-all ${registrationType === "founding" && !foundingFull ? "bg-[#5A0BFB] border-[#5A0BFB] text-white" : "bg-[#0A0A0F]/60 border-[#1E1E2E] text-[#8B8B9E]"} disabled:opacity-40`}>
                      {foundingFull ? t.typeFoundingClosed : t.typeFounding}
                    </button>
                    <button type="button" onClick={() => setRegistrationType("waitlist")}
                      className={`w-full min-h-[52px] text-start px-4 py-3.5 rounded-xl border text-sm sm:text-base font-medium transition-all ${registrationType === "waitlist" || foundingFull ? "bg-[#5A0BFB] border-[#5A0BFB] text-white" : "bg-[#0A0A0F]/60 border-[#1E1E2E] text-[#8B8B9E]"}`}>
                      {t.typeWaitlist}
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="waitlist-name" className="block text-xs font-semibold text-white/90 mb-1.5 uppercase tracking-wider">
                    {t.nameLabel} <span className="text-[#5A0BFB]">*</span>
                  </label>
                  <input id="waitlist-name" type="text" autoComplete="name" placeholder={t.namePlaceholder} value={name}
                    onChange={(e) => { setName(e.target.value); setNameError(""); }}
                    className="w-full h-14 px-4 rounded-xl bg-[#0A0A0F]/80 border border-[#1E1E2E] text-white placeholder-[#8B8B9E] focus:outline-none focus:border-[#5A0BFB] focus:ring-1 focus:ring-[#5A0BFB] transition-colors text-base" />
                  {nameError && <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5"><AlertCircle className="w-3.5 h-3.5" /> {nameError}</p>}
                </div>
                <div>
                  <label htmlFor="waitlist-email" className="block text-xs font-semibold text-white/90 mb-1.5 uppercase tracking-wider">
                    {t.emailLabel} <span className="text-[#5A0BFB]">*</span>
                  </label>
                  <input
                    id="waitlist-email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    inputMode="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    placeholder={t.emailPlaceholder}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError("");
                    }}
                    className="w-full h-14 px-4 rounded-xl bg-[#0A0A0F]/80 border border-[#1E1E2E] text-white placeholder-[#8B8B9E] focus:outline-none focus:border-[#5A0BFB] focus:ring-1 focus:ring-[#5A0BFB] transition-colors text-base"
                  />
                  {emailError && (
                    <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5" /> {emailError}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="waitlist-whatsapp" className="block text-xs font-semibold text-white/90 mb-1.5 uppercase tracking-wider">
                    {t.whatsappLabel} <span className="text-[#5A0BFB]">*</span>
                  </label>
                  <input
                    id="waitlist-whatsapp"
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder={t.whatsappPlaceholder}
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(e.target.value);
                      setWhatsappError("");
                    }}
                    className="w-full h-14 px-4 rounded-xl bg-[#0A0A0F]/80 border border-[#1E1E2E] text-white placeholder-[#8B8B9E] focus:outline-none focus:border-[#5A0BFB] focus:ring-1 focus:ring-[#5A0BFB] transition-colors text-base"
                  />
                  {whatsappError && (
                    <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5" /> {whatsappError}
                    </p>
                  )}
                  <p className="text-[11px] text-[#8B8B9E] mt-1.5">
                    {t.whatsappHint}
                  </p>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="h-14 w-full mt-2 font-bold text-base bg-gradient-to-br from-[#5A0BFB] to-[#7B2FFF] hover:from-[#4908D4] hover:to-[#6A28E5] text-white border-none shadow-[0_0_25px_rgba(90,11,251,0.4)]"
                >
                  {t.continue} <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
                </Button>

                <p className="text-center text-[11px] text-[#8B8B9E]">
                  {t.privacy}
                </p>
              </form>
            )}

            {/* ── STEP 2: Qualification Questions ── */}
            {step === "questions" && (
              <div className="flex flex-col gap-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {questions[currentQ].label}
                  </h3>
                </div>

                <div className="flex flex-col gap-2.5">
                  {questions[currentQ].options.map((option) => {
                    const selected = answers[questions[currentQ].id] === option.value;
                    return (
                      <button
                        key={option.value}
                        onClick={() => handleSelectOption(option.value)}
                        disabled={submitting}
                        className={`w-full min-h-[52px] text-start px-4 py-3.5 rounded-xl border text-sm sm:text-base font-medium transition-all duration-150 flex items-center justify-between ${
                          selected
                            ? "bg-[#5A0BFB] border-[#5A0BFB] text-white shadow-[0_0_20px_rgba(90,11,251,0.3)]"
                            : "bg-[#0A0A0F]/60 border-[#1E1E2E] text-[#8B8B9E] hover:border-[#5A0BFB]/60 hover:text-white hover:bg-[#5A0BFB]/10"
                        }`}
                      >
                        <span>{option.label}</span>
                        {selected && <CheckCircle2 className="w-4 h-4 text-white shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {submitting && (
                  <div className="flex items-center justify-center gap-2 text-sm text-[#5A0BFB] pt-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> {t.submitting}
                  </div>
                )}

                {submitError && (
                  <p className="text-red-400 text-xs text-center">{submitError}</p>
                )}
              </div>
            )}

            {/* ── STEP 3: Done Confirmation State ── */}
            {step === "done" && (
              <div className="flex flex-col items-center text-center gap-5 py-3">
                <div className="w-16 h-16 rounded-full bg-[#5A0BFB]/20 border border-[#5A0BFB]/40 flex items-center justify-center shadow-[0_0_30px_rgba(90,11,251,0.3)]">
                  <CheckCircle2 className="w-8 h-8 text-[#5A0BFB]" />
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-green-500/15 text-green-400 text-xs font-semibold mb-2">
                    {t.doneBadge}
                  </span>
                  <h3 className="font-['Cervino'] font-black text-2xl sm:text-3xl text-white mb-2">
                    {t.doneTitle}
                  </h3>
                  <p className="text-[#8B8B9E] text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
                    {t.doneBody(email, seatNumber)}
                  </p>
                </div>

                <div className="w-full bg-[#0A0A0F]/80 p-4 rounded-xl border border-[#1E1E2E] text-start text-xs">
                  <p className="text-[#8B8B9E] leading-relaxed">
                    {t.doneNote}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
