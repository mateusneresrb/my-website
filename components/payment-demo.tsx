"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/content/en";
import { pause } from "@/lib/motion";
import styles from "./work.module.css";

type StepState = "waiting" | "done" | "stopped";

const calls = ["POST /payments", "validate()", "authorize()", "payment.approved"];
const waiting: StepState[] = calls.map(() => "waiting");
const stateStyles: Record<StepState, string | undefined> = {
  waiting: undefined,
  done: styles.done,
  stopped: styles.stopped,
};

export const PaymentDemo = ({ text }: { text: Dictionary["work"]["payment"] }) => {
  const [states, setStates] = useState<StepState[]>(calls.map(() => "done"));
  const [message, setMessage] = useState(text.paid);
  const lastRun = useRef(0);

  const send = async (twice: boolean) => {
    const id = ++lastRun.current;
    const waitOrStop = async (milliseconds: number) => {
      await pause(milliseconds);
      return id !== lastRun.current;
    };

    setStates(waiting);
    setMessage(text.sending);
    for (let done = 1; done <= calls.length; done++) {
      if (await waitOrStop(380)) return;
      setStates(calls.map((_, index) => (index < done ? "done" : "waiting")));
    }
    setMessage(text.paid);
    if (!twice || (await waitOrStop(900))) return;

    setStates(waiting);
    setMessage(text.again);
    if (await waitOrStop(450)) return;
    setStates(["done", "waiting", "waiting", "waiting"]);
    if (await waitOrStop(450)) return;
    setStates(["done", "stopped", "waiting", "waiting"]);
    setMessage(text.duplicate);
  };

  return (
    <div>
      <ol className={styles.flow}>
        {calls.map((call, index) => (
          <li key={call} className={stateStyles[states[index]]}>
            <b>{call}</b>
            {text.steps[index]}
          </li>
        ))}
      </ol>
      <div className={styles.actions}>
        <button type="button" onClick={() => send(false)}>
          {text.send}
        </button>
        <button type="button" onClick={() => send(true)}>
          {text.sendTwice}
        </button>
        <p role="status">{message}</p>
      </div>
      <p className={styles.note}>{text.note}</p>
    </div>
  );
};
