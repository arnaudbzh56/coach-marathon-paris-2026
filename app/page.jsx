"use client";
import { useState } from "react";

export default function CoachMarathon() {
  const [day, setDay] = useState("Lundi");

  const programme = {
    Lundi: {
      run: "Footing facile – Garmin Coach",
      strength: "Gainage & Abdos (25 min)"
    },
    Mardi: {
      run: "Séance qualité – Garmin Coach",
      strength: "Repos musculation"
    },
    Mercredi: {
      run: "Footing récupération",
      strength: "Épaules & pectoraux doux"
    },
    Jeudi: {
      run: "Repos",
      strength: "Repos"
    },
    Vendredi: {
      run: "Séance spécifique marathon",
      strength: "Repos musculation"
    },
    Samedi: {
      run: "Repos",
      strength: "Gainage express (optionnel)"
    },
    Dimanche: {
      run: "Sortie longue – Garmin Coach",
      strength: "Repos"
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "auto" }}>
      <h1>Coach Marathon Paris 2026</h1>

      <div>
        {Object.keys(programme).map((d) => (
          <button
            key={d}
            onClick={() => setDay(d)}
            style={{
              margin: 4,
              padding: 8,
              background: day === d ? "#2563eb" : "#e5e7eb",
              color: day === d ? "white" : "black",
              borderRadius: 6
            }}
          >
            {d}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 20, padding: 15, border: "1px solid #ccc" }}>
        <h2>{day}</h2>
        <p><b>🏃 Course :</b> {programme[day].run}</p>
        <p><b>💪 Musculation :</b> {programme[day].strength}</p>
      </div>
    </div>
  );
}
