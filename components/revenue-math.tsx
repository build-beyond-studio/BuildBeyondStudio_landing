"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./revenue-math.module.css";

const Q = [30000, 60000, 90000, 150000] as const;
const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export default function RevenueMath() {
  const sectionRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);
  const [state, setState] = useState({ i: 1, m: 50 });
  const [visible, setVisible] = useState(false);

  const stop = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    stop();
    timerRef.current = window.setInterval(
      () =>
        setState((current) => ({
          ...current,
          i: (current.i + 1) % Q.length,
        })),
      2600
    );
  }, [stop]);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let observer: IntersectionObserver | null = null;

    const start = () => {
      setVisible(true);
      if (!reduced) play();
    };

    if (!sectionRef.current || !("IntersectionObserver" in window)) {
      start();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting) return;
          observer?.disconnect();
          start();
        },
        { threshold: 0.4 }
      );
      observer.observe(sectionRef.current);
    }

    return () => {
      observer?.disconnect();
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [play]);

  const q = Q[state.i];
  const client = Math.round((q * 100) / (100 - state.m));
  const circumference = 2 * Math.PI * 130;
  const chip = (margin: number) => ({
    on: state.m === margin,
    bg: state.m === margin ? "#E2A23C" : "transparent",
    fg: state.m === margin ? "#141008" : "#C9C6BF",
    pick: () => setState((current) => ({ ...current, m: margin })),
  });
  const c40 = chip(40);
  const c50 = chip(50);
  const hold = () => stop();
  const go = () => {
    if (
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      play();
    }
  };
  const quote = inr(q);
  const clientValue = inr(client);
  const keep = inr(client - q);
  const pct = `${state.m}%`;
  const times = state.m === 50 ? "2×" : "1.67×";
  const dash = `${(circumference * state.m) / 100} ${circumference}`;
  const anim = state.i % 2 ? styles.a : styles.b;

  return (
    <section
      ref={sectionRef}
      id="partner-economics"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
    >
      <div className={styles.desktop}>
        <div>
          <span
            style={{
              display: "inline-block",
              border: "1px solid #4A3818",
              background: "#231C10",
              borderRadius: 99,
              padding: "6px 15px",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: ".14em",
              color: "#E2A23C",
            }}
          >
            PARTNER ECONOMICS
          </span>
        </div>
        <h2
          style={{
            margin: "14px 0 0",
            fontSize: 44,
            lineHeight: 1.15,
            fontWeight: 800,
            letterSpacing: "-.03em",
          }}
        >
          Any quote from us.{" "}
          <span style={{ color: "#E2A23C" }}>
            40–50% margin for you.
          </span>
        </h2>
        <p
          style={{
            margin: "12px auto 0",
            maxWidth: 580,
            fontSize: 15,
            lineHeight: 1.6,
            color: "#9BA1AB",
          }}
        >
          Charge your client 1.67× to 2× our fixed quote and your gross margin
          is 40% to 50%. You set the price and keep 100% of the difference.
        </p>

        <div
          onMouseEnter={hold}
          onMouseLeave={go}
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 340px 1fr",
            alignItems: "center",
            gap: 40,
          }}
        >
          <div style={{ textAlign: "right", minWidth: 0 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#9BA1AB",
              }}
            >
              Our fixed quote
            </div>
            <div
              className={anim}
              style={{
                fontSize: 52,
                lineHeight: 1.2,
                fontWeight: 800,
                letterSpacing: "-.03em",
                color: "#D5D2CB",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {quote}
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 15,
                color: "#9BA1AB",
              }}
            >
              × {times}
            </div>
          </div>

          <div
            style={{
              position: "relative",
              width: 340,
              height: 340,
              flex: "none",
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 300 300"
              width="340"
              height="340"
              style={{ transform: "rotate(-90deg)" }}
            >
              <circle
                cx="150"
                cy="150"
                r="130"
                fill="none"
                stroke="#2A2825"
                strokeWidth="30"
              />
              <circle
                className={styles.arc}
                cx="150"
                cy="150"
                r="130"
                fill="none"
                stroke="#E2A23C"
                strokeWidth="30"
                strokeDasharray={dash}
                style={{
                  filter:
                    "drop-shadow(0 0 10px rgba(226,162,60,.55))",
                }}
              />
            </svg>
            <div
              aria-live="polite"
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                className={styles.bob}
                src="/mascot/dab6f7dffa023fb80e90935c77a3d567.png"
                alt="BBS mascot celebrating"
                style={{ height: 108 }}
              />
              <span
                style={{
                  fontSize: 58,
                  lineHeight: 1,
                  fontWeight: 800,
                  letterSpacing: "-.04em",
                  color: "#E2A23C",
                }}
              >
                {pct}
              </span>
              <span
                style={{
                  marginTop: 4,
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#C9C6BF",
                }}
              >
                your margin
              </span>
            </div>
          </div>

          <div style={{ textAlign: "left", minWidth: 0 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#9BA1AB",
              }}
            >
              You charge your client
            </div>
            <div
              className={anim}
              style={{
                fontSize: 52,
                lineHeight: 1.2,
                fontWeight: 800,
                letterSpacing: "-.03em",
                color: "#FFFFFF",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {clientValue}
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 15,
                fontWeight: 800,
                color: "#E2A23C",
              }}
            >
              You keep {keep}
            </div>
          </div>
        </div>

        <div>
          <div
            role="group"
            aria-label="How much you charge"
            style={{
              display: "inline-flex",
              gap: 4,
              padding: 4,
              border: "1px solid #2E2B27",
              borderRadius: 99,
            }}
          >
            <button
              type="button"
              onClick={c40.pick}
              aria-pressed={c40.on}
              style={{
                minHeight: 44,
                padding: "0 18px",
                border: 0,
                borderRadius: 99,
                fontSize: 13,
                fontWeight: 800,
                background: c40.bg,
                color: c40.fg,
              }}
            >
              Charge 1.67× → 40%
            </button>
            <button
              type="button"
              onClick={c50.pick}
              aria-pressed={c50.on}
              style={{
                minHeight: 44,
                padding: "0 18px",
                border: 0,
                borderRadius: 99,
                fontSize: 13,
                fontWeight: 800,
                background: c50.bg,
                color: c50.fg,
              }}
            >
              Charge 2× → 50%
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            borderTop: "1px solid #262421",
            paddingTop: 8,
            fontSize: 13,
            color: "#C9C6BF",
          }}
        >
          <span>
            <span style={{ color: "#E2A23C" }}>✓</span> We never contact your
            client or disclose BBS pricing.
          </span>
          <span
            style={{
              fontStyle: "italic",
              color: "#8D929B",
            }}
          >
            Illustrative amounts. Your quote depends on scope.
          </span>
          <Link
            href="/pricing-model"
            style={{
              minHeight: 44,
              display: "inline-flex",
              alignItems: "center",
              fontSize: 14,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            See how partner pricing works →
          </Link>
        </div>
      </div>

      <div className={styles.mobile}>
        <div>
          <span
            style={{
              display: "inline-block",
              border: "1px solid #4A3818",
              background: "#231C10",
              borderRadius: 99,
              padding: "6px 15px",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: ".14em",
              color: "#E2A23C",
            }}
          >
            PARTNER ECONOMICS
          </span>
        </div>
        <h2
          style={{
            margin: "14px 0 0",
            fontSize: 28,
            lineHeight: 1.15,
            fontWeight: 800,
            letterSpacing: "-.03em",
          }}
        >
          Any quote from us.
          <br />
          <span style={{ color: "#E2A23C" }}>
            40–50% margin for you.
          </span>
        </h2>
        <p
          style={{
            margin: "10px 0 0",
            fontSize: 13,
            lineHeight: 1.5,
            color: "#9BA1AB",
          }}
        >
          Charge your client 1.67× to 2× our fixed quote and your gross margin
          is 40% to 50%. You set the price and keep 100% of the difference.
        </p>

        <div
          style={{
            flex: 1,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <div style={{ textAlign: "center", minWidth: 0 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#9BA1AB",
              }}
            >
              Our fixed quote × {times}
            </div>
            <div
              className={anim}
              style={{
                fontSize: 30,
                lineHeight: 1.2,
                fontWeight: 800,
                letterSpacing: "-.03em",
                color: "#D5D2CB",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {quote}
            </div>
          </div>

          <div
            style={{
              position: "relative",
              width: 206,
              height: 206,
              flex: "none",
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 300 300"
              width="206"
              height="206"
              style={{ transform: "rotate(-90deg)" }}
            >
              <circle
                cx="150"
                cy="150"
                r="130"
                fill="none"
                stroke="#2A2825"
                strokeWidth="30"
              />
              <circle
                className={styles.arc}
                cx="150"
                cy="150"
                r="130"
                fill="none"
                stroke="#E2A23C"
                strokeWidth="30"
                strokeDasharray={dash}
                style={{
                  filter:
                    "drop-shadow(0 0 10px rgba(226,162,60,.55))",
                }}
              />
            </svg>
            <div
              aria-live="polite"
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                className={styles.bob}
                src="/mascot/dab6f7dffa023fb80e90935c77a3d567.png"
                alt="BBS mascot celebrating"
                style={{ height: 62 }}
              />
              <span
                style={{
                  fontSize: 38,
                  lineHeight: 1,
                  fontWeight: 800,
                  letterSpacing: "-.04em",
                  color: "#E2A23C",
                }}
              >
                {pct}
              </span>
              <span
                style={{
                  marginTop: 4,
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#C9C6BF",
                }}
              >
                your margin
              </span>
            </div>
          </div>

          <div style={{ textAlign: "center", minWidth: 0 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#9BA1AB",
              }}
            >
              You charge your client
            </div>
            <div
              className={anim}
              style={{
                fontSize: 34,
                lineHeight: 1.2,
                fontWeight: 800,
                letterSpacing: "-.03em",
                color: "#FFFFFF",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {clientValue}
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 15,
                fontWeight: 800,
                color: "#E2A23C",
              }}
            >
              You keep {keep}
            </div>
          </div>
        </div>

        <div
          role="group"
          aria-label="How much you charge"
          style={{
            display: "inline-flex",
            gap: 4,
            padding: 4,
            border: "1px solid #2E2B27",
            borderRadius: 99,
          }}
        >
          <button
            type="button"
            onClick={c40.pick}
            aria-pressed={c40.on}
            style={{
              minHeight: 44,
              padding: "0 18px",
              border: 0,
              borderRadius: 99,
              fontSize: 13,
              fontWeight: 800,
              background: c40.bg,
              color: c40.fg,
            }}
          >
            Charge 1.67× → 40%
          </button>
          <button
            type="button"
            onClick={c50.pick}
            aria-pressed={c50.on}
            style={{
              minHeight: 44,
              padding: "0 18px",
              border: 0,
              borderRadius: 99,
              fontSize: 13,
              fontWeight: 800,
              background: c50.bg,
              color: c50.fg,
            }}
          >
            Charge 2× → 50%
          </button>
        </div>

        <div
          style={{
            marginTop: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            fontSize: 11.5,
            color: "#C9C6BF",
          }}
        >
          <span
            style={{
              fontStyle: "italic",
              color: "#8D929B",
            }}
          >
            Illustrative amounts. Your quote depends on scope.
          </span>
          <span>
            <span style={{ color: "#E2A23C" }}>✓</span> We never contact your
            client or disclose BBS pricing.
          </span>
          <Link
            href="/pricing-model"
            style={{
              minHeight: 44,
              display: "inline-flex",
              alignItems: "center",
              fontSize: 14,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            See how partner pricing works →
          </Link>
        </div>
      </div>
    </section>
  );
}
