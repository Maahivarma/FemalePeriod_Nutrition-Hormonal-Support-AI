import { useState, useEffect } from "react";
import { fetchPersona } from "./api";
import { phaseNutrition } from "./data/phaseNutrition";
import { demoCycles } from "./data/demoCycles";
import { phaseWellness } from "./data/phaseWellness";
import { getInsight } from "./data/femcareInsights";
import Header from "./components/Header";
import PersonaSwitcher from "./components/PersonaSwitcher";
import HeroSection from "./components/HeroSection";
import BodyState from "./components/BodyState";
import CareCards from "./components/CareCards";
import CycleCalendar from "./pages/CycleCalendar";
import DailyLog from "./pages/DailyLog";

/**
 * FemCare AI – Main Application Component
 * A premium wellness companion for women's health
 */
function App() {
  // Current selected persona
  const [persona, setPersona] = useState("asha");
  const personas = ["asha", "priya", "riya"];
  const [demoMode, setDemoMode] = useState(false);
  const [page, setPage] = useState("home");
  
  // Persona data from API
  const [data, setData] = useState(null);
  
  // Loading state
  const [loading, setLoading] = useState(true);
  
  // Error state
  const [error, setError] = useState(null);

  // Fetch persona data when persona changes
  useEffect(() => {
    loadPersonaData(persona);
  }, [persona]);

  useEffect(() => {
    if (!demoMode) {
      return undefined;
    }

    let index = 0;
    const interval = setInterval(() => {
      setPersona(personas[index]);
      index = (index + 1) % personas.length;
    }, 4000);

    return () => clearInterval(interval);
  }, [demoMode]);

  // Scroll reveal for sections (run when data mounts)
  useEffect(() => {
    if (!data || loading || error) {
      return undefined;
    }

    const sections = document.querySelectorAll(".reveal-section");
    if (!sections.length) {
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [data, loading, error]);

  /**
   * Load persona data from the backend
   */
  async function loadPersonaData(personaName) {
    setLoading(true);
    setError(null);
    
    try {
      const result = await fetchPersona(personaName);
      setData(result);
    } catch (err) {
      setError("Unable to connect to the wellness service. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  /**
   * Handle persona change from switcher
   */
  function handlePersonaChange(newPersona) {
    setPersona(newPersona);
  }

  /**
   * Retry loading data after error
   */
  function handleRetry() {
    loadPersonaData(persona);
  }

  function getCyclePhase(currentData) {
    if (!currentData) {
      return "follicular";
    }

    if (currentData.cycle_phase) {
      return currentData.cycle_phase.toLowerCase();
    }

    const personaPhaseMap = {
      asha: "menstrual",
      priya: "ovulation",
      riya: "luteal"
    };

    const personaKey = (currentData.name || "").toLowerCase();
    if (personaPhaseMap[personaKey]) {
      return personaPhaseMap[personaKey];
    }

    const latestCycle = currentData.cycles?.[currentData.cycles.length - 1];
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
  }

  const phaseKey = getCyclePhase(data);
  const nutrition = phaseNutrition[phaseKey] || phaseNutrition.follicular;
  const wellness = phaseWellness[phaseKey] || phaseWellness.follicular;
  const personaKey = (data?.name || "").toLowerCase();
  const timeline = demoCycles[personaKey] || demoCycles.asha;
  const insight = getInsight(personaKey);

  return (
    <div className="app">
      {/* Header with brand and persona switcher */}
      <Header>
        <PersonaSwitcher 
          activePersona={persona} 
          onPersonaChange={handlePersonaChange} 
        />
      </Header>

      {/* Main content area */}
      <main>
        {/* Loading state */}
        {loading && (
          <div className="loading">
            <div className="loading__spinner"></div>
            <p className="loading__text">Preparing your wellness insights...</p>
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div className="error">
            <div className="error__icon">🌸</div>
            <p className="error__message">{error}</p>
            <button className="error__retry" onClick={handleRetry}>
              Try Again
            </button>
          </div>
        )}

        {/* Main content when data is loaded */}
        {data && !loading && !error && (
          <div className="content-fade" key={persona}>
            <section className="reveal-section" style={{ "--reveal-delay": "0ms" }}>
              <div className="page-tabs">
                <button
                  type="button"
                  className={`page-tab ${page === "home" ? "is-active" : ""}`}
                  onClick={() => setPage("home")}
                >
                  Home
                </button>
                <button
                  type="button"
                  className={`page-tab ${page === "cycle" ? "is-active" : ""}`}
                  onClick={() => setPage("cycle")}
                >
                  Cycle
                </button>
              </div>

              {page === "home" && (
                <>
                  <button
                    className="demo-btn"
                    onClick={() => setDemoMode(!demoMode)}
                    type="button"
                  >
                    {demoMode ? "Stop Demo Walkthrough" : "See how FemCare works"}
                  </button>
                  <HeroSection data={data} />
                  <section className="nutrition-section">
                    <h3>{nutrition.title}</h3>

                    <div className="nutrition-grid">
                      {nutrition.foods.map((item, idx) => (
                        <div key={idx} className="nutrition-card">
                          <h4>{item.name}</h4>
                          <p>{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                  <section className="wellness-section">
                    <h3>{wellness.title}</h3>

                    <div className="wellness-card">
                      <ul>
                        {wellness.tips.map((tip, idx) => (
                          <li key={idx}>🧘‍♀️ {tip}</li>
                        ))}
                      </ul>
                    </div>
                  </section>
                  <DailyLog persona={persona} />
                  <section className="insight-section">
                    <h3>What FemCare notices</h3>
                    <div className="insight-card">
                      <p>{insight}</p>
                    </div>
                  </section>
                  <section className="timeline-section">
                    <h3>Your last 3 months</h3>

                    <div className="timeline-grid">
                      {timeline.map((item, idx) => (
                        <div key={idx} className="timeline-card">
                          <h4>{item.month}</h4>
                          <p className="timeline-period">{item.period}</p>
                          <p className="timeline-mood">Mood: {item.mood}</p>
                          <p className="timeline-note">{item.note}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}

              {page === "cycle" && <CycleCalendar persona={persona} />}
            </section>
            <div className="section-divider" role="presentation" />
            <section className="reveal-section" style={{ "--reveal-delay": "100ms" }}>
              <BodyState data={data} />
            </section>
            <div className="section-divider" role="presentation" />
            <section className="reveal-section" style={{ "--reveal-delay": "200ms" }}>
              <CareCards data={data} />
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
