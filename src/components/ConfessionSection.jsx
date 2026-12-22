import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Heart, Share2, Sparkles } from "lucide-react";
import Reveal from "./Reveal.jsx";

const messageParagraphs = [
  "Honestly, I wasn't always sure I was ready for commitment. The thought of it used to scare me a little.",
  "But somewhere along the way, spending time with you started becoming one of my favourite parts of the day.",
  "You have this way of making me feel comfortable being myself. I'm usually an introvert, but around you, I somehow become a completely different person.",
  "I love your energy, your humour, your kindness and even the little sarcastic moments when I deliberately get on your nerves.",
  "I can't promise that I know exactly what the future holds, but I know that I'd genuinely love to explore it with you.",
];

export default function ConfessionSection({ answer, onYes, onNo }) {
  const reducedMotion = useReducedMotion();
  const arenaRef = useRef(null);
  const [noPosition, setNoPosition] = useState({ x: 34, y: 56 });

  const dodgeNoButton = (event) => {
    const arena = arenaRef.current;
    if (!arena || window.matchMedia("(hover: none)").matches || reducedMotion) return;

    const arenaBounds = arena.getBoundingClientRect();
    const buttonBounds = event.currentTarget.getBoundingClientRect();
    const maxX = Math.max(0, arenaBounds.width - buttonBounds.width);
    const maxY = Math.max(0, arenaBounds.height - buttonBounds.height);
    const pointerX = event.clientX - arenaBounds.left;
    const pointerY = event.clientY - arenaBounds.top;

    setNoPosition({
      x: pointerX < noPosition.x + buttonBounds.width / 2 ? maxX : 0,
      y: pointerY < noPosition.y + buttonBounds.height / 2 ? maxY : 0,
    });
  };

  useEffect(() => {
    if (answer !== "yes") return undefined;
    const timer = window.setInterval(() => {
      const heart = document.createElement("span");
      heart.className = "celebration-heart";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = Math.random() > 0.5 ? "♥" : "✦";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.animationDuration = `${4 + Math.random() * 3}s`;
      document.body.appendChild(heart);
      window.setTimeout(() => heart.remove(), 7200);
    }, reducedMotion ? 1800 : 650);
    return () => window.clearInterval(timer);
  }, [answer, reducedMotion]);

  return (
    <section id="confession" className={`story-section confession-section${answer === "yes" ? " confession-yes" : ""}`}>
      <div className="confession-glow" aria-hidden="true" />
      <div className="section-wrap confession-wrap">
        <AnimatePresence mode="wait">
          {answer === "yes" ? (
            <motion.div
              className="answer-card answer-yes"
              key="yes"
              initial={{ opacity: 0, y: reducedMotion ? 0 : 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.55 }}
              role="status"
              aria-live="polite"
            >
              <span className="success-icon"><Heart size={25} fill="currentColor" /></span>
              <span className="eyebrow">THE BEST POSSIBLE PLOT TWIST</span>
              <h2>WAIT... SHE SAID YES?! <span>🥹🤎</span></h2>
              <p className="success-lead">Well, this might just be the beginning of something beautiful.</p>
              <p>Officially upgrading FAZID from a name to a story.</p>
              <div className="success-divider"><Sparkles size={16} /></div>
              <p className="success-thanks">Thank you for giving this a chance. I can&apos;t wait to make more memories with you.</p>
              <span className="success-signature">— Zidane</span>
              <AnswerShare answer={answer} />
            </motion.div>
          ) : answer === "no" ? (
            <motion.div
              className="answer-card answer-no"
              key="no"
              initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              aria-live="polite"
            >
              <span className="success-icon"><Heart size={23} /></span>
              <span className="eyebrow">THANK YOU FOR BEING HONEST</span>
              <h2>Thank you, Faith.</h2>
              <p className="no-humor">No CAT. No deadline. Just an honest answer.</p>
              <p>Thank you for being honest with me, Faith. I&apos;m glad I got to tell you how I feel. You deserve honesty, always. 🤎</p>
              <span className="success-signature">— Zidane</span>
              <AnswerShare answer={answer} />
            </motion.div>
          ) : (
            <motion.div
              className="confession-content"
              key="question"
              initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Reveal className="confession-heading">
                <span className="eyebrow">07 — THE THING I CAME TO SAY</span>
                <h2>Faith, there&apos;s something<br />I&apos;ve been wanting to tell you.</h2>
              </Reveal>
              <div className="confession-letter">
                {messageParagraphs.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.06} className="letter-paragraph">
                    <p>{paragraph}</p>
                  </Reveal>
                ))}
                <Reveal className="letter-intro"><p>So, Faith...</p></Reveal>
              </div>
              <Reveal className="big-question">
                <span className="question-flourish" aria-hidden="true">✳</span>
                <h3>Will you be my girlfriend?</h3>
                <p>No pressure. Just me, being honest about how I feel.</p>
              </Reveal>
              <Reveal className="answer-buttons">
                <motion.button
                  type="button"
                  className="button button-yes"
                  onClick={onYes}
                  whileHover={reducedMotion ? undefined : { y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  YES, ABSOLUTELY! <span>🤎</span>
                </motion.button>
                <div className="no-button-arena" ref={arenaRef}>
                  <motion.button
                    type="button"
                    className="button button-no"
                    onMouseEnter={dodgeNoButton}
                    onClick={onNo}
                    animate={noPosition}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  >
                    NO <span>🙈</span>
                  </motion.button>
                </div>
              </Reveal>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function AnswerShare({ answer }) {
  const [shareStatus, setShareStatus] = useState("");
  const message =
    answer === "yes"
      ? "Faith said YES to becoming Zidane's girlfriend. 🥹🤎"
      : "Faith answered NO to Zidane's question. Thank you for respecting her answer. 🤎";

  const shareAnswer = async () => {
    setShareStatus("");
    try {
      if (navigator.share) {
        await navigator.share({ title: "FAZID", text: message });
        setShareStatus("Thanks for sharing your answer with Zidane.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);
        setShareStatus("Answer copied. Paste it into a message to Zidane.");
      } else {
        setShareStatus("Sharing isn't available here. Copy the message above and send it to Zidane.");
      }
    } catch (error) {
      if (error?.name === "AbortError") return;
      setShareStatus("Couldn't share automatically. Copy the message above and send it to Zidane.");
    }
  };

  return (
    <div className="answer-share">
      <p className="answer-share-note">This stays on her screen unless she chooses to share it.</p>
      <p className="answer-share-text">{message}</p>
      <button className="button button-share" type="button" onClick={shareAnswer}>
        <Share2 size={16} aria-hidden="true" />
        Share answer with Zidane
      </button>
      <p className="share-status" role="status" aria-live="polite">{shareStatus}</p>
    </div>
  );
}
