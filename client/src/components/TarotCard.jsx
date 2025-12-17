import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cardFlip, hoverScale } from '../lib/animations';
import './TarotCard.css';

// Tarot symbols for card illustrations
const SYMBOLS = {
  past: (
    <svg viewBox="0 0 64 64" className="tarot-symbol">
      <circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="32" cy="32" r="8" fill="currentColor" />
      <path d="M32 8 L32 16 M32 48 L32 56 M8 32 L16 32 M48 32 L56 32" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  present: (
    <svg viewBox="0 0 64 64" className="tarot-symbol">
      <path d="M32 8 L38 28 L58 28 L42 40 L48 60 L32 48 L16 60 L22 40 L6 28 L26 28 Z" fill="currentColor" />
    </svg>
  ),
  future: (
    <svg viewBox="0 0 64 64" className="tarot-symbol">
      <path d="M32 4 C32 4 44 20 44 32 C44 44 38.6 52 32 52 C25.4 52 20 44 20 32 C20 20 32 4 32 4 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="32" cy="32" r="6" fill="currentColor" />
      <path d="M32 56 L28 64 L32 60 L36 64 Z" fill="currentColor" />
    </svg>
  ),
};

const POSITION_LABELS = {
  past: 'Past',
  present: 'Present',
  future: 'Future',
};

const POSITION_SUBTITLES = {
  past: 'What this document is really about',
  present: 'What it is trying to achieve',
  future: 'What will likely go wrong next',
};

export default function TarotCard({
  card,
  position,
  isRevealed = false,
  delay = 0,
  layoutId
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    if (isRevealed && !isFlipped) {
      const timer = setTimeout(() => setIsFlipped(true), delay);
      return () => clearTimeout(timer);
    }
  }, [isRevealed, delay, isFlipped]);

  return (
    <motion.div
      className="tarot-card-container"
      layoutId={layoutId}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, delay: delay / 1000, ease: [0.4, 0, 0.2, 1] }}
      {...hoverScale}
    >
      <div className={`tarot-card ${isFlipped ? 'flipped' : ''}`}>
        {/* Card Back */}
        <motion.div
          className="card-face card-back"
          initial={false}
        >
          <div className="card-back-pattern">
            <div className="pattern-inner">
              <div className="mystical-eye">
                <svg viewBox="0 0 100 60" className="eye-svg">
                  <ellipse cx="50" cy="30" rx="45" ry="25" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="50" cy="30" r="15" fill="currentColor" />
                  <circle cx="50" cy="30" r="6" fill="var(--color-void)" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card Front */}
        <motion.div
          className={`card-face card-front position-${position}`}
          initial={false}
        >
          <div className="card-header">
            <span className="position-label">{POSITION_LABELS[position]}</span>
            <span className="position-subtitle">{POSITION_SUBTITLES[position]}</span>
          </div>

          <div className="card-illustration">
            {SYMBOLS[position]}
          </div>

          <div className="card-content">
            <h3 className="card-name">{card?.name || 'The Unknown'}</h3>
            <p className="card-meaning">{card?.meaning || 'The spirits are silent...'}</p>
          </div>

          <div className="card-footer">
            <div className="card-ornament" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
