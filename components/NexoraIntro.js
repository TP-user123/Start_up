"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import "./NexoraIntro.css";

const letters = ["N", "E", "X", "O", "R", "A"];
const introLines = ["Ideas in motion.", "Designed for what's next."];
const SESSION_KEY = "nexora-intro-seen";

export default function NexoraIntro() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) {
        setVisible(false);
        return;
      }
    } catch {}

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      try { window.sessionStorage.setItem(SESSION_KEY, "true"); } catch {}
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      try { window.sessionStorage.setItem(SESSION_KEY, "true"); } catch {}
      setVisible(false);
    }, 3300);
    return () => window.clearTimeout(timer);
  }, []);

  function skipIntro() {
    try { window.sessionStorage.setItem(SESSION_KEY, "true"); } catch {}
    setVisible(false);
  }

  return <AnimatePresence>
    {visible && <motion.div className="nexora-intro" role="dialog" aria-modal="true" aria-label="Welcome to NEXORA"
      initial={false}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.025, filter: "blur(10px)" }}
      transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: [0.7, 0, 0.2, 1] }}>
      <div className="intro-grid" aria-hidden="true" />
      <div className="intro-halo intro-halo-a" aria-hidden="true" />
      <div className="intro-halo intro-halo-b" aria-hidden="true" />
      <div className="intro-coordinates" aria-hidden="true"><span>NX / 001</span><span>CREATIVE SYSTEM ONLINE</span></div>
      <button className="intro-skip" onClick={skipIntro} type="button" autoFocus>Skip intro <span aria-hidden="true">&#8599;</span></button>
      <div className="intro-center">
        <div className="intro-symbol-wrap">
          <motion.div className="intro-symbol" aria-hidden="true"
            initial={reduceMotion ? false : { y: -75, scale: 0.62, rotate: -12, opacity: 0 }}
            animate={reduceMotion ? { y: 0, scale: 1, rotate: 0, opacity: 1 } : { y: [ -75, 8, -17, 0 ], scale: [0.62, 1.06, 0.96, 1], rotate: [-12, 3, -2, 0], opacity: 1 }}
            transition={reduceMotion ? { duration: 0.1 } : { delay: 0.1, duration: 0.9, times: [0, 0.58, 0.8, 1], ease: [0.2, 0.8, 0.25, 1] }}>
            N<span>&#10038;</span>
          </motion.div>
          <motion.span className="intro-orbit intro-orbit-a" aria-hidden="true" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, duration: 0.8 }} />
          <motion.span className="intro-orbit intro-orbit-b" aria-hidden="true" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.52, duration: 0.8 }} />
        </div>
        <div className="intro-wordmark" aria-label="NEXORA">{letters.map((letter, index) => <motion.span key={letter} aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: reduceMotion ? 0 : 0.7 + index * 0.075, duration: reduceMotion ? 0.1 : 0.38, ease: [0.2, 0.8, 0.25, 1] }}>{letter}</motion.span>)}</div>
        <div className="intro-copy" aria-live="polite">
          {introLines.map((line, index) => <motion.p key={line} initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 1.35 + index * 0.32, duration: reduceMotion ? 0.1 : 0.48, ease: [0.2, 0.8, 0.25, 1] }}>{line}</motion.p>)}
        </div>
        <motion.div className="intro-progress" aria-hidden="true" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: reduceMotion ? 0 : 0.65, duration: reduceMotion ? 0.1 : 2.35, ease: "linear" }} />
        <motion.span className="intro-enter-label" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduceMotion ? 0 : 2.35, duration: 0.35 }}>WELCOME TO WHAT&apos;S NEXT</motion.span>
      </div>
      <div className="intro-foot" aria-hidden="true"><span>STRATEGY / DESIGN / DIGITAL</span><span>EST. FOR WHAT&apos;S NEXT <i /></span></div>
    </motion.div>}
  </AnimatePresence>;
}
