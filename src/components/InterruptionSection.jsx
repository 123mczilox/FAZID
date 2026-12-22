import { useState } from "react";
import { Bell, ArrowDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Reveal from "./Reveal.jsx";

export default function InterruptionSection({ revealed, onReveal }) {
  const [notificationVisible, setNotificationVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  return (
    <section id="interruption" className="story-section interruption-section">
      <div className="section-wrap interruption-wrap">
        <Reveal className="class-rep-badge">
          <span className="badge-dot" />
          ONE LAST THING, MADAM CLASS REP
        </Reveal>
        <Reveal className="interruption-copy">
          <h2>
            I have a very important question, and for once, it has absolutely
            nothing to do with <em>class announcements, assignments or software engineering.</em>
          </h2>
          <div className="notification-area" aria-live="polite">
            <AnimatePresence>
              {notificationVisible && (
                <motion.div
                  className="mini-notification"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                >
                  <span className="notification-icon"><Bell size={16} /></span>
                  <span><strong>New notification</strong><small>From Zidane · just now</small></span>
                  <button type="button" aria-label="Dismiss notification" onClick={() => setNotificationVisible(false)}>×</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {!revealed ? (
            <motion.button
              type="button"
              className="button button-primary interruption-button"
              onClick={onReveal}
              whileHover={reducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View important question <ArrowDown size={16} />
            </motion.button>
          ) : (
            <motion.div
              className="deadline-reveal"
              initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p>Don&apos;t worry. This one doesn&apos;t come with a deadline. 😂</p>
              <span className="deadline-next">The important question is one step away.</span>
            </motion.div>
          )}
        </Reveal>
        <div className="interruption-footer"><span>NO CAT. NO QUIZ. JUST A QUESTION.</span><span>06 — THE PLOT THICKENS</span></div>
      </div>
    </section>
  );
}
