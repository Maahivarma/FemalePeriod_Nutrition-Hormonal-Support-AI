/**
 * BodyState Component
 * Displays current body state in a friendly, non-clinical way
 */
function BodyState({ data }) {
  // Get the latest cycle for current state
  const latestCycle = data.cycles?.[data.cycles.length - 1];
  
  /**
   * Derive a friendly cycle phase description
   * (Simplified logic for demo purposes)
   */
  const getCyclePhase = () => {
    const bleedingDays = latestCycle?.bleeding_days || 5;
    
    // Simple phase estimation based on cycle length
    if (data.cycle_length <= 28) {
      return "Regular rhythm";
    } else if (data.cycle_length <= 35) {
      return "Gentle flow";
    } else {
      return "Finding balance";
    }
  };

  /**
   * Convert mood to a friendly description
   */
  const getMoodDescription = () => {
    const mood = latestCycle?.mood || "balanced";
    
    const moodMap = {
      "calm": "Peaceful & centered",
      "stable": "Steady & grounded",
      "low energy": "Resting mode",
      "irritated": "Sensitive & aware",
      "tired": "Needing rest",
      "low": "Gentle day",
      "very low": "Nurturing time",
      "anxious": "Heightened awareness",
      "exhausted": "Deep rest needed"
    };
    
    return moodMap[mood] || "In tune";
  };

  /**
   * Generate energy description from symptoms/mood
   */
  const getEnergyLevel = () => {
    const mood = latestCycle?.mood || "stable";
    const symptoms = latestCycle?.symptoms || [];
    
    // Check for fatigue-related indicators
    const hasFatigue = symptoms.some(s => 
      s.toLowerCase().includes("fatigue") || 
      s.toLowerCase().includes("tired") ||
      s.toLowerCase().includes("exhausted")
    );
    
    if (hasFatigue || mood.includes("exhausted") || mood.includes("very low")) {
      return "Conserving energy";
    } else if (mood.includes("low") || mood.includes("tired")) {
      return "Soft energy";
    } else if (mood.includes("stable") || mood.includes("calm")) {
      return "Flowing steadily";
    }
    
    return "Balanced energy";
  };

  return (
    <section className="body-state">
      <h3 className="body-state__title">How your body feels today</h3>
      
      <div className="body-state__cards">
        {/* Cycle Phase Card */}
        <div className="state-card state-card--lavender">
          <p className="state-card__label">Your Rhythm</p>
          <p className="state-card__value">{getCyclePhase()}</p>
        </div>

        {/* Mood Card */}
        <div className="state-card state-card--mint">
          <p className="state-card__label">Emotional State</p>
          <p className="state-card__value">{getMoodDescription()}</p>
        </div>

        {/* Energy Card */}
        <div className="state-card state-card--peach">
          <p className="state-card__label">Energy Flow</p>
          <p className="state-card__value">{getEnergyLevel()}</p>
        </div>
      </div>
    </section>
  );
}

export default BodyState;
