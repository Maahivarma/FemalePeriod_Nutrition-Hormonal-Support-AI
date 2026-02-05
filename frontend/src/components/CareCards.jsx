import careNutrition from "../assets/care_nutrition.png";
import careMovement from "../assets/care_movement.png";
import careHormone from "../assets/care_hormone.png";

/**
 * CareCards Component
 * Gentle care suggestions for nutrition, movement, and hormone support
 */
function CareCards({ data }) {
  // Get current mood for personalized suggestions
  const latestCycle = data.cycles?.[data.cycles.length - 1];
  const mood = latestCycle?.mood || "stable";
  const healthNotes = data.health_notes || [];

  /**
   * Get nutrition advice based on health context
   */
  const getNutritionAdvice = () => {
    if (healthNotes.includes("thyroid")) {
      return "Warm, cooked foods and gentle spices can support your thyroid. Avoid raw cruciferous vegetables in excess.";
    }
    if (mood.includes("low") || mood.includes("tired")) {
      return "Iron-rich foods and warm soups can help restore your vitality. Stay hydrated with herbal teas.";
    }
    return "Nourish yourself with whole foods, leafy greens, and warming meals. Your body will thank you.";
  };

  /**
   * Get movement advice based on energy level
   */
  const getMovementAdvice = () => {
    if (mood.includes("exhausted") || mood.includes("very low")) {
      return "Gentle stretching or restorative yoga is enough. Honor your body's need for stillness.";
    }
    if (healthNotes.includes("stress") || mood.includes("anxious")) {
      return "Slow, mindful walks or breathing exercises can help calm your nervous system.";
    }
    return "Gentle movement like yoga, walking, or dancing can lift your spirits and support circulation.";
  };

  /**
   * Get hormone care advice
   */
  const getHormoneAdvice = () => {
    if (healthNotes.includes("thyroid")) {
      return "Consistent sleep and stress management support thyroid health. Consider adaptogenic herbs like ashwagandha.";
    }
    if (data.cycle_length > 35) {
      return "Irregular cycles often respond to stress reduction, better sleep, and seed cycling.";
    }
    return "Your hormones thrive with regular sleep, balanced meals, and moments of calm throughout the day.";
  };

  // Care card data
  const careCards = [
    {
      id: "nutrition",
      image: careNutrition,
      imageAlt: "Warm self-care moment",
      title: "🌿 Nourish gently today",
      description: getNutritionAdvice(),
      variant: "nutrition"
    },
    {
      id: "movement",
      image: careMovement,
      imageAlt: "Gentle yoga flow",
      title: "🧘‍♀️ Move with kindness",
      description: getMovementAdvice(),
      variant: "movement"
    },
    {
      id: "hormone",
      image: careHormone,
      imageAlt: "Calm breathing practice",
      title: "🌙 Support hormone balance",
      description: getHormoneAdvice(),
      variant: "hormone"
    }
  ];

  return (
    <section className="care-section">
      <h3 className="care-section__title">Gentle care suggestions</h3>
      
      <div className="care-cards">
        {careCards.map((card) => (
          <div
            key={card.id}
            className={`care-card care-card--${card.variant}`}
            tabIndex="0"
          >
            <div className="care-card__image-wrap">
              <img
                src={card.image}
                alt={card.imageAlt}
                className="care-card__image"
              />
            </div>
            <h4 className="care-card__title">{card.title}</h4>
            <p className="care-card__description">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CareCards;
