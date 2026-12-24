"use client";

import { useEffect, useRef, useState } from "react";
import { WaxSeal } from "@/components/wax-seal";
import {
  OUR_STORY_CLOSE,
  OUR_STORY_HEADER,
  OUR_STORY_PROMISE_TITLE,
  OUR_STORY_PROMISES,
  OUR_STORY_SECTIONS,
} from "@/data/our-story";

export function LetterSeal() {
  const letterRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const letter = letterRef.current;
    const sheet = sheetRef.current;
    if (!letter || !sheet) return;
    const sync = () => {
      const tuck = 18;
      letter.style.setProperty(
        "--letter-extract",
        `${Math.max(0, Math.ceil(sheet.offsetHeight - tuck))}px`
      );
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(sheet);
    return () => observer.disconnect();
  }, [open]);

  return (
    <section className="letter-stage" aria-label="A letter from Lorraine Beauté">
      <div className="letter-sticky">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10 px-4">
          <p className="text-[10px] sm:text-xs tracking-[0.32em] uppercase text-muted-foreground mb-3">
            From Lorraine Beauté
          </p>
          <h2 className="font-serif text-[1.85rem] sm:text-5xl font-medium">
            A note from the founder
          </h2>
          <p className="mt-4 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            Open the seal.
          </p>
        </div>

        <div className="letter-scene mx-auto max-w-[24.5rem] sm:max-w-[32rem] lg:max-w-[36rem] px-9 sm:px-[4.75rem]">
          <div ref={letterRef} className={`letter ${open ? "is-open" : ""}`}>
            <div
              ref={sheetRef}
              className="letter-sheet"
              id="letter-lining"
              tabIndex={open ? 0 : -1}
            >
              <p className="letter-greeting">{OUR_STORY_HEADER}</p>
              <p className="letter-scroll-cue">Scroll the letter.</p>
              <div className="letter-body">
                {OUR_STORY_SECTIONS.map((section) => (
                  <div key={section.title} className="letter-block">
                    <h3 className="letter-heading">{section.title}</h3>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                    ))}
                  </div>
                ))}
                <div className="letter-block">
                  <h3 className="letter-heading">{OUR_STORY_PROMISE_TITLE}</h3>
                  {OUR_STORY_PROMISES.map((promise) => (
                    <p key={promise.title}>
                      <strong className="letter-promise-label">
                        {promise.title}:
                      </strong>{" "}
                      {promise.body}
                    </p>
                  ))}
                  <p>{OUR_STORY_CLOSE}</p>
                </div>
              </div>
            </div>

            <div className="letter-envelope">
              <div className="letter-flap" aria-hidden="true">
                <span className="letter-flap-gold" />
                <span className="letter-flap-face" />
                <span className="letter-flap-crease" />
                <span className="letter-flap-well" />
              </div>
              <div className="letter-front" aria-hidden="true">
                <span className="letter-gold-frame" />
                <span className="letter-gold-edge" />
                <span className="letter-postage">
                  <span className="letter-postage-mark">
                    K-Beauty
                    <em>Korea</em>
                  </span>
                </span>
              </div>
            </div>
            <button
              type="button"
              className="letter-sticker"
              aria-expanded={open}
              aria-controls="letter-lining"
              aria-label={open ? "Close letter" : "Open letter"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="letter-seal-press">
                <WaxSeal size={96} className="letter-wax" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
