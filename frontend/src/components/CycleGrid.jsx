export default function CycleGrid({ data, selectedDay, onSelectDay }) {
  const days = Array.from({ length: data.cycleLength }, (_, i) => i + 1);

  return (
    <div className="cycle-grid">
      {days.map((day) => {
        let phase = "Follicular";
        if (day <= data.periodLength) phase = "Menstrual";
        else if (day <= 14) phase = "Follicular";
        else if (day <= 16) phase = "Ovulation";
        else phase = "Luteal";

        const isSelected = selectedDay === day;

        return (
          <button
            type="button"
            key={day}
            className={`day-card ${phase.toLowerCase()} ${isSelected ? "is-selected" : ""}`}
            onClick={() => onSelectDay(day)}
          >
            <strong>Day {day}</strong>
            <span>{phase}</span>
          </button>
        );
      })}
    </div>
  );
}
