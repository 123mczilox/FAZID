import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ProgressNav({ sections, currentIndex, stepNumber, total, onRestart }) {
  const currentSection = sections[currentIndex];
  const progress = (stepNumber / total) * 100;

  return (
    <>
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Story progress"
        aria-valuemin={1}
        aria-valuemax={sections.length}
        aria-valuenow={currentIndex + 1}
      >
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <nav className="story-nav" aria-label="Current story section">
        <button className="nav-brand" type="button" onClick={onRestart} aria-label="Restart the story">
          FAZID<span>.</span>
        </button>
        <div className="nav-current" aria-live="polite">
          <span className="nav-step-count">
            PART {String(stepNumber).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="nav-step-label">{currentSection.label}</span>
        </div>
        <span className="nav-note">ONE STORY, ONE PAGE AT A TIME</span>
      </nav>
    </>
  );
}

export function StepControls({
  currentIndex,
  stepNumber,
  total,
  nextLabel,
  canGoNext,
  nextEnabled,
  isTransitioning,
  onPrevious,
  onNext,
}) {
  return (
    <nav className="step-controls" aria-label="Move through the story">
      <button className="step-back" type="button" onClick={onPrevious} disabled={isTransitioning}>
        <ArrowLeft size={17} aria-hidden="true" />
        <span>{currentIndex === 0 ? "Welcome" : "Back"}</span>
      </button>
      <span className="step-count" aria-label={`Part ${stepNumber} of ${total}`}>
        <span>{String(stepNumber).padStart(2, "0")}</span>
        <span className="step-count-divider">/</span>
        <span>{String(total).padStart(2, "0")}</span>
      </span>
      {canGoNext ? (
        <button
          className="step-next"
          type="button"
          onClick={onNext}
          disabled={!nextEnabled || isTransitioning}
          aria-label={`Next: ${nextLabel}`}
        >
          <span className="step-next-copy">
            <span>Next</span>
            <span className="step-next-label">{nextLabel}</span>
          </span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      ) : (
        <span className="step-finale">YOUR ANSWER</span>
      )}
    </nav>
  );
}
