import { ArrowDown, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function WelcomeSection({ onEnter }) {
  const reducedMotion = useReducedMotion();

  return (
    <section className="welcome-section" aria-labelledby="welcome-title">
      <div className="welcome-grain" aria-hidden="true" />
      <motion.div
        className="welcome-orbit orbit-one"
        aria-hidden="true"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="welcome-orbit orbit-two"
        aria-hidden="true"
        animate={reducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 72, repeat: Infinity, ease: "linear" }}
      />
      {[
        { position: "one", duration: 4.4, delay: 0 },
        { position: "two", duration: 5.2, delay: 0.8 },
        { position: "three", duration: 4.8, delay: 1.4 },
      ].map(({ position, duration, delay }) => (
        <motion.span
          key={position}
          className={`welcome-sparkle welcome-sparkle-${position}`}
          aria-hidden="true"
          animate={reducedMotion ? undefined : {
            opacity: [0.35, 1, 0.35],
            y: [0, -10, 0],
            scale: [0.85, 1.12, 0.85],
          }}
          transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles size={17} />
        </motion.span>
      ))}
      <div className="welcome-content">
        <motion.span
          className="welcome-kicker"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 0.2, duration: reducedMotion ? 0 : 0.65 }}
        >
          <Sparkles size={14} aria-hidden="true" />
          A NOTE FROM ZIDANE
        </motion.span>
        <motion.h1
          id="welcome-title"
          className="welcome-logo"
          aria-label="FAZID"
        >
          {[..."FAZID"].map((letter, index) => (
            <motion.span
              key={letter}
              className="welcome-letter"
              initial={{ opacity: 0, y: reducedMotion ? 0 : 30, rotateX: reducedMotion ? 0 : -48 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: reducedMotion ? 0 : 0.28 + index * 0.08,
                duration: reducedMotion ? 0 : 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {letter}
            </motion.span>
          ))}
          <motion.span
            className="logo-period"
            aria-hidden="true"
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.75, duration: reducedMotion ? 0 : 0.6 }}
          >
            .
          </motion.span>
        </motion.h1>
        <motion.p
          className="welcome-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reducedMotion ? 0 : 0.85, duration: reducedMotion ? 0 : 0.75 }}
        >
          A little story about two people.
        </motion.p>
        <motion.p
          className="welcome-copy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reducedMotion ? 0 : 1.05, duration: reducedMotion ? 0 : 0.75 }}
        >
          Some stories aren&apos;t planned. They just happen, and somehow become
          your favourite.
        </motion.p>
        <motion.button
          type="button"
          className="button button-primary welcome-button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 1.25, duration: reducedMotion ? 0 : 0.6 }}
          whileHover={reducedMotion ? undefined : { y: -3 }}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
        >
          Enter the experience
          <motion.span
            aria-hidden="true"
            animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </motion.button>
      </div>
      <div className="welcome-bottom">
        <span>01 — A LITTLE BEGINNING</span>
        <span>SCROLLING IS OPTIONAL, SMILING IS NOT</span>
      </div>
    </section>
  );
}
