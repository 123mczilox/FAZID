import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <Reveal className={`section-heading${centered ? " text-center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}
