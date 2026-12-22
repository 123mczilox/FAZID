import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Heart, Music2, Palette, Smile, Soup } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const facts = [
  {
    label: "Her colour",
    value: "Brown",
    detail: "Of course it's brown. Apparently, even your favourite colour has to be classy.",
    icon: Palette,
    tone: "sand",
  },
  {
    label: "Her flavour",
    value: "Vanilla",
    detail: "Soft, warm, and quietly the best choice on the menu. It tracks.",
    icon: Soup,
    tone: "cream",
  },
  {
    label: "Her soundtrack",
    value: "R&B, Usher",
    detail: "Somewhere between a good R&B playlist and an Usher song, we understand the assignment.",
    icon: Music2,
    tone: "rose",
  },
  {
    label: "Her order",
    value: "Eggs + EXTRA chilli",
    detail: "Extra chilli means EXTRA chilli. No negotiations.",
    icon: Heart,
    tone: "gold",
  },
  {
    label: "Her superpower",
    value: "Sweet with a side of sass",
    detail: "Sweet, kind, playful... and occasionally responsible for testing my patience.",
    icon: Smile,
    tone: "moss",
  },
];

export default function AboutSection() {
  const [revealed, setRevealed] = useState({});
  const reducedMotion = useReducedMotion();

  const toggleFact = (label) =>
    setRevealed((current) => ({ ...current, [label]: !current[label] }));

  return (
    <section id="about" className="story-section about-section">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="02 — THE LITTLE DETAILS"
          title={<>Before we get to <em>the story...</em></>}
          description="A few things about you that have, somehow, become little things I know by heart."
        />
        <div className="fact-grid">
          {facts.map(({ label, value, detail, icon: Icon, tone }, index) => (
            <Reveal key={label} delay={index * 0.06}>
              <motion.button
                type="button"
                className={`fact-card fact-${tone}${revealed[label] ? " is-revealed" : ""}`}
                onClick={() => toggleFact(label)}
                aria-expanded={Boolean(revealed[label])}
                whileHover={reducedMotion ? undefined : { y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="fact-icon"><Icon size={18} strokeWidth={1.7} /></span>
                <span className="fact-label">{label}</span>
                <span className="fact-value">{value}</span>
                <span className="fact-detail">
                  {revealed[label] ? detail : "Tap to reveal the commentary"}
                </span>
                <span className="fact-hint">{revealed[label] ? "A little too accurate" : "A little more →"}</span>
              </motion.button>
            </Reveal>
          ))}
        </div>
        <Reveal className="about-aside">
          <span className="aside-line" />
          <p>These are the small things. Turns out, the small things are kind of the big things.</p>
        </Reveal>
      </div>
    </section>
  );
}
