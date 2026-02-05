import { useEffect, useMemo, useState } from "react";
import { getPhaseImage } from "../utils/phaseImage";
import yogaAccent from "../assets/yoga.png";

/**
 * HeroSection Component
 * The main visual and message area with wellness illustration
 */
function HeroSection({ data }) {
  const personaKey = (data.name || "").toLowerCase();

  const derivedPhase = useMemo(() => {
    if (data.cycle_phase) {
      return data.cycle_phase;
    }

    const personaPhaseMap = {
      asha: "menstrual",
      priya: "ovulation",
      riya: "luteal"
    };

    if (personaPhaseMap[personaKey]) {
      return personaPhaseMap[personaKey];
    }

    const latestCycle = data.cycles?.[data.cycles.length - 1];
    if (!latestCycle?.period_start) {
      return "follicular";
    }

    const startDate = new Date(latestCycle.period_start);
    const today = new Date();
    const daysSinceStart = Math.max(
      1,
      Math.ceil((today - startDate) / (1000 * 60 * 60 * 24))
    );

    if (daysSinceStart <= 5) return "menstrual";
    if (daysSinceStart <= 13) return "follicular";
    if (daysSinceStart <= 16) return "ovulation";
    return "luteal";
  }, [data.cycle_phase, data.cycles, personaKey]);

  const personaCopy = useMemo(() => {
    const messages = {
      asha: {
        title: "Today, your body deserves gentler care.",
        subtext: "Your rhythm has been steady. Slow moments suit you today."
      },
      priya: {
        title: "Your body is asking for balance.",
        subtext: "Small pauses and nourishing food will help today."
      },
      riya: {
        title: "Your body is working things out.",
        subtext: "Let’s support it with rest, warmth, and patience."
      }
    };

    return messages[personaKey] || messages.asha;
  }, [personaKey]);

  const [displayCopy, setDisplayCopy] = useState(personaCopy);
  const [isUpdating, setIsUpdating] = useState(false);
  const phaseImage = getPhaseImage(derivedPhase);

  useEffect(() => {
    setIsUpdating(true);

    const fadeOutTimer = setTimeout(() => {
      setDisplayCopy(personaCopy);
    }, 150);

    const fadeInTimer = setTimeout(() => {
      setIsUpdating(false);
    }, 350);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(fadeInTimer);
    };
  }, [personaCopy]);

  return (
    <section className="hero">
      {/* Left: Illustration placeholder */}
      <div className="hero__illustration">
        <div className="hero__image-wrap">
          <img
            src={phaseImage}
            alt={`${derivedPhase} phase illustration`}
            className="hero__image hero-image"
          />
        </div>
      </div>

      {/* Right: Caring message content */}
      <div className="hero__content">
        <div
          className={`hero__card ${isUpdating ? "is-updating" : ""}`}
          style={{ "--hero-watermark": `url(${yogaAccent})` }}
        >
          <div className="hero__text">
            <h2 className="hero__greeting">{displayCopy.title}</h2>
            <p className="hero__subtitle">{displayCopy.subtext}</p>
            <p className="phase-label">
              Today’s phase: <strong>{derivedPhase}</strong>
            </p>
          </div>

          {/* Insight from persona data */}
          {data.insight && (
            <div className="hero__insight">
              💜 {data.insight}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
