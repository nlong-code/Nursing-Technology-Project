/*
 * Purpose: Explores examples of technology that may continue to shape nursing.
 */
import { BrainCircuit, MonitorSmartphone, HeartPulse, Users } from "lucide-react";
import WorkerIllustration from "../components/WorkerIllustration";

function Future() {
  return (
    <section className="page-section page-width">
      <div className="page-heading">
        <p className="eyebrow">LOOKING AHEAD</p>
        <h1>The future of nursing technology</h1>
        <p>New tools are changing how information is collected and how care teams work together. Human judgment and patient dignity must remain central.</p>
      </div>

      <div className="future-layout">
        <div className="future-list">
          <article className="future-item">
            <span className="feature-icon"><BrainCircuit /></span>
            <div><h3>Artificial intelligence</h3><p>AI tools may help organize information and identify patterns. Healthcare professionals must review results and use clinical judgment.</p></div>
          </article>
          <article className="future-item">
            <span className="feature-icon"><MonitorSmartphone /></span>
            <div><h3>Remote patient monitoring</h3><p>Connected devices can share selected health readings with care teams, including when a patient is at home.</p></div>
          </article>
          <article className="future-item">
            <span className="feature-icon"><HeartPulse /></span>
            <div><h3>Smarter medical devices</h3><p>Newer monitors and devices can make important patient information easier for clinicians to review.</p></div>
          </article>
          <article className="future-item">
            <span className="feature-icon"><Users /></span>
            <div><h3>Team communication</h3><p>Secure digital tools can help nurses, doctors, and other professionals coordinate patient care.</p></div>
          </article>
        </div>
        <div className="future-image-card">
          <WorkerIllustration image="doctor" description="Illustration of a Black doctor using modern healthcare technology" />
          <div className="image-caption">
            <p className="eyebrow light">PEOPLE FIRST</p>
            <h2>Technology should strengthen the care relationship.</h2>
            <p>The future of healthcare depends on both innovation and compassionate professionals.</p>
          </div>
        </div>
      </div>

      <div className="closing-note">
        <h2>My takeaway</h2>
        <p>As technology advances, nurses will continue to play an important role in explaining care, protecting patient safety, and treating each person with respect. The best inventions are the ones that help people receive better care.</p>
      </div>
    </section>
  );
}

export default Future;