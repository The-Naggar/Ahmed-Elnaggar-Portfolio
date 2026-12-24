import { useState, useRef } from "react";
import {
  DESTINATIONS,
  OVERVIEW_DATA,
  PROJECTS_DATA,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  RESUME_DATA,
  type DestinationId,
} from "../data/portfolioData";
import { useSceneStore } from "../utils/useSceneStore";
import { shishSound } from "../utils/audio";
import MobileShishCard from "./MobileShishCard";
import MobileFastTravelSheet from "./MobileFastTravelSheet";

interface MobilePortfolioProps {
  isSmallTouchPhone: boolean;
  onLaunch3D: () => void;
}

const SKY_STARS = [
  { x: 9, y: 11, s: 1.5, d: 0 },
  { x: 22, y: 6, s: 1.5, d: 1.1 },
  { x: 36, y: 15, s: 1.5, d: 2.3 },
  { x: 52, y: 8, s: 1.5, d: 0.6 },
  { x: 67, y: 13, s: 1.8, d: 1.8 },
  { x: 82, y: 7, s: 1.5, d: 2.9 },
  { x: 91, y: 16, s: 1.5, d: 0.4 },
  { x: 15, y: 26, s: 1.5, d: 2.1 },
  { x: 43, y: 23, s: 1.5, d: 0.9 },
  { x: 75, y: 25, s: 1.5, d: 1.4 },
];

export default function MobilePortfolio({
  isSmallTouchPhone,
  onLaunch3D,
}: MobilePortfolioProps) {
  const currentScene = useSceneStore((s) => s.currentScene);
  const setCurrentScene = useSceneStore((s) => s.setCurrentScene);
  const soundEnabled = useSceneStore((s) => s.soundEnabled);
  const setSoundEnabled = useSceneStore((s) => s.setSoundEnabled);

  const activeDest: DestinationId =
    currentScene === "river" ? "overview" : currentScene;

  const [mapSheetOpen, setMapSheetOpen] = useState(false);
  const [confirm3DOpen, setConfirm3DOpen] = useState(false);

  const [openCards, setOpenCards] = useState<Record<string, boolean>>({
    "overview-bio": true,
    "overview-edu": false,
    "overview-contact": false,
    "systolic-asic": true,
    "full-stack": true,
    ogtech: true,
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  const selectDestination = (dest: DestinationId) => {
    setCurrentScene(dest);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const toggleCard = (id: string) => {
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setGroupOpen = (ids: string[], open: boolean) => {
    setOpenCards((prev) => {
      const next = { ...prev };
      ids.forEach((id) => {
        next[id] = open;
      });
      return next;
    });
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    shishSound.setEnabled(next);
    if (next) {
      shishSound.unlock();
      shishSound.playOpen();
    }
  };

  const handle3DClick = () => {
    if (isSmallTouchPhone) {
      setConfirm3DOpen(true);
    } else {
      onLaunch3D();
    }
  };

  const activeMeta =
    DESTINATIONS.find((d) => d.id === activeDest) ?? DESTINATIONS[0];

  const sectionCardIds: Record<DestinationId, string[]> = {
    overview: ["overview-bio", "overview-edu", "overview-contact"],
    projects: PROJECTS_DATA.map((p) => p.id),
    skills: SKILLS_DATA.map((s) => s.id),
    experience: EXPERIENCE_DATA.map((e) => e.id),
    tower: [],
  };

  const currentIds = sectionCardIds[activeDest];
  const allCurrentOpen =
    currentIds.length > 0 && currentIds.every((id) => Boolean(openCards[id]));

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        background:
          "radial-gradient(ellipse at 86% 6%, rgba(157, 180, 200, 0.1) 0%, rgba(5, 8, 15, 0.98) 46%, #05080f 100%)",
        color: "#f2ece1",
        overflow: "hidden",
      }}
    >
      {/* Subtle Nocturnal Moonlight Sky Layer */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-60px",
            right: "-40px",
            width: "240px",
            height: "240px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(216, 230, 248, 0.14) 0%, rgba(157, 180, 200, 0.05) 44%, transparent 72%)",
          }}
        />
        {SKY_STARS.map((star, idx) => (
          <span
            key={idx}
            style={{
              position: "absolute",
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.s}px`,
              height: `${star.s}px`,
              borderRadius: "50%",
              backgroundColor: "#d8e6f8",
              animation: `starTwinkle ${3.6 + (idx % 3)}s ease-in-out ${star.d}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Top Editorial Monograph Header */}
      <header
        style={{
          position: "relative",
          zIndex: 20,
          flexShrink: 0,
          paddingTop: "max(12px, env(safe-area-inset-top))",
          paddingLeft: "max(16px, env(safe-area-inset-left))",
          paddingRight: "max(16px, env(safe-area-inset-right))",
          paddingBottom: "10px",
          background: "rgba(5, 8, 15, 0.84)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(201, 169, 110, 0.2)",
        }}
      >
        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "21px",
                fontWeight: 500,
                color: "#f2ece1",
                letterSpacing: "0.02em",
                lineHeight: 1.1,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Ahmed Elnaggar
            </div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "9.5px",
                fontWeight: 500,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#c9a96e",
                marginTop: "2px",
              }}
            >
              Cairo · The Nile at Midnight
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={soundEnabled ? "Mute shutter sound" : "Enable shutter sound"}
              aria-pressed={soundEnabled}
              className="cairo-hud-btn"
              style={{
                minWidth: "42px",
                minHeight: "42px",
                color: soundEnabled ? "#e5cfa0" : "#6e685f",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {soundEnabled ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMapSheetOpen(true)}
              aria-label="Open Chart of the Nile"
              className="cairo-hud-btn"
              style={{
                minHeight: "42px",
                padding: "0 12px",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5">
                <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
                <line x1="8" y1="2" x2="8" y2="18" />
                <line x1="16" y1="6" x2="16" y2="22" />
              </svg>
              <span>Chart</span>
            </button>

            <button
              type="button"
              onClick={handle3DClick}
              aria-label="Launch 3D Voyage"
              className="cairo-hud-btn"
              style={{
                minWidth: "42px",
                minHeight: "42px",
                padding: "0 10px",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "0.16em",
                color: "#a69f93",
              }}
            >
              3D
            </button>
          </div>
        </div>
      </header>

      {/* Main Scrollable Monograph Stage */}
      <main
        ref={scrollRef}
        className="nile-scroll"
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          paddingLeft: "max(16px, env(safe-area-inset-left))",
          paddingRight: "max(16px, env(safe-area-inset-right))",
          paddingTop: "18px",
          paddingBottom: "28px",
        }}
      >
        <div
          key={activeDest}
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            animation: "fadeSlideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Editorial Section Masthead */}
          <div style={{ marginBottom: "18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "12px",
                marginBottom: "10px",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "34px",
                    fontWeight: 400,
                    color: "rgba(201, 169, 110, 0.32)",
                    lineHeight: 0.9,
                  }}
                >
                  {activeMeta.num}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: "9.5px",
                      fontWeight: 500,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "#c9a96e",
                      marginBottom: "3px",
                    }}
                  >
                    Dock {activeMeta.num} · {activeMeta.category}
                  </div>
                  <h1
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "clamp(1.75rem, 6.5vw, 2.35rem)",
                      fontWeight: 400,
                      color: "#f2ece1",
                      lineHeight: 1.08,
                    }}
                  >
                    {activeMeta.shortLabel}
                  </h1>
                </div>
              </div>

              {currentIds.length > 1 && (
                <button
                  type="button"
                  onClick={() => setGroupOpen(currentIds, !allCurrentOpen)}
                  style={{
                    minHeight: "36px",
                    padding: "4px 2px",
                    background: "transparent",
                    border: "none",
                    borderBottom: "1px solid rgba(201, 169, 110, 0.34)",
                    color: "#a69f93",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "10.5px",
                    fontWeight: 400,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  {allCurrentOpen ? "Collapse All" : "Expand All"}
                </button>
              )}
            </div>

            {/* Brass-Silver Hairline Shimmer Divider with Center Diamond */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  position: "relative",
                  flex: 1,
                  height: "1px",
                  background: "rgba(201, 169, 110, 0.16)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(201, 169, 110, 0.65) 45%, rgba(157, 180, 200, 0.55) 75%, transparent 100%)",
                    animation: "nileShimmer 7s ease-in-out infinite",
                  }}
                />
              </div>
              <span
                aria-hidden="true"
                style={{
                  width: "5px",
                  height: "5px",
                  background: "#c9a96e",
                  transform: "rotate(45deg)",
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  width: "24px",
                  height: "1px",
                  background: "rgba(201, 169, 110, 0.24)",
                }}
              />
            </div>
          </div>

          {/* 01 OVERVIEW */}
          {activeDest === "overview" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div
                className="cairo-corners"
                style={{
                  padding: "18px",
                  borderRadius: "2px",
                  background:
                    "radial-gradient(ellipse at 85% 0%, rgba(157, 180, 200, 0.07) 0%, transparent 58%), linear-gradient(168deg, rgba(14, 19, 28, 0.94) 0%, rgba(7, 10, 16, 0.98) 100%)",
                  border: "1px solid rgba(201, 169, 110, 0.28)",
                }}
              >
                <span className="cairo-corner cairo-corner-tl" aria-hidden="true" />
                <span className="cairo-corner cairo-corner-tr" aria-hidden="true" />
                <span className="cairo-corner cairo-corner-bl" aria-hidden="true" />
                <span className="cairo-corner cairo-corner-br" aria-hidden="true" />

                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "20px",
                    color: "#e5cfa0",
                    lineHeight: 1.35,
                    marginBottom: "10px",
                  }}
                >
                  {OVERVIEW_DATA.tagline}
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "13px",
                    fontWeight: 300,
                    color: "#a69f93",
                    lineHeight: 1.65,
                    marginBottom: "16px",
                  }}
                >
                  Tap any wooden Shish shutter below to open exhibition notes,
                  academics, and direct correspondence.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={() => selectDestination("projects")}
                    className="cairo-hud-btn"
                    style={{
                      minHeight: "44px",
                      padding: "10px 18px",
                      background: "rgba(201, 169, 110, 0.1)",
                      borderColor: "rgba(201, 169, 110, 0.5)",
                      color: "#f2ece1",
                      fontSize: "10.5px",
                      fontWeight: 500,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                    }}
                  >
                    Selected Works →
                  </button>
                  <button
                    type="button"
                    onClick={() => selectDestination("tower")}
                    className="cairo-hud-btn"
                    style={{
                      minHeight: "44px",
                      padding: "10px 16px",
                      color: "#a69f93",
                      fontSize: "10.5px",
                      fontWeight: 500,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                    }}
                  >
                    Curriculum Vitae
                  </button>
                </div>
              </div>

              <MobileShishCard
                title="Who Am I"
                subtitle={`${OVERVIEW_DATA.name} · ${OVERVIEW_DATA.location}`}
                isOpen={Boolean(openCards["overview-bio"])}
                onToggle={() => toggleCard("overview-bio")}
              >
                <p
                  style={{
                    margin: "0 0 8px 0",
                    fontSize: "11px",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#c9a96e",
                  }}
                >
                  {OVERVIEW_DATA.location}
                </p>
                <p style={{ margin: 0 }}>{OVERVIEW_DATA.bio}</p>
              </MobileShishCard>

              <MobileShishCard
                title="Education"
                subtitle={`${OVERVIEW_DATA.education.institution} · ${OVERVIEW_DATA.education.degree}`}
                isOpen={Boolean(openCards["overview-edu"])}
                onToggle={() => toggleCard("overview-edu")}
              >
                <p style={{ margin: "0 0 4px 0", fontWeight: 500, color: "#f2ece1" }}>
                  {OVERVIEW_DATA.education.degree}
                </p>
                <p style={{ margin: "0 0 12px 0", fontSize: "13px", color: "#a69f93" }}>
                  {OVERVIEW_DATA.education.period}
                </p>
                <div
                  style={{
                    borderLeft: "1px solid rgba(201, 169, 110, 0.45)",
                    paddingLeft: "12px",
                  }}
                >
                  <p style={{ margin: "0 0 2px 0", color: "#e5cfa0", fontWeight: 500 }}>
                    {OVERVIEW_DATA.education.honorTitle}
                  </p>
                  <p style={{ margin: 0, fontSize: "13px", color: "#a69f93" }}>
                    {OVERVIEW_DATA.education.honorDetail}
                  </p>
                </div>
              </MobileShishCard>

              <MobileShishCard
                title="Direct Correspondence"
                subtitle="Email, Phone, GitHub & LinkedIn"
                isOpen={Boolean(openCards["overview-contact"])}
                onToggle={() => toggleCard("overview-contact")}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {OVERVIEW_DATA.contacts.map((contact, idx) => (
                    <a
                      key={contact.label}
                      href={contact.href}
                      target={contact.external ? "_blank" : undefined}
                      rel={contact.external ? "noopener noreferrer" : undefined}
                      style={{
                        minHeight: "44px",
                        padding: "10px 4px",
                        borderBottom:
                          idx < OVERVIEW_DATA.contacts.length - 1
                            ? "1px solid rgba(201, 169, 110, 0.16)"
                            : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        color: "#f2ece1",
                        textDecoration: "none",
                        fontSize: "13.5px",
                      }}
                    >
                      <span
                        style={{
                          color: "#c9a96e",
                          fontSize: "10px",
                          fontWeight: 500,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                        }}
                      >
                        {contact.label}
                      </span>
                      <span
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {contact.value}
                      </span>
                    </a>
                  ))}
                </div>
              </MobileShishCard>
            </div>
          )}

          {/* 02 PROJECTS */}
          {activeDest === "projects" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {PROJECTS_DATA.map((project) => (
                <MobileShishCard
                  key={project.id}
                  title={project.title}
                  subtitle={project.subtitle}
                  badge={project.badge}
                  featured={project.featured}
                  isOpen={Boolean(openCards[project.id])}
                  onToggle={() => toggleCard(project.id)}
                >
                  <p style={{ margin: "0 0 14px 0" }}>{project.description}</p>

                  {project.metrics && (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        marginBottom: "14px",
                        borderTop: "1px solid rgba(201, 169, 110, 0.24)",
                        borderBottom: "1px solid rgba(201, 169, 110, 0.24)",
                        background: "rgba(201, 169, 110, 0.03)",
                      }}
                    >
                      {project.metrics.map((m, idx) => (
                        <div
                          key={m.label}
                          style={{
                            padding: "10px 8px",
                            borderRight:
                              idx % 2 === 0
                                ? "1px solid rgba(201, 169, 110, 0.14)"
                                : "none",
                            borderBottom:
                              idx < 2
                                ? "1px solid rgba(201, 169, 110, 0.14)"
                                : "none",
                          }}
                        >
                          <div
                            style={{
                              fontFamily: "'Cormorant Garamond', Georgia, serif",
                              fontSize: "20px",
                              fontWeight: 500,
                              color: "#e5cfa0",
                              lineHeight: 1.15,
                            }}
                          >
                            {m.value}
                          </div>
                          <div
                            style={{
                              fontSize: "9.5px",
                              color: "#a69f93",
                              textTransform: "uppercase",
                              letterSpacing: "0.18em",
                              marginTop: "2px",
                            }}
                          >
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                      marginBottom: "12px",
                    }}
                  >
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        style={{
                          padding: "3px 9px",
                          borderRadius: "2px",
                          fontSize: "11.5px",
                          background: "rgba(201, 169, 110, 0.06)",
                          border: "1px solid rgba(201, 169, 110, 0.24)",
                          color: "#e5cfa0",
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <p
                    style={{
                      margin: "0 0 14px 0",
                      fontSize: "13px",
                      color: "#a69f93",
                    }}
                  >
                    <strong style={{ color: "#f2ece1", fontWeight: 500 }}>
                      Key Result:
                    </strong>{" "}
                    {project.highlight}
                  </p>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      minHeight: "44px",
                      padding: "8px 14px",
                      borderRadius: "2px",
                      background: "rgba(201, 169, 110, 0.08)",
                      border: "1px solid rgba(201, 169, 110, 0.36)",
                      color: "#e5cfa0",
                      textDecoration: "none",
                      fontSize: "10.5px",
                      fontWeight: 500,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                    }}
                  >
                    <span>View Repository</span>
                    <span>↗</span>
                  </a>
                </MobileShishCard>
              ))}
            </div>
          )}

          {/* 03 SKILLS */}
          {activeDest === "skills" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {SKILLS_DATA.map((pillar) => (
                <MobileShishCard
                  key={pillar.id}
                  title={pillar.title}
                  subtitle={pillar.subtitle}
                  isOpen={Boolean(openCards[pillar.id])}
                  onToggle={() => toggleCard(pillar.id)}
                >
                  <p style={{ margin: "0 0 14px 0" }}>{pillar.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                    {pillar.skills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          padding: "4px 10px",
                          background: "rgba(201, 169, 110, 0.06)",
                          border: "1px solid rgba(201, 169, 110, 0.24)",
                          borderRadius: "2px",
                          fontSize: "12px",
                          fontWeight: 400,
                          color: "#e5cfa0",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </MobileShishCard>
              ))}
            </div>
          )}

          {/* 04 EXPERIENCE */}
          {activeDest === "experience" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {EXPERIENCE_DATA.map((exp) => (
                <MobileShishCard
                  key={exp.id}
                  title={exp.role}
                  subtitle={`${exp.org} · ${exp.period}`}
                  isOpen={Boolean(openCards[exp.id])}
                  onToggle={() => toggleCard(exp.id)}
                >
                  <p
                    style={{
                      margin: "0 0 10px 0",
                      fontSize: "10.5px",
                      fontWeight: 500,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#c9a96e",
                    }}
                  >
                    {exp.org} · {exp.period}
                  </p>
                  <p style={{ margin: "0 0 12px 0" }}>{exp.summary}</p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "13px",
                      color: "#a69f93",
                      borderTop: "1px solid rgba(201, 169, 110, 0.18)",
                      paddingTop: "10px",
                    }}
                  >
                    <strong style={{ color: "#e5cfa0", fontWeight: 500 }}>
                      {exp.focusLabel}:
                    </strong>{" "}
                    {exp.focusText}
                  </p>
                </MobileShishCard>
              ))}
            </div>
          )}

          {/* 05 RESUME */}
          {activeDest === "tower" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div
                className="cairo-corners"
                style={{
                  borderRadius: "2px",
                  padding: "16px",
                  background:
                    "linear-gradient(168deg, rgba(14, 19, 28, 0.96) 0%, rgba(7, 10, 16, 0.98) 100%)",
                  border: "1px solid rgba(201, 169, 110, 0.38)",
                  boxShadow: "0 18px 46px rgba(0, 0, 0, 0.72)",
                }}
              >
                <span className="cairo-corner cairo-corner-tl" aria-hidden="true" />
                <span className="cairo-corner cairo-corner-tr" aria-hidden="true" />
                <span className="cairo-corner cairo-corner-bl" aria-hidden="true" />
                <span className="cairo-corner cairo-corner-br" aria-hidden="true" />

                <div
                  style={{
                    borderRadius: "2px",
                    overflow: "hidden",
                    border: "1px solid rgba(201, 169, 110, 0.28)",
                    marginBottom: "14px",
                    background: "#05080f",
                  }}
                >
                  <img
                    src={RESUME_DATA.previewPath}
                    alt="Ahmed Elnaggar Curriculum Vitae Preview"
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                    }}
                  />
                </div>

                <a
                  href={RESUME_DATA.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: "100%",
                    minHeight: "48px",
                    borderRadius: "2px",
                    background: "rgba(201, 169, 110, 0.14)",
                    border: "1px solid rgba(201, 169, 110, 0.56)",
                    color: "#f2ece1",
                    textDecoration: "none",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <span>View Full Curriculum Vitae</span>
                  <span style={{ color: "#e5cfa0" }}>↗</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Architectural Sticky Bottom Dock Strip (top 1.5px brass hairline active indicator) */}
      <nav
        aria-label="Portfolio sections"
        style={{
          position: "relative",
          zIndex: 20,
          flexShrink: 0,
          background: "rgba(5, 8, 15, 0.96)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderTop: "1px solid rgba(201, 169, 110, 0.2)",
          paddingBottom: "max(8px, env(safe-area-inset-bottom))",
          paddingLeft: "max(6px, env(safe-area-inset-left))",
          paddingRight: "max(6px, env(safe-area-inset-right))",
        }}
      >
        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
          }}
        >
          {DESTINATIONS.map((dest) => {
            const isActive = dest.id === activeDest;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => selectDestination(dest.id)}
                aria-current={isActive ? "page" : undefined}
                style={{
                  position: "relative",
                  minHeight: "52px",
                  padding: "8px 2px 6px",
                  background: "transparent",
                  border: "none",
                  borderTop: isActive
                    ? "1.5px solid #c9a96e"
                    : "1.5px solid transparent",
                  marginTop: "-1px",
                  color: isActive ? "#f2ece1" : "#6e685f",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "3px",
                  cursor: "pointer",
                  transition: "color 0.2s ease, border-color 0.2s ease",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: isActive ? "italic" : "normal",
                    fontSize: "14px",
                    fontWeight: 500,
                    lineHeight: 1,
                    color: isActive ? "#e5cfa0" : "#6e685f",
                  }}
                >
                  {dest.num}
                </span>
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "9.5px",
                    fontWeight: isActive ? 500 : 400,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    lineHeight: 1.1,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "100%",
                  }}
                >
                  {dest.id === "experience" ? "Exp" : dest.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <MobileFastTravelSheet
        isOpen={mapSheetOpen}
        activeDestination={activeDest}
        onSelect={selectDestination}
        onClose={() => setMapSheetOpen(false)}
      />

      {confirm3DOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Launch 3D Voyage confirmation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirm3DOpen(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9950,
            background: "rgba(4, 7, 13, 0.86)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            className="cairo-corners"
            style={{
              width: "100%",
              maxWidth: "360px",
              background: "#0b0f18",
              border: "1px solid rgba(201, 169, 110, 0.42)",
              borderRadius: "2px",
              padding: "22px",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <span className="cairo-corner cairo-corner-tl" aria-hidden="true" />
            <span className="cairo-corner cairo-corner-tr" aria-hidden="true" />
            <span className="cairo-corner cairo-corner-bl" aria-hidden="true" />
            <span className="cairo-corner cairo-corner-br" aria-hidden="true" />

            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "24px",
                fontWeight: 500,
                color: "#f2ece1",
                marginBottom: "10px",
              }}
            >
              Launch 3D Voyage?
            </h2>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 300,
                color: "#a69f93",
                lineHeight: 1.6,
                marginBottom: "18px",
              }}
            >
              The interactive WebGL Nile scene loads ~3.6 MB of 3D assets and is
              crafted primarily for desktop &amp; landscape tablets. You can
              return to Mobile View anytime.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                onClick={() => setConfirm3DOpen(false)}
                className="cairo-hud-btn"
                style={{
                  flex: 1,
                  minHeight: "44px",
                  fontSize: "10.5px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#a69f93",
                }}
              >
                Stay Here
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirm3DOpen(false);
                  onLaunch3D();
                }}
                className="cairo-hud-btn"
                style={{
                  flex: 1,
                  minHeight: "44px",
                  background: "rgba(201, 169, 110, 0.14)",
                  borderColor: "rgba(201, 169, 110, 0.56)",
                  fontSize: "10.5px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#f2ece1",
                }}
              >
                Continue 3D
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
