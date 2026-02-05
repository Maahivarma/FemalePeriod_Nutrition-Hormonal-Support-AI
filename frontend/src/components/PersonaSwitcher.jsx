/**
 * PersonaSwitcher Component
 * Allows switching between different demo personas
 */

// Available personas with display names
const PERSONAS = [
  { id: "asha", name: "Asha" },
  { id: "priya", name: "Priya" },
  { id: "riya", name: "Riya" }
];

function PersonaSwitcher({ activePersona, onPersonaChange }) {
  const activeIndex = PERSONAS.findIndex((persona) => persona.id === activePersona);

  return (
    <div className="persona-switcher">
      <span
        className="persona-indicator"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
        aria-hidden="true"
      />
      {PERSONAS.map((persona) => (
        <button
          key={persona.id}
          className={`persona-btn ${activePersona === persona.id ? "active" : ""}`}
          onClick={() => onPersonaChange(persona.id)}
          aria-pressed={activePersona === persona.id}
        >
          {persona.name}
        </button>
      ))}
    </div>
  );
}

export default PersonaSwitcher;
