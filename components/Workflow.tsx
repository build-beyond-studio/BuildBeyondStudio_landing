"use client";

import Link from "next/link";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import styles from "./Workflow.module.css";

const IMG = {
  think: "/mascot/cf51e60a8a9d76f430a509f72bdd407e.png",
  point: "/mascot/5146e750da0c0771f7066e8426234894.png",
  cheer: "/mascot/dab6f7dffa023fb80e90935c77a3d567.png",
};

const DATA = [
  [
    "Projects you turn down",
    "You say no to custom builds because you lack developers. That revenue goes to full-service competitors.",
    "Projects you say yes to",
    "Take on custom builds under your own brand, with BBS building behind you. The margin stays yours.",
  ],
  [
    "Freelancers who disappear",
    "Missed deadlines and unreviewed code from unvetted contractors put your client relationship at risk.",
    "A partner who stays",
    "One accountable technical team working silently behind your agency, so your client trust is protected.",
  ],
  [
    "Margins that shrink",
    "A full-time developer is a fixed cost whether or not projects arrive.",
    "Margins you protect",
    "Project-based partner pricing keeps your cost tied to revenue. No project, no build cost.",
  ],
  [
    "Launches that go wrong",
    "A site that fails during a paid campaign hurts your client and your reputation.",
    "Launches that hold",
    "BBS tests, deploys and hands over with documentation, ready for your paid campaign.",
  ],
] as const;

const ICON = [
  "M3 8h18v12H3z M8 8V5h8v3 M3 13h18",
  "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21c0-4 3-6 7-6s7 2 7 6 M17 8l5 5 M22 8l-5 5",
  "M3 3v18h18 M7 9l5 5 3-3 5 6",
  "M12 3l10 18H2z M12 10v5 M12 18v.5",
] as const;

const H = [230, 295, 360, 425] as const;
const HM = [196, 249, 302, 355] as const;
const ROWS = [
  [
    ["Custom web app", "Declined", "Accepted", "App"],
    ["Online store", "Declined", "Accepted", "Store"],
  ],
  [
    ["Deadline", "Missed", "On track", "Date"],
    ["Updates", "No reply", "Shared", "Reply"],
    ["Handover", "Unclear", "Documented", "Docs"],
  ],
  [
    ["Developer salary", "Fixed", "Not needed", "Salary"],
    ["Quiet month", "Still paying", "No build cost", "Month"],
    ["Pricing", "Fixed", "Per project", "Price"],
    ["Cost and revenue", "Apart", "Tied", "Cost"],
  ],
  [
    ["Testing", "Skipped", "Done", "Test"],
    ["Deployment", "Failing", "Live", "Live"],
    ["Paid campaign", "At risk", "Ready", "Ads"],
    ["Documentation", "Missing", "Handed over", "Docs"],
    ["Client trust", "At risk", "Protected", "Trust"],
  ],
] as const;

type FixedState = [boolean, boolean, boolean, boolean];

export default function Workflow() {
  const sectionRef = useRef<HTMLElement>(null);
  const timersRef = useRef<number[]>([]);
  const fixedRef = useRef<FixedState>([false, false, false, false]);
  const [fixed, setFixed] = useState<FixedState>([
    false,
    false,
    false,
    false,
  ]);
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(false);

  const stopTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const fix = useCallback((index: number) => {
    fixedRef.current = fixedRef.current.map((value, i) =>
      value || i === index
    ) as FixedState;
    setFixed(fixedRef.current);
  }, []);

  const go = useCallback(
    (index: number) => {
      if (index === selected) return;
      stopTimers();
      setSelected(index);
      if (!fixedRef.current[index]) {
        fix(index);
      }
    },
    [fix, selected, stopTimers]
  );

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let observer: IntersectionObserver | null = null;

    const start = () => {
      setVisible(true);
      if (reduced) {
        fixedRef.current = [true, true, true, true];
        setFixed(fixedRef.current);
        return;
      }
      [0, 1, 2, 3].forEach((index) => {
        timersRef.current.push(
          window.setTimeout(() => setSelected(index), index * 2800),
          window.setTimeout(
            () => fix(index),
            index * 2800 + 1700
          )
        );
      });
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
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
    };
  }, [fix]);

  const data = DATA[selected];
  const ok = fixed[selected];
  const unlocked = fixed.filter(Boolean).length;
  const steps = DATA.map((item, index) => {
    const solved = fixed[index];
    return {
      title: solved ? item[2] : item[0],
      rows: ROWS[index].map((row) => ({
        label: row[0],
        was: solved ? row[1] : "",
        status: solved ? row[2] : row[1],
        short: row[3],
        mark: solved ? "✓" : "✕",
        ink: solved ? "#17693F" : "#B02E23",
      })),
      mark: solved ? "✓" : "✕",
      ok: solved,
      icon: ICON[index],
      h: H[index],
      hm: HM[index],
      left: index * 25,
      top: solved ? "#D9AE62" : "#E9E3D6",
      front: solved ? "#FFFFFF" : "#FBFAF7",
      side: solved ? "#BC8A36" : "#D8D0C0",
      line: solved ? "#EADFC9" : "#E7E1D4",
      badge: solved ? "#17693F" : "#B02E23",
      pick: () => {
        if (index === selected) {
          stopTimers();
          fix(index);
        } else {
          go(index);
        }
      },
    };
  });

  const mascot =
    !ok
      ? IMG.think
      : unlocked === 4
        ? IMG.cheer
        : IMG.point;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const index = Math.min(
      3,
      Math.max(
        0,
        Math.floor(((event.clientX - rect.left) / rect.width) * 4)
      )
    );
    go(index);
  };

  return (
    <section
      ref={sectionRef}
      id="challenges"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
    >
      <div className={styles.intro}>
        <h2
          style={{
            margin: 0,
            fontSize: 40,
            lineHeight: 1.14,
            fontWeight: 800,
            letterSpacing: "-.025em",
          }}
        >
          You Built a Marketing Agency.
          <br />{" "}
          Don’t Let Technical Bottlenecks
          <br />{" "}
          Cap Your Growth.
        </h2>
        <p
          className={styles.desktopParagraph}
          style={{
            margin: "12px 0 2px",
            maxWidth: 480,
            fontSize: 15,
            lineHeight: 1.55,
            color: "#4B5058",
          }}
        >
          Managing clients and campaigns is your business. When technical
          delivery stumbles, it hurts client trust and cuts into your margins.
        </p>
        <Link
          href="/how-we-partner"
          className={`${styles.link} ${styles.desktopLink}`}
          style={{
            display: "flex",
            alignItems: "center",
            minHeight: 44,
            fontSize: 14,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          See how BBS solves these delivery risks →
        </Link>
      </div>

      <div className={styles.card}>
        <div style={{ opacity: 1, transition: "opacity .4s", minWidth: 0 }}>
          <span
            style={{
              display: "inline-block",
              padding: "4px 10px",
              borderRadius: 99,
              fontSize: 11,
              fontWeight: 800,
              background: "#FCEDEB",
              color: "#B02E23",
            }}
          >
            ✕ The problem
          </span>
          <h3
            style={{
              margin: "8px 0 5px",
              fontSize: 17,
              lineHeight: 1.25,
              fontWeight: 800,
            }}
          >
            {data[0]}
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: 13,
              lineHeight: 1.45,
              color: "#3F434A",
            }}
          >
            {data[1]}
          </p>
        </div>

        <div
          style={{
            opacity: ok ? 1 : 0.32,
            transition: "opacity .4s",
            minWidth: 0,
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "4px 10px",
              borderRadius: 99,
              fontSize: 11,
              fontWeight: 800,
              background: "#E6F4EC",
              color: "#17693F",
            }}
          >
            ✓ With BBS
          </span>
          <h3
            style={{
              margin: "8px 0 5px",
              fontSize: 17,
              lineHeight: 1.25,
              fontWeight: 800,
            }}
          >
            {data[2]}
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: 13,
              lineHeight: 1.45,
              color: "#3F434A",
            }}
          >
            {data[3]}
          </p>
        </div>
      </div>

      <Link
        href="/how-we-partner"
        className={`${styles.link} ${styles.mobileLink}`}
      >
        See how BBS solves these delivery risks →
      </Link>

      <div className={styles.stage} onPointerMove={handlePointerMove}>
        {steps.map((step, index) => (
          <button
            key={DATA[index][0]}
            type="button"
            className={styles.block}
            onClick={() => {
              if (
                window.matchMedia("(max-width: 767px)").matches
              ) {
                step.pick();
              }
            }}
            onFocus={() => {
              if (
                window.matchMedia("(min-width: 768px)").matches
              ) {
                step.pick();
              }
            }}
            onPointerEnter={(event) => {
              if (
                event.pointerType === "mouse" &&
                index !== selected
              ) {
                go(index);
              } else if (
                event.pointerType === "mouse" &&
                index === selected &&
                !fixedRef.current[index]
              ) {
                fix(index);
              }
            }}
            style={
              {
                left: `${step.left}%`,
                "--desktop-h": `${step.h}px`,
                "--mobile-h": `${step.hm}px`,
              } as CSSProperties
            }
          >
            <span
              className={styles.face}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: -18,
                height: 18,
                background: step.top,
                clipPath:
                  "polygon(14px 0,100% 0,calc(100% - 14px) 100%,0 100%)",
              }}
            />
            <span
              className={styles.face}
              style={{
                position: "absolute",
                left: 0,
                right: 14,
                top: 0,
                bottom: 0,
                background: step.front,
                border: `1px solid ${step.line}`,
                boxShadow:
                  "14px 10px 28px -12px rgba(60,45,15,.18)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                padding: 22,
                boxSizing: "border-box",
              }}
            >
              <span
                className={styles.desktopOnly}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flex: "none",
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 9,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    background: step.badge,
                  }}
                >
                  {step.mark}
                </span>
                <svg
                  aria-hidden="true"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#BC8A36"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={step.icon} />
                </svg>
              </span>
              <span
                className={styles.mobileBadge}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 9,
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  background: step.badge,
                }}
              >
                {step.mark}
              </span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  lineHeight: 1.25,
                  flex: "none",
                }}
              >
                {step.title}
              </span>
              <span
                style={{
                  flex: 1,
                  minHeight: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  marginBottom: 14,
                }}
              >
                {step.rows.map((row) => (
                  <span key={row.label} className={styles.rowWrap}>
                    <span className={styles.desktopRow}>
                      <span style={{ color: "#3F434A" }}>{row.label}</span>
                      <span
                        style={{
                          display: "flex",
                          gap: 6,
                          whiteSpace: "nowrap",
                        }}
                      >
                        <span
                          style={{
                            textDecoration: "line-through",
                            color: "#B02E23",
                          }}
                        >
                          {row.was}
                        </span>
                        <span
                          style={{
                            fontWeight: 800,
                            color: row.ink,
                          }}
                        >
                          {row.status}
                        </span>
                      </span>
                    </span>
                    <span className={styles.mobileRow}>
                      <span
                        style={{
                          fontWeight: 800,
                          color: row.ink,
                        }}
                      >
                        {row.mark}
                      </span>
                      <span style={{ flex: 1, color: "#2F3238" }}>
                        {row.short}
                      </span>
                    </span>
                  </span>
                ))}
              </span>
            </span>
            <span
              style={{
                position: "absolute",
                right: 0,
                top: -18,
                bottom: 0,
                width: 14,
                background: step.side,
                clipPath: "polygon(0 18px,100% 0,100% 100%,0 100%)",
              }}
            />
            {step.ok && (
              <span aria-hidden="true">
                <span className={styles.spark} style={{ left: "18%" }} />
                <span
                  className={styles.spark}
                  style={{ left: "50%", animationDelay: ".1s" }}
                />
                <span
                  className={styles.spark}
                  style={{ left: "78%", animationDelay: ".2s" }}
                />
              </span>
            )}
          </button>
        ))}

        <div
          aria-hidden="true"
          className={styles.hop}
          style={
            {
              left: `${selected * 25 + 12.5}%`,
              "--desktop-b": `${H[selected] + 8}px`,
              "--mobile-b": `${HM[selected] + 8}px`,
            } as CSSProperties
          }
        >
          <div
            style={{
              position: "absolute",
              left: "18%",
              right: "18%",
              bottom: -5,
              height: 12,
              borderRadius: "50%",
              background: "rgba(60,40,5,.35)",
              filter: "blur(4px)",
            }}
          />
          <img
            className={styles.bob}
            src={mascot}
            alt=""
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              filter: "drop-shadow(0 8px 8px rgba(80,55,10,.25))",
            }}
          />
        </div>

        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: 26,
            bottom: H[3] + 8,
            opacity: unlocked === 4 ? 1 : 0,
            transition: "opacity .5s",
          }}
        >
          <svg width="34" height="60" viewBox="0 0 34 60">
            <path d="M4 0v60" stroke="#3A2A0C" strokeWidth="3" />
            <path d="M5 3h28l-8 10 8 10H5z" fill="#BC8A36" />
          </svg>
        </div>
      </div>
    </section>
  );
}
