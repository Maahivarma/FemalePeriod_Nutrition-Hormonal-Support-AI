import { useMemo, useState } from "react";
import { calculateCycle } from "../utils/cycleEngine";
import { personas } from "../data/personas";
import CycleGrid from "../components/CycleGrid";

export default function CycleCalendar({ persona }) {
  const data = personas[persona] || personas.asha;
  const result = calculateCycle(
    data.cycleStart,
    data.cycleLength,
    data.periodLength
  );
  const [selectedDay, setSelectedDay] = useState(result.cycleDay);

  const personaKey = (persona || "asha").toLowerCase();

  const phaseHints = useMemo(() => {
    const baseHints = {
      Menstrual: {
        mood: "Quieter energy and a need for warmth",
        symptoms: "Mild cramps or lower back heaviness"
      },
      Follicular: {
        mood: "Light, refreshed, and open to movement",
        symptoms: "Steadier energy and clearer focus"
      },
      Ovulation: {
        mood: "More confident and socially bright",
        symptoms: "High energy with a soft glow"
      },
      Luteal: {
        mood: "More inward and reflective",
        symptoms: "Tenderness, bloating, or gentle fatigue"
      }
    };

    const tunedHints = {
      asha: {
        Menstrual: {
          mood: "Soft, grounded, and calm",
          symptoms: "Mild cramps with a steady rhythm"
        },
        Follicular: {
          mood: "Light and refreshed",
          symptoms: "Easy energy and clear focus"
        },
        Ovulation: {
          mood: "Bright and confident",
          symptoms: "Steady energy and a gentle glow"
        },
        Luteal: {
          mood: "Reflective and steady",
          symptoms: "Slight fatigue, ready for rest"
        }
      },
      priya: {
        Menstrual: {
          mood: "Tired and in need of ease",
          symptoms: "Bloating or heaviness may show up"
        },
        Follicular: {
          mood: "Regaining energy",
          symptoms: "Body feels lighter and clearer"
        },
        Ovulation: {
          mood: "Focused and confident",
          symptoms: "Higher energy with stable mood"
        },
        Luteal: {
          mood: "More sensitive to stress",
          symptoms: "Mood swings or low patience"
        }
      },
      riya: {
        Menstrual: {
          mood: "Tender and needing comfort",
          symptoms: "Heaviness with deeper fatigue"
        },
        Follicular: {
          mood: "Cautious and rebuilding",
          symptoms: "Energy rises slowly"
        },
        Ovulation: {
          mood: "Brief lift in confidence",
          symptoms: "Short bursts of energy"
        },
        Luteal: {
          mood: "Inward and sensitive",
          symptoms: "Fatigue and quiet restfulness"
        }
      }
    };

    return tunedHints[personaKey] || baseHints;
  }, [personaKey]);

  const selectedPhase = useMemo(() => {
    if (selectedDay <= data.periodLength) return "Menstrual";
    if (selectedDay <= 14) return "Follicular";
    if (selectedDay <= 16) return "Ovulation";
    return "Luteal";
  }, [data.periodLength, selectedDay]);

  const detailTags = useMemo(() => {
    if (selectedDay <= data.periodLength) return ["Period tracking"];
    if (selectedDay >= 13 && selectedDay <= 16) return ["Ovulation window"];
    return ["Regular day"];
  }, [data.periodLength, selectedDay]);

  return (
    <section className="calendar-section">
      <h2>Cycle Calendar</h2>

      <p>
        Current phase: <strong>{result.phase}</strong>
      </p>
      <p>Cycle day: {result.cycleDay}</p>

      <p>
        Next period expected around: <strong>{result.nextPeriod}</strong>
      </p>

      <p className="confidence">
        Prediction confidence: <strong>{result.confidence}</strong>
      </p>

      <CycleGrid
        data={data}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
      />

      <div className="calendar-detail">
        <h3>Day {selectedDay}</h3>
        <p>
          Phase focus: <strong>{selectedPhase}</strong>
        </p>
        <div className={`calendar-detail-hints hint-${selectedPhase.toLowerCase()}`}>
          <p>
            Mood: <span>{phaseHints[selectedPhase].mood}</span>
          </p>
          <p>
            Body: <span>{phaseHints[selectedPhase].symptoms}</span>
          </p>
        </div>
        <div className="calendar-detail-tags">
          {detailTags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p className="calendar-detail-note">
          Tap any day to see a gentle snapshot of how your body may feel.
        </p>
      </div>
    </section>
  );
}
