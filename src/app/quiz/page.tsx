"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  INGREDIENT_DECODER,
  QUIZ_AFTER_WASH,
  QUIZ_FRUSTRATIONS,
  QUIZ_ROUTINE_LENGTH,
} from "@/lib/skin-quiz";
import { cn } from "@/lib/utils";

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [frustration, setFrustration] = useState<(typeof QUIZ_FRUSTRATIONS)[number]["value"] | "">(
    ""
  );
  const [afterWash, setAfterWash] = useState<(typeof QUIZ_AFTER_WASH)[number]["value"] | "">("");
  const [routine, setRoutine] = useState<(typeof QUIZ_ROUTINE_LENGTH)[number]["value"] | "">("");

  const finish = () => {
    const match = QUIZ_FRUSTRATIONS.find((f) => f.value === frustration);
    router.push(match?.href ?? "/shop?concern=pores");
  };

  return (
    <main className="min-h-screen bg-[#F5EFE6]">
      <section className="max-w-2xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-8">
        <p className="text-[10px] tracking-[0.32em] uppercase text-gold mb-3">
          60-second matcher
        </p>
        <h1 className="font-serif text-[1.85rem] sm:text-5xl font-medium leading-tight break-words">
          Find your ritual
        </h1>
        <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
          Sixty seconds. Tell us the frustration, how skin feels after a wash,
          and how long you will keep a ritual. We open the aisle that earns it.
        </p>
      </section>

      <section className="max-w-2xl mx-auto px-5 sm:px-8 pb-16">
        <p className="text-xs tracking-[0.2em] uppercase text-accent mb-4">
          Step {step + 1} of 3
        </p>

        {step === 0 && (
          <div>
            <h2 className="font-serif text-xl sm:text-3xl mb-6">
              What is your primary skin frustration?
            </h2>
            <div className="space-y-3">
              {QUIZ_FRUSTRATIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFrustration(opt.value)}
                  className={cn(
                    "w-full text-left px-5 py-4 border bg-paper transition-colors",
                    frustration === opt.value
                      ? "border-accent bg-accent/5"
                      : "border-border/80 hover:border-accent/40"
                  )}
                >
                  <p className="font-serif text-xl">{opt.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{opt.body}</p>
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={!frustration}
              onClick={() => setStep(1)}
              className="mt-8 w-full py-3.5 bg-foreground text-background text-[11px] tracking-[0.18em] uppercase font-medium disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="font-serif text-xl sm:text-3xl mb-6">
              How does your skin feel right after washing it?
            </h2>
            <div className="space-y-3">
              {QUIZ_AFTER_WASH.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setAfterWash(opt.value)}
                  className={cn(
                    "w-full text-left px-5 py-4 border bg-paper transition-colors",
                    afterWash === opt.value
                      ? "border-accent bg-accent/5"
                      : "border-border/80 hover:border-accent/40"
                  )}
                >
                  <p className="font-serif text-xl">{opt.title}</p>
                  <p className="mt-1 text-[11px] tracking-[0.14em] uppercase text-gold">
                    {opt.flag}
                  </p>
                </button>
              ))}
            </div>
            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="px-6 py-3.5 border border-border text-[11px] tracking-[0.18em] uppercase"
              >
                Back
              </button>
              <button
                type="button"
                disabled={!afterWash}
                onClick={() => setStep(2)}
                className="flex-1 py-3.5 bg-foreground text-background text-[11px] tracking-[0.18em] uppercase font-medium disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-serif text-xl sm:text-3xl mb-6">
              What is your ideal routine length?
            </h2>
            <div className="space-y-3">
              {QUIZ_ROUTINE_LENGTH.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setRoutine(opt.value)}
                  className={cn(
                    "w-full text-left px-5 py-4 border bg-paper transition-colors",
                    routine === opt.value
                      ? "border-accent bg-accent/5"
                      : "border-border/80 hover:border-accent/40"
                  )}
                >
                  <p className="font-serif text-xl">{opt.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{opt.body}</p>
                </button>
              ))}
            </div>
            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-3.5 border border-border text-[11px] tracking-[0.18em] uppercase"
              >
                Back
              </button>
              <button
                type="button"
                disabled={!routine}
                onClick={finish}
                className="flex-1 py-3.5 bg-foreground text-background text-[11px] tracking-[0.18em] uppercase font-medium disabled:opacity-40"
              >
                See my shop aisle
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-border/70 bg-paper">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <h2 className="font-serif text-[1.85rem] sm:text-4xl font-medium mb-4">
            The ingredient decoder
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-10 max-w-xl">
            What the names on Korean bottles actually do for your skin, before
            you add them to the bag.
          </p>
          <ul className="space-y-8">
            {INGREDIENT_DECODER.map((item) => (
              <li key={item.name} className="border-t border-border/60 pt-6">
                <h3 className="font-serif text-2xl mb-3">{item.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground mb-2">
                  <span className="text-foreground font-medium">What it actually is: </span>
                  {item.what}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground mb-2">
                  <span className="text-foreground font-medium">What it does for you: </span>
                  {item.does}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  <span className="text-foreground font-medium">Found in: </span>
                  {item.found}
                </p>
              </li>
            ))}
          </ul>
          <Link
            href="/journal/k-beauty-master-guide"
            className="inline-flex mt-12 text-[11px] tracking-[0.18em] uppercase text-accent"
          >
            Read the master guide
          </Link>
        </div>
      </section>
    </main>
  );
}
