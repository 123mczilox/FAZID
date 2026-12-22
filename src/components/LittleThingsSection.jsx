import { Quote } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const thoughts = [
  "There's something about being around you that makes everything feel a little lighter.",
  "I'm usually the introverted one, comfortable in my own little world. But somehow, around you, I find myself talking more, laughing more and being a version of myself that doesn't come out around everyone.",
  "You're fun. There's never really a dull moment with you.",
  "And even with all the playful arguments, sarcasm and occasional rage baiting, there's something about your presence that makes me feel at peace.",
  "I don't know when spending time with you became something I started looking forward to, but it happened.",
];

export default function LittleThingsSection() {
  return (
    <section id="little-things" className="story-section little-things-section">
      <div className="section-wrap little-wrap">
        <div className="little-heading">
          <SectionHeading
            eyebrow="05 — THE THINGS I NOTICE"
            title={<>Things you probably <em>don&apos;t realise...</em></>}
            centered={false}
          />
          <Reveal className="quote-stamp">
            <Quote size={22} />
            <span>A few things<br />I wanted you to know.</span>
          </Reveal>
        </div>
        <div className="thought-list">
          {thoughts.map((thought, index) => (
            <Reveal key={thought} delay={index * 0.08} className="thought-item">
              <span className="thought-index">0{index + 1}</span>
              <p>{thought}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="thought-signoff">
          <span className="signoff-rule" />
          <span>And I think that says a lot.</span>
        </Reveal>
      </div>
    </section>
  );
}
