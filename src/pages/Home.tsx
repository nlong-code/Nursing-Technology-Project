/*
 * Purpose: Introduces the topic and explains why nursing technology matters.
 */
import { Link } from "react-router-dom";
import { ArrowRight, Activity, ShieldCheck, Stethoscope } from "lucide-react";
import WorkerIllustration from "../components/WorkerIllustration";

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content page-width">
          <div className="hero-copy">
            <p className="eyebrow light">COMPASSION MEETS INNOVATION</p>
            <h1>Technology that helps nurses make a <em>difference.</em></h1>
            <p className="hero-description">
              From the first stethoscopes to today's smart monitors, inventions
              have changed how healthcare professionals care for patients.
            </p>
            <Link className="primary-button" to="/inventions">
              Explore the inventions <ArrowRight size={18} />
            </Link>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-one"></div>
            <div className="art-orbit orbit-two"></div>
            <div className="portrait-frame">
              <img
                className="hero-portrait"
                src={`${import.meta.env.BASE_URL}images/norma-nurse.png`}
                alt="Nurse portrait wearing a white nurse cap and navy scrubs"
              />
              <span className="portrait-tag">Care • Compassion • Innovation</span>
            </div>
            <div className="floating-note"><Activity size={18} /> Better care through innovation</div>
          </div>
        </div>
      </section>

      <section className="intro-section page-width">
        <div className="section-heading">
          <p className="eyebrow">A CHANGING PROFESSION</p>
          <h2>Small inventions. <span>Life-changing impact.</span></h2>
          <p>Healthcare technology supports nurses as they observe, assess, communicate, and provide care. It does not replace the human connection at the heart of nursing.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon"><Stethoscope /></span>
            <h3>Earlier discoveries</h3>
            <p>Tools help healthcare teams listen to the body and notice changes in a patient's condition.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon"><ShieldCheck /></span>
            <h3>Safer patient care</h3>
            <p>Modern equipment can help monitor vital signs and support informed decisions.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon"><Activity /></span>
            <h3>More connection</h3>
            <p>Digital records and communication tools help care teams share important information.</p>
          </article>
        </div>
      </section>

      <section className="quote-band">
        <div className="page-width quote-inner">
          <WorkerIllustration image="doctor" description="Illustration of a Black doctor in a white coat" />
          <div>
            <p className="eyebrow light">THE HUMAN SIDE OF TECHNOLOGY</p>
            <h2>Innovation is most powerful when it supports compassionate care.</h2>
            <p>Technology is a tool. Nurses and other healthcare professionals bring knowledge, empathy, and judgment to every patient interaction.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;