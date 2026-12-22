import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Music2 } from "lucide-react";
import AboutSection from "./components/AboutSection.jsx";
import ConfessionSection from "./components/ConfessionSection.jsx";
import FazidSection from "./components/FazidSection.jsx";
import InterruptionSection from "./components/InterruptionSection.jsx";
import LittleThingsSection from "./components/LittleThingsSection.jsx";
import MemoriesSection from "./components/MemoriesSection.jsx";
import MusicPlayer from "./components/MusicPlayer.jsx";
import ProgressNav, { StepControls } from "./components/ProgressNav.jsx";
import WelcomeSection from "./components/WelcomeSection.jsx";

const storySections = [
  { id: "about", label: "The little details", Component: AboutSection },
  { id: "memories", label: "The memories", Component: MemoriesSection },
  { id: "fazid", label: "The connection", Component: FazidSection },
  { id: "little-things", label: "The little things", Component: LittleThingsSection },
  { id: "interruption", label: "One last thing", Component: InterruptionSection },
  { id: "confession", label: "The question", Component: ConfessionSection },
];

export default function App() {
  const [entered, setEntered] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [questionRevealed, setQuestionRevealed] = useState(false);
  const [musicOpen, setMusicOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const currentSection = storySections[currentStep];
  const CurrentSection = currentSection.Component;

  useEffect(() => {
    if (!entered) return undefined;

    const updateTopButton = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", updateTopButton, { passive: true });
    updateTopButton();

    return () => window.removeEventListener("scroll", updateTopButton);
  }, [entered, currentStep]);

  const goToStep = (nextStep) => {
    if (isTransitioning || nextStep < 0 || nextStep >= storySections.length) return;
    setIsTransitioning(true);
    setTransitionDirection(nextStep > currentStep ? 1 : -1);
    setCurrentStep(nextStep);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    window.setTimeout(() => setIsTransitioning(false), reducedMotion ? 0 : 350);
  };

  const handleEnter = () => {
    setCurrentStep(0);
    setEntered(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleRestart = () => {
    setEntered(false);
    setCurrentStep(0);
    setAnswer(null);
    setQuestionRevealed(false);
    setMusicOpen(false);
    setIsTransitioning(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handlePrevious = () => {
    if (currentStep === 0) {
      handleRestart();
      return;
    }
    goToStep(currentStep - 1);
  };

  const handleNext = () => {
    if (currentStep === 4 && !questionRevealed) return;
    goToStep(currentStep + 1);
  };

  const handleYes = () => {
    setAnswer("yes");
    const colors = ["#684832", "#a67c52", "#c8a66b", "#f8f1e5"];
    confetti({
      particleCount: reducedMotion ? 45 : 110,
      spread: 72,
      origin: { y: 0.62 },
      colors,
      disableForReducedMotion: true,
    });
    if (!reducedMotion) {
      window.setTimeout(
        () =>
          confetti({
            particleCount: 45,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.72 },
            colors,
          }),
        220,
      );
      window.setTimeout(
        () =>
          confetti({
            particleCount: 45,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.72 },
            colors,
          }),
        420,
      );
    }
  };

  const sectionProps =
    currentStep === 4
      ? {
          revealed: questionRevealed,
          onReveal: () => setQuestionRevealed(true),
        }
      : currentStep === 5
        ? {
            answer,
            onYes: handleYes,
            onNo: () => setAnswer("no"),
          }
        : {};

  const canGoNext = currentStep < storySections.length - 1;
  const nextEnabled = currentStep !== 4 || questionRevealed;

  return (
    <main>
      <AnimatePresence mode="wait" initial={false}>
        {!entered ? (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : -14 }}
            transition={{ duration: reducedMotion ? 0 : 0.45 }}
          >
            <WelcomeSection onEnter={handleEnter} />
          </motion.div>
        ) : (
          <motion.div
            className="story-experience"
            key="story"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45 }}
          >
            <ProgressNav
              sections={storySections}
              currentIndex={currentStep}
              stepNumber={currentStep + 2}
              total={storySections.length + 1}
              onRestart={handleRestart}
            />
            <div className="story-step-shell">
              <AnimatePresence mode="wait" initial={false} custom={transitionDirection}>
                <motion.div
                  className="story-step"
                  key={currentSection.id}
                  custom={transitionDirection}
                  initial={{
                    opacity: 0,
                    x: reducedMotion ? 0 : transitionDirection * 28,
                  }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{
                    opacity: 0,
                    x: reducedMotion ? 0 : transitionDirection * -28,
                  }}
                  transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                  role="region"
                  aria-label={currentSection.label}
                  aria-live="polite"
                >
                  <CurrentSection {...sectionProps} />
                  {currentStep === storySections.length - 1 && (
                    <footer className="story-footer">
                      <span className="footer-mark">FAZID</span>
                      <span>Made with a little courage and a lot of affection.</span>
                      <span className="footer-date">Faith + Zidane</span>
                    </footer>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <StepControls
              currentIndex={currentStep}
              stepNumber={currentStep + 2}
              total={storySections.length + 1}
              nextLabel={storySections[currentStep + 1]?.label}
              canGoNext={canGoNext}
              nextEnabled={nextEnabled}
              isTransitioning={isTransitioning}
              onPrevious={handlePrevious}
              onNext={handleNext}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {entered && (
        <>
          <button
            className="music-toggle"
            type="button"
            onClick={() => setMusicOpen((open) => !open)}
            aria-expanded={musicOpen}
            aria-controls="music-player"
          >
            <Music2 size={16} aria-hidden="true" />
            <span>{musicOpen ? "Close music" : "Add a song"}</span>
          </button>
          <MusicPlayer
            open={musicOpen}
            onClose={() => setMusicOpen(false)}
          />
          <AnimatePresence>
            {showTop && (
              <motion.button
                className="back-to-top"
                type="button"
                aria-label="Back to top of this section"
                onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <ArrowUp size={18} aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>
        </>
      )}
    </main>
  );
}
