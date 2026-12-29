"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./how-it-works.module.css";

const POSE = [
  "/mascot/66f80696669d35029055fa6a661b896a.png",
  "/mascot/5146e750da0c0771f7066e8426234894.png",
  "/mascot/dd67612001c5ba4f4f0f19b3018cb034.png",
  "/mascot/dab6f7dffa023fb80e90935c77a3d567.png",
] as const;

const STEPS = [
  [
    "Share the brief under NDA",
    "We sign an NDA before receiving your client details.",
    "NDA signed",
  ],
  [
    "Receive a fixed quote",
    "We provide a fixed quote for the approved project scope.",
    "Quote approved",
  ],
  [
    "Build, test and review",
    "Your team receives a staging link and a weekly progress update. Every build is tested by our QA testers before delivery.",
    "QA tested",
  ],
  [
    "Launch and hand over",
    "We deliver the completed work with source code, documentation and IP handover. Post-launch support is available under a separate maintenance agreement.",
    "Handed over",
  ],
] as const;

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const timersRef = useRef<number[]>([]);
  const [state, setState] = useState({ at: 0, max: 0 });
  const [visible, setVisible] = useState(false);

  const stop = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const go = useCallback(
    (index: number) => {
      if (index === state.at) return;
      stop();
      setState((current) => ({
        at: index,
        max: Math.max(current.max, index),
      }));
    },
    [state.at, stop]
  );

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let observer: IntersectionObserver | null = null;

    const start = () => {
      setVisible(true);
      if (reduced) {
        setState({ at: 3, max: 3 });
        return;
      }
      timersRef.current = [1, 2, 3].map((index) =>
        window.setTimeout(
          () => setState({ at: index, max: index }),
          index * 2200
        )
      );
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
  }, []);

  const steps = STEPS.map((step, index) => {
    const on = index <= state.max;
    return {
      num: `Step 0${index + 1}`,
      title: step[0],
      body: step[1],
      done: step[2],
      on,
      dot: on ? "#BC8A36" : "#FFFFFF",
      ring: index === state.at ? styles.pulse : "",
      op: on ? 1 : 0.45,
      mark: on ? `✓ ${step[2]}` : "Up next",
      ink: on ? "#17693F" : "#6B6F76",
      pick: () => go(index),
    };
  });

  const [s0, s1, s2, s3] = steps;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
    >
      <div className={styles.desktop}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <span
              style={{
                display: "inline-block",
                border: "1px solid #E4D6B8",
                background: "#EFEAE0",
                borderRadius: 99,
                padding: "5px 14px",
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: ".14em",
                color: "#7A5618",
              }}
            >
              HOW IT WORKS
            </span>
            <h2
              style={{
                margin: "10px 0 0",
                fontSize: 40,
                lineHeight: 1.15,
                fontWeight: 800,
                letterSpacing: "-.03em",
              }}
            >
              Four Steps From Client Brief to Production
            </h2>
            <p
              style={{
                margin: "8px 0 0",
                fontSize: 15,
                color: "#4B5058",
              }}
            >
              A clear, predictable delivery workflow built around agency
              needs. We respond within 24 hours.
            </p>
          </div>

          <div
            style={{
              position: "relative",
              height: 138,
              marginBottom: 22,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "12.5%",
                right: "12.5%",
                bottom: 5,
                height: 4,
                borderRadius: 4,
                background: "#E2DACA",
              }}
            >
              <div
                style={{
                  width: `${(state.max / 3) * 100}%`,
                  height: 4,
                  borderRadius: 4,
                  background: "#BC8A36",
                  transition: "width .8s",
                }}
              />
            </div>

            {[s0, s1, s2, s3].map((step, index) => (
              <span
                key={step.num}
                className={step.ring}
                style={{
                  position: "absolute",
                  left: `${12.5 + index * 25}%`,
                  bottom: 0,
                  marginLeft: -7,
                  width: 14,
                  height: 14,
                  boxSizing: "border-box",
                  borderRadius: 14,
                  border: "3px solid #BC8A36",
                  background: step.dot,
                }}
              />
            ))}

            <div
              className={styles.walk}
              style={{
                position: "absolute",
                left: `${state.at * 25 + 12.5}%`,
                top: 14,
                width: 110,
                height: 112,
                marginLeft: -55,
              }}
            >
              <img
                className={styles.bob}
                src={POSE[state.at]}
                alt="BBS mascot moving the project to the current step"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,minmax(0,1fr))",
            }}
          >
            <div
              className={styles.step}
              tabIndex={0}
              onMouseEnter={s0.pick}
              onFocus={s0.pick}
              onClick={s0.pick}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "0 18px",
                minWidth: 0,
              }}
            >
              <div
                className={styles.paper}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 250,
                  height: 188,
                  boxSizing: "border-box",
                  padding: 13,
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                  textAlign: "left",
                  background: "#FFFFFF",
                  border: "1px solid #EADFC9",
                  borderRadius: 14,
                  transform: "rotate(-2.5deg)",
                  boxShadow:
                    "0 18px 30px -22px rgba(60,45,15,.4)",
                  opacity: s0.op,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 800 }}>
                  Non-disclosure agreement
                </span>
                <span
                  style={{
                    display: "block",
                    width: "92%",
                    height: 7,
                    borderRadius: 4,
                    background: "#EAE4D6",
                  }}
                />
                <span
                  style={{
                    display: "block",
                    width: "100%",
                    height: 7,
                    borderRadius: 4,
                    background: "#EAE4D6",
                  }}
                />
                <span
                  style={{
                    display: "block",
                    width: "70%",
                    height: 7,
                    borderRadius: 4,
                    background: "#EAE4D6",
                  }}
                />
                <svg
                  aria-hidden="true"
                  width="120"
                  height="40"
                  viewBox="0 0 120 40"
                  fill="none"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{
                    marginTop: "auto",
                    borderBottom: "1px solid #CFC6B2",
                  }}
                >
                  {s0.on && (
                    <path
                      className={styles.sign}
                      d="M6 30C14 8 22 6 20 20s8 8 14-4c2 16 8 14 16 2s6 18 18 6 10-4 16-2 12-6 22-8"
                    />
                  )}
                </svg>
                {s0.on && (
                  <span
                    className={styles.stamp}
                    style={{
                      position: "absolute",
                      right: 14,
                      bottom: 12,
                      padding: "5px 10px",
                      border: "2px solid #17693F",
                      borderRadius: 8,
                      color: "#17693F",
                      fontSize: 12,
                      fontWeight: 800,
                      transform: "rotate(-8deg)",
                      background: "rgba(255,255,255,.9)",
                    }}
                  >
                    ✓ Signed
                  </span>
                )}
              </div>
              <StepText step={s0} />
            </div>

            <div
              className={styles.step}
              tabIndex={0}
              onMouseEnter={s1.pick}
              onFocus={s1.pick}
              onClick={s1.pick}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "0 18px",
                minWidth: 0,
              }}
            >
              <div
                className={styles.paper}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 250,
                  height: 188,
                  boxSizing: "border-box",
                  padding: 13,
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                  textAlign: "left",
                  background: "#FFFFFF",
                  border: "1px solid #EADFC9",
                  borderRadius: 14,
                  transform: "rotate(1.8deg)",
                  boxShadow:
                    "0 18px 30px -22px rgba(60,45,15,.4)",
                  opacity: s1.op,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 800 }}>
                  Project quote
                </span>
                {[52, 40, 58].map((width) => (
                  <span
                    key={width}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        display: "block",
                        width: `${width}%`,
                        height: 7,
                        borderRadius: 4,
                        background: "#EAE4D6",
                      }}
                    />
                    <span
                      style={{
                        display: "block",
                        width: 34,
                        height: 7,
                        borderRadius: 4,
                        background: "#D9CFB8",
                      }}
                    />
                  </span>
                ))}
                <span
                  style={{
                    marginTop: "auto",
                    borderTop: "2px dashed #D9CFB8",
                    paddingTop: 10,
                    fontSize: 15,
                    fontWeight: 800,
                  }}
                >
                  Fixed price
                </span>
                {s1.on && (
                  <span
                    className={styles.stamp}
                    style={{
                      position: "absolute",
                      right: 14,
                      bottom: 12,
                      padding: "5px 10px",
                      border: "2px solid #17693F",
                      borderRadius: 8,
                      color: "#17693F",
                      fontSize: 12,
                      fontWeight: 800,
                      transform: "rotate(-8deg)",
                      background: "rgba(255,255,255,.9)",
                    }}
                  >
                    ✓ Approved
                  </span>
                )}
              </div>
              <StepText step={s1} />
            </div>

            <div
              className={styles.step}
              tabIndex={0}
              onMouseEnter={s2.pick}
              onFocus={s2.pick}
              onClick={s2.pick}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "0 18px",
                minWidth: 0,
              }}
            >
              <div
                className={styles.paper}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 250,
                  height: 188,
                  boxSizing: "border-box",
                  padding: 13,
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                  textAlign: "left",
                  background: "#FFFFFF",
                  border: "1px solid #EADFC9",
                  borderRadius: 14,
                  transform: "rotate(-1.5deg)",
                  boxShadow:
                    "0 18px 30px -22px rgba(60,45,15,.4)",
                  opacity: s2.op,
                }}
              >
                <span
                  style={{
                    display: "flex",
                    gap: 5,
                    alignItems: "center",
                  }}
                >
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 8,
                        background: "#D8D0C0",
                      }}
                    />
                  ))}
                  <span
                    style={{
                      marginLeft: 6,
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#55595F",
                    }}
                  >
                    Staging link
                  </span>
                </span>
                <span
                  style={{
                    height: 8,
                    borderRadius: 5,
                    background: "#EAE4D6",
                    overflow: "hidden",
                  }}
                >
                  {s2.on && (
                    <span
                      className={styles.grow}
                      style={{
                        display: "block",
                        width: "100%",
                        height: 8,
                        background: "#BC8A36",
                      }}
                    />
                  )}
                </span>
                {s2.on && (
                  <>
                    {[
                      ["Weekly update", "Sent", 0.25],
                      ["QA testing", "Passed", 0.5],
                      ["Your review", "Done", 0.75],
                    ].map(([label, status, delay]) => (
                      <span
                        key={label}
                        className={styles.in}
                        style={{
                          animationDelay: `${delay}s`,
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: 12,
                          fontWeight: 700,
                          padding: "6px 9px",
                          borderRadius: 8,
                          background: "#F8F5EE",
                        }}
                      >
                        {label}
                        <span style={{ color: "#17693F" }}>{status}</span>
                      </span>
                    ))}
                  </>
                )}
              </div>
              <StepText step={s2} />
            </div>

            <div
              className={styles.step}
              tabIndex={0}
              onMouseEnter={s3.pick}
              onFocus={s3.pick}
              onClick={s3.pick}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "0 18px",
                minWidth: 0,
              }}
            >
              <div
                className={styles.paper}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 250,
                  height: 188,
                  boxSizing: "border-box",
                  padding: 13,
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                  textAlign: "left",
                  background: "#FFFFFF",
                  border: "1px solid #EADFC9",
                  borderRadius: 14,
                  transform: "rotate(2.2deg)",
                  boxShadow:
                    "0 18px 30px -22px rgba(60,45,15,.4)",
                  opacity: s3.op,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 800 }}>
                  Handover package
                </span>
                {s3.on &&
                  [
                    "Source code",
                    "Documentation",
                    "IP handover",
                  ].map((label, index) => (
                    <span
                      key={label}
                      className={styles.in}
                      style={{
                        animationDelay: `${(index + 1) * 0.25}s`,
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 12,
                        fontWeight: 700,
                        padding: "6px 9px",
                        borderRadius: 8,
                        background: "#F8F5EE",
                      }}
                    >
                      {label}
                      <span style={{ color: "#17693F" }}>✓</span>
                    </span>
                  ))}
                <span
                  style={{
                    marginTop: "auto",
                    fontSize: 11,
                    color: "#6B6F76",
                    border: "1px dashed #CFC6B2",
                    borderRadius: 8,
                    padding: "5px 9px",
                  }}
                >
                  Maintenance: separate agreement
                </span>
              </div>
              <StepText step={s3} />
            </div>
          </div>

          <div style={{ marginTop: 8 }}>
            <Link
              href="/how-we-partner"
              style={{
                minHeight: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Learn more about our partnership workflow →
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.mobile}>
        <div>
          <span
            style={{
              display: "inline-block",
              border: "1px solid #E4D6B8",
              background: "#EFEAE0",
              borderRadius: 99,
              padding: "5px 14px",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: ".14em",
              color: "#7A5618",
            }}
          >
            HOW IT WORKS
          </span>
        </div>
        <h2
          style={{
            margin: "10px 0 0",
            fontSize: 25,
            lineHeight: 1.15,
            fontWeight: 800,
            letterSpacing: "-.02em",
          }}
        >
          Four Steps From Client Brief to Production
        </h2>
        <p
          style={{
            margin: "8px 0 12px",
            fontSize: 12.5,
            lineHeight: 1.45,
            color: "#4B5058",
          }}
        >
          A clear, predictable delivery workflow built around agency needs.
          We respond within 24 hours.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "52px minmax(0,1fr)",
            gap: 8,
            textAlign: "left",
          }}
        >
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: 24,
                top: 69,
                height: 438,
                width: 4,
                borderRadius: 4,
                background: "#E2DACA",
              }}
            >
              <div
                style={{
                  width: 4,
                  height: `${state.max * 146}px`,
                  background: "#BC8A36",
                  transition: "height .8s",
                }}
              />
            </div>
            <div
              className={styles.walk}
              style={{
                position: "absolute",
                left: 0,
                top: `${state.at * 146}px`,
                width: 52,
                height: 138,
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                className={styles.bob}
                src={POSE[state.at]}
                alt="BBS mascot at the current step"
                style={{
                  width: 52,
                  height: 70,
                  objectFit: "contain",
                  background: "#F4F2ED",
                }}
              />
            </div>
          </div>

          <div>
            {[s0, s1, s2, s3].map((step) => (
              <div
                key={step.num}
                tabIndex={0}
                onClick={step.pick}
                onFocus={step.pick}
                style={{
                  height: 146,
                  boxSizing: "border-box",
                  paddingBottom: 8,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    boxSizing: "border-box",
                    background: "#FFFFFF",
                    border: "1px solid #EADFC9",
                    borderRadius: 16,
                    padding: "9px 12px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 4,
                    boxShadow:
                      "0 14px 24px -20px rgba(60,45,15,.4)",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 11,
                      fontWeight: 800,
                      color: "#8A6420",
                    }}
                  >
                    {step.num}
                    <span style={{ color: step.ink }}>{step.mark}</span>
                  </span>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: 15,
                      lineHeight: 1.25,
                      fontWeight: 800,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 11.5,
                      lineHeight: 1.4,
                      color: "#4B5058",
                    }}
                  >
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "auto" }}>
          <Link
            href="/how-we-partner"
            style={{
              minHeight: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Learn about our partnership workflow →
          </Link>
        </div>
      </div>
    </section>
  );
}

function StepText({
  step,
}: {
  step: {
    num: string;
    title: string;
    body: string;
  };
}) {
  return (
    <>
      <span
        style={{
          marginTop: 20,
          fontSize: 12,
          fontWeight: 800,
          color: "#8A6420",
        }}
      >
        {step.num}
      </span>
      <h3
        style={{
          margin: "5px 0 7px",
          fontSize: 18,
          lineHeight: 1.3,
          fontWeight: 800,
        }}
      >
        {step.title}
      </h3>
      <p
        style={{
          margin: 0,
          fontSize: 13.5,
          lineHeight: 1.55,
          color: "#4B5058",
        }}
      >
        {step.body}
      </p>
    </>
  );
}
