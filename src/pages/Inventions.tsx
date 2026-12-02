/*
 * Purpose: Presents examples of inventions that have influenced healthcare.
 * TypeScript function: calculateYearsSince returns how many years have passed
 * since an invention year. Its input is a number and its output is a number.
 */
import InventionCard, { type Invention } from "../components/InventionCard";

const inventions: Invention[] = [
  {
    name: "The Stethoscope",
    year: "1816",
    detail: "The stethoscope gave clinicians a practical way to listen to sounds inside the chest.",
    impact: "It became a familiar tool for assessing heart and lung sounds."
  },
  {
    name: "The Clinical Thermometer",
    year: "19th century",
    detail: "Improved thermometers made it easier to measure body temperature consistently.",
    impact: "Temperature readings help identify fever and monitor changes in health."
  },
  {
    name: "Medical X-ray",
    year: "1895",
    detail: "Wilhelm Conrad Röntgen discovered X-rays, allowing doctors to see structures inside the body.",
    impact: "Medical imaging helps teams investigate injuries and disease."
  },
  {
    name: "The Pulse Oximeter",
    year: "20th century",
    detail: "Pulse oximeters estimate oxygen saturation in the blood using a sensor, often placed on a fingertip.",
    impact: "They help clinicians monitor oxygen levels alongside other assessments."
  }
];

// Calculates the number of years from an invention date to the current year.
function calculateYearsSince(inventionYear: number): number {
  const currentYear = new Date().getFullYear();
  return currentYear - inventionYear;
}

function Inventions() {
  const stethoscopeYears = calculateYearsSince(1816);

  return (
    <section className="page-section page-width">
      <div className="page-heading">
        <p className="eyebrow">TOOLS THAT CHANGED CARE</p>
        <h1>Important healthcare inventions</h1>
        <p>These tools changed how healthcare professionals examine patients, gather information, and plan care.</p>
      </div>
      <div className="invention-grid">
        {inventions.map((item) => <InventionCard key={item.name} item={item} />)}
      </div>
      <aside className="fact-panel">
        <div className="fact-number">{stethoscopeYears}+</div>
        <div>
          <h2>Years of stethoscope history</h2>
          <p>Using the invention year of 1816, this TypeScript function calculates the number of years up to the current year. The stethoscope continues to be used in healthcare today.</p>
        </div>
      </aside>
    </section>
  );
}

export default Inventions;