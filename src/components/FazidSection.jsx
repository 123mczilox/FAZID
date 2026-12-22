import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function FazidSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="fazid" className="story-section fazid-section">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="04 — A HAPPY ACCIDENT"
          title={<>Funny how two names can <em>become something else.</em></>}
          description="Somewhere between two names and a very good idea, this happened."
        />
        <Reveal className="name-card">
          <span className="name-card-top"><Sparkles size={14} /> A SMALL PIECE OF WORDPLAY</span>
          <div className="name-equation">
            <span className="name-word">FAITH</span>
            <span className="name-symbol">+</span>
            <span className="name-word">ZIDANE</span>
            <motion.span
              className="name-arrow"
              aria-hidden="true"
              animate={reducedMotion ? undefined : { x: [0, 7, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <ArrowRight size={20} />
            </motion.span>
            <span className="name-result">FAZID<span>.</span></span>
          </div>
          <p>Two different people. Two different personalities. One name that somehow sounds like it was always meant to exist.</p>
        </Reveal>
        <Reveal className="birthday-wrap">
          <div className="birthday-date">
            <span className="birthday-person">ZIDANE</span>
            <strong>01</strong>
            <span>JUNE</span>
          </div>
          <div className="birthday-connection">
            <span className="birthday-line" />
            <span className="birthday-days">TEN DAYS</span>
            <span className="birthday-line" />
          </div>
          <div className="birthday-date">
            <span className="birthday-person">FAITH</span>
            <strong>11</strong>
            <span>JUNE</span>
          </div>
        </Reveal>
        <Reveal className="birthday-note">
          <span>Ten days apart.</span> Coincidence? Probably. But it&apos;s a pretty cute coincidence.
        </Reveal>
      </div>
    </section>
  );
}
