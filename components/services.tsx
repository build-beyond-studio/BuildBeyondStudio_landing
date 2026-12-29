"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./services.module.css";

const SERVICES = [
  {
    title: "White-Label Web & Web App Development",
    desc: "Custom websites, web portals and SaaS applications engineered on modern stacks under your agency's brand.",
    href: "/services/website-development",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  },
  {
    title: "E-commerce & Headless Stores",
    desc: "Fast, custom online stores built on Shopify, WooCommerce or headless architectures designed to convert.",
    href: "/services/online-store-development",
    icon: "M5 8h14v13H5z M9 8V6a3 3 0 0 1 6 0v2",
  },
  {
    title: "Tracking & Conversion Setup",
    desc: "Accurate server-side GA4, Google Tag Manager, Meta Pixel and ad conversion tracking fully tested and verified.",
    href: "/services/tracking-conversion-setup",
    icon: "M4 4v16h16 M9 16v-5 M13 16V8 M17 16v-3",
  },
  {
    title: "Dedicated Development Pod",
    desc: "A managed, sprint-aligned developer pod dedicated to your ongoing client deliverables and high-volume needs.",
    href: "/services/dedicated-development-pod",
    icon: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21c0-4 3-6 7-6s7 2 7 6 M16 4a4 4 0 0 1 0 7 M18 15c3 1 4 3 4 6",
  },
  {
    title: "Website & App Maintenance",
    desc: "Proactive security patching, bug fixes, updates and infrastructure maintenance to keep client sites running smoothly.",
    href: "/services/website-app-maintenance",
    icon: "M15 5a5 5 0 0 0-6 6l-6 6 4 4 6-6a5 5 0 0 0 6-6l-3 3-4-4z",
  },
] as const;

const glow = (event: React.PointerEvent<HTMLDivElement | HTMLAnchorElement>) => {
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  element.style.setProperty(
    "--x",
    `${((event.clientX - rect.left) / rect.width) * 100}%`
  );
  element.style.setProperty(
    "--y",
    `${((event.clientY - rect.top) / rect.height) * 100}%`
  );
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
    >
      <div className={styles.desktop}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 32,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: ".14em",
                  color: "#8A6420",
                }}
              >
                WHAT BBS DELIVERS
              </div>
              <h2
                style={{
                  margin: "8px 0 0",
                  fontSize: 42,
                  lineHeight: 1.1,
                  fontWeight: 800,
                  letterSpacing: "-.03em",
                }}
              >
                Five core engineering services
                <span style={{ color: "#BC8A36" }}>.</span>
              </h2>
            </div>
            <p
              style={{
                margin: 0,
                maxWidth: 400,
                textAlign: "right",
                fontSize: 14,
                lineHeight: 1.55,
                color: "#55595F",
              }}
            >
              Every build, store, tracking setup and update delivered under your
              agency&apos;s brand at fixed partner pricing.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12,minmax(0,1fr))",
              gridTemplateRows: "244px 292px",
              gap: 16,
              marginTop: 22,
            }}
          >
            <div
              className={styles.tile}
              onPointerMove={glow}
              style={{
                boxSizing: "border-box",
                borderRadius: 24,
                border: "1px solid #0F0E0C",
                background: "#0F0E0C",
                padding: 20,
                minWidth: 0,
                gridColumn: "span 7",
                display: "flex",
                gap: 24,
                color: "#FFFFFF",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#BC8A36",
                    color: "#0A0A0A",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={SERVICES[0].icon} />
                  </svg>
                </span>
                <h3
                  style={{
                    margin: 0,
                    fontSize: 19,
                    lineHeight: 1.25,
                    fontWeight: 800,
                  }}
                >
                  {SERVICES[0].title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    color: "#D6D2C8",
                  }}
                >
                  {SERVICES[0].desc}
                </p>
                <Link
                  href={SERVICES[0].href}
                  style={{
                    marginTop: "auto",
                    fontSize: 14,
                    fontWeight: 700,
                    textDecoration: "none",
                    color: "#E5C07A",
                  }}
                >
                  Explore service <span className={styles.arrow}>→</span>
                </Link>
              </div>
              <div
                aria-hidden="true"
                style={{
                  position: "relative",
                  width: 280,
                  flex: "none",
                  alignSelf: "stretch",
                }}
              >
                <div
                  className={styles.visual}
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 14,
                    bottom: -24,
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      boxSizing: "border-box",
                      borderRadius: "16px 16px 0 0",
                      background: "#FFFFFF",
                      padding: 14,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      color: "#0A0A0A",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        padding: "5px 10px",
                        borderRadius: 8,
                        background: "#F4F2ED",
                      }}
                    >
                      youragency.com/client
                    </span>
                    <span
                      style={{
                        display: "block",
                        width: "70%",
                        height: 8,
                        borderRadius: 5,
                        background: "#0A0A0A",
                      }}
                    />
                    <span
                      style={{
                        display: "block",
                        width: "90%",
                        height: 8,
                        borderRadius: 5,
                        background: "#E9E3D6",
                      }}
                    />
                    <span
                      style={{
                        display: "block",
                        width: "55%",
                        height: 8,
                        borderRadius: 5,
                        background: "#E9E3D6",
                      }}
                    />
                    <span
                      style={{
                        alignSelf: "flex-start",
                        width: 80,
                        height: 22,
                        borderRadius: 7,
                        background: "#BC8A36",
                      }}
                    />
                  </div>
                </div>
                <img
                  className={styles.bob}
                  src="/mascot/dd67612001c5ba4f4f0f19b3018cb034.png"
                  alt=""
                  style={{
                    position: "absolute",
                    right: -6,
                    bottom: -14,
                    height: 128,
                  }}
                />
              </div>
            </div>

            <div
              className={styles.tile}
              onPointerMove={glow}
              style={{
                boxSizing: "border-box",
                borderRadius: 24,
                border: "1px solid #EDE6D8",
                background: "#FFFFFF",
                padding: 20,
                minWidth: 0,
                gridColumn: "span 5",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                aria-hidden="true"
                className={styles.visual}
                style={{
                  display: "flex",
                  gap: 10,
                  marginTop: 2,
                }}
              >
                {[
                  "M3 17v-6l5 1 3-4 4 5 6 2v4H3z",
                  "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10 M9 8V3h6v5 M9 16v5h6v-5",
                  "M8 3L3 7l3 4 2-1v11h8V10l2 1 3-4-5-4-4 3z",
                ].map((path) => (
                  <span
                    key={path}
                    style={{
                      flex: 1,
                      height: 64,
                      borderRadius: 14,
                      background: "#FBF5E9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#8A6420",
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="34"
                      height="34"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={path} />
                    </svg>
                  </span>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#FBF5E9",
                    color: "#8A6420",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={SERVICES[1].icon} />
                  </svg>
                </span>
                <h3
                  style={{
                    margin: 0,
                    fontSize: 19,
                    fontWeight: 800,
                  }}
                >
                  {SERVICES[1].title}
                </h3>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 13.5,
                  lineHeight: 1.5,
                  color: "#55595F",
                }}
              >
                {SERVICES[1].desc}
              </p>
              <Link
                href={SERVICES[1].href}
                style={{
                  marginTop: "auto",
                  fontSize: 14,
                  fontWeight: 700,
                  textDecoration: "none",
                  color: "#8A6420",
                }}
              >
                Explore service <span className={styles.arrow}>→</span>
              </Link>
            </div>

            {[2, 3, 4].map((index) => (
              <div
                key={SERVICES[index].href}
                className={styles.tile}
                onPointerMove={glow}
                style={{
                  boxSizing: "border-box",
                  borderRadius: 24,
                  border: "1px solid #EDE6D8",
                  background: "#FFFFFF",
                  padding: 20,
                  minWidth: 0,
                  gridColumn: "span 4",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      flex: "none",
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#FBF5E9",
                      color: "#8A6420",
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={SERVICES[index].icon} />
                    </svg>
                  </span>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: 17,
                      fontWeight: 800,
                    }}
                  >
                    {SERVICES[index].title}
                  </h3>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13.5,
                    lineHeight: 1.5,
                    color: "#55595F",
                  }}
                >
                  {SERVICES[index].desc}
                </p>
                <div>
                  <div
                    className={styles.visual}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    {index === 2 &&
                      ["GA4", "Google Tag Manager", "Meta Pixel"].map(
                        (label) => (
                          <span
                            key={label}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              gap: 10,
                              padding: "8px 12px",
                              borderRadius: 10,
                              border: "1px solid #EFE7D6",
                              background: "#FBF9F4",
                              color: "#2F3238",
                              fontSize: 12.5,
                              fontWeight: 700,
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span>{label}</span>
                            <span style={{ color: "#17693F" }}>✓</span>
                          </span>
                        )
                      )}
                    {index === 3 &&
                      [
                        ["Checkout page", "Shipped", "#17693F"],
                        ["Client dashboard", "Building", "#8A6420"],
                        ["Lead form", "Next", "#6B6F76"],
                      ].map(([label, status, color]) => (
                        <span
                          key={label}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 10,
                            padding: "8px 12px",
                            borderRadius: 10,
                            border: "1px solid #EFE7D6",
                            background: "#FBF9F4",
                            color: "#2F3238",
                            fontSize: 12.5,
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                          }}
                        >
                          <span>{label}</span>
                          <span style={{ color }}>
                            {status === "Building" && (
                              <span className={styles.live} />
                            )}
                            {status}
                          </span>
                        </span>
                      ))}
                    {index === 4 &&
                      [
                        "Security patched",
                        "Bugs fixed",
                        "Updates installed",
                      ].map((label) => (
                        <span
                          key={label}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 10,
                            padding: "8px 12px",
                            borderRadius: 10,
                            border: "1px solid #EFE7D6",
                            background: "#FBF9F4",
                            color: "#2F3238",
                            fontSize: 12.5,
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                          }}
                        >
                          <span>{label}</span>
                          <span style={{ color: "#17693F" }}>✓</span>
                        </span>
                      ))}
                  </div>
                </div>
                <Link
                  href={SERVICES[index].href}
                  style={{
                    marginTop: "auto",
                    fontSize: 14,
                    fontWeight: 700,
                    textDecoration: "none",
                    color: "#8A6420",
                  }}
                >
                  Explore service <span className={styles.arrow}>→</span>
                </Link>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              marginTop: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  marginRight: 6,
                }}
              >
                Need more technical capabilities?
              </span>
              {["AI chatbots", "Custom software", "UI/UX", "DevOps"].map(
                (capability) => (
                  <span
                    key={capability}
                    style={{
                      padding: "6px 12px",
                      border: "1px solid #E4D9C0",
                      borderRadius: 99,
                      fontSize: 12,
                      fontWeight: 500,
                    }}
                  >
                    {capability}
                  </span>
                )
              )}
            </div>
            <Link
              href="/services"
              style={{
                minHeight: 44,
                display: "flex",
                alignItems: "center",
                fontSize: 15,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              See all services and additional capabilities →
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.mobile}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: ".14em",
            color: "#8A6420",
          }}
        >
          WHAT BBS DELIVERS
        </div>
        <h2
          style={{
            margin: "6px 0 4px",
            fontSize: 26,
            lineHeight: 1.12,
            fontWeight: 800,
            letterSpacing: "-.03em",
          }}
        >
          Five core engineering services
          <span style={{ color: "#BC8A36" }}>.</span>
        </h2>
        <p
          style={{
            margin: "0 0 10px",
            fontSize: 12,
            lineHeight: 1.4,
            color: "#55595F",
          }}
        >
          Every build, store, tracking setup and update delivered under your
          agency&apos;s brand at fixed partner pricing.
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {SERVICES.map((service, index) => (
            <Link
              key={service.href}
              href={service.href}
              className={styles.tile}
              onPointerMove={glow}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 5,
                height: 112,
                boxSizing: "border-box",
                padding: "8px 12px",
                borderRadius: 18,
                border:
                  index === 0
                    ? "1px solid #0F0E0C"
                    : "1px solid #EDE6D8",
                background: index === 0 ? "#0F0E0C" : "#FFFFFF",
                color: index === 0 ? "#FFFFFF" : "#0A0A0A",
                textDecoration: "none",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: 32,
                    height: 32,
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                      index === 0 ? "#BC8A36" : "#FBF5E9",
                    color: index === 0 ? "#0A0A0A" : "#8A6420",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={service.icon} />
                  </svg>
                </span>
                <span
                  style={{
                    flex: 1,
                    fontSize: 13.5,
                    fontWeight: 800,
                    lineHeight: 1.2,
                  }}
                >
                  {service.title}
                </span>
                <span
                  aria-hidden="true"
                  className={styles.arrow}
                  style={{
                    color: "#BC8A36",
                    fontWeight: 800,
                  }}
                >
                  →
                </span>
              </span>
              <span
                style={{
                  fontSize: 11.5,
                  lineHeight: 1.38,
                  color: index === 0 ? "#D6D2C8" : "#55595F",
                }}
              >
                {service.desc}
              </span>
            </Link>
          ))}
        </div>
        <Link
          href="/services"
          style={{
            marginTop: "auto",
            minHeight: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          See all services and capabilities →
        </Link>
      </div>
    </section>
  );
}
