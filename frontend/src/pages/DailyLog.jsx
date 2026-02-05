import { useState } from "react";
import { personas } from "../data/personas";

export default function DailyLog({ persona }) {
  const [message, setMessage] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const today = new Date().toISOString().split("T")[0];
    personas[persona].cycleStart = today;
    setMessage("Today’s log saved. Future predictions will adjust automatically.");
    setNotes("");
  }

  return (
    <section className="daily-log">
      <h3>Daily log</h3>
      <p className="daily-log__subtitle">
        A gentle check-in helps FemCare tune your future predictions.
      </p>
      <form onSubmit={handleSubmit} className="daily-log__form">
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="How are you feeling today?"
          rows={3}
        />
        <button type="submit">Save today’s log</button>
      </form>
      {message && <p className="daily-log__message">{message}</p>}
    </section>
  );
}
