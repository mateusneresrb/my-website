"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import pagbankLogo from "@/assets/images/pagbank.png";
import type { Dictionary } from "@/content/en";
import { timeline, timelineEnd, timelineStart } from "@/content/timeline";
import { prefersReducedMotion } from "@/lib/motion";
import { Icon } from "./icon";
import styles from "./timeline.module.css";

const COUNT_DURATION = 450;
const lastIndex = timeline.length - 1;

const position = (year: number) =>
  `${((year - timelineStart) / (timelineEnd - timelineStart)) * 100}%`;

export const Timeline = ({ text }: { text: Dictionary["timeline"] }) => {
  const [active, setActive] = useState(lastIndex);
  const [shownYear, setShownYear] = useState(timeline[lastIndex].year);
  const scroller = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const frame = useRef(0);
  const entry = timeline[active];
  const event = text.events[active];

  const countTo = (year: number) => {
    cancelAnimationFrame(frame.current);
    if (prefersReducedMotion()) {
      setShownYear(year);
      return;
    }
    const from = shownYear;
    let startedAt: number | undefined;
    const tick = (now: number) => {
      startedAt ??= now;
      const progress = Math.min(1, (now - startedAt) / COUNT_DURATION);
      setShownYear(Math.round(from + (year - from) * progress));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const select = (index: number) => {
    setActive(index);
    countTo(timeline[index].year);
    const button = buttons.current[index];
    if (!scroller.current || !button) return;
    scroller.current.scrollTo({
      left: button.offsetLeft - scroller.current.clientWidth / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const moveWithArrows = (keyEvent: KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[keyEvent.key];
    const next = step === undefined ? undefined : buttons.current[index + step];
    if (!step || !next) return;
    keyEvent.preventDefault();
    next.focus({ preventScroll: true });
    select(index + step);
  };

  return (
    <section className={`${styles.timeline} on-dark`}>
      <div className="container">
        <h2>{text.title}</h2>
        <div className={styles.panel}>
          <strong aria-hidden="true">{shownYear}</strong>
          <div aria-live="polite">
            <h3>{event.title}</h3>
            <p>{event.text}</p>
          </div>
          <div className={styles.visual}>
            {entry.icon && <Icon name={entry.icon} size={84} />}
            {entry.logo === "pagbank" && <Image src={pagbankLogo} alt="" width={84} height={84} />}
            {entry.logo === "vdclip" && (
              <Image src="/logos/vdclip.svg" alt="" width={84} height={84} />
            )}
          </div>
        </div>
        <div className={styles.scroller} ref={scroller}>
          <div className={styles.ruler}>
            {timeline.map(({ year }, index) => (
              <button
                key={year}
                ref={(element) => {
                  buttons.current[index] = element;
                }}
                type="button"
                aria-pressed={index === active}
                style={{ left: position(year) }}
                onClick={() => select(index)}
                onKeyDown={(keyEvent) => moveWithArrows(keyEvent, index)}
              >
                {year}
                <span className="sr-only">: {text.events[index].title}</span>
              </button>
            ))}
            <div className={styles.needle} style={{ left: position(entry.year) }} />
          </div>
        </div>
      </div>
    </section>
  );
};
