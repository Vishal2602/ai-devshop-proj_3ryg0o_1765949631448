import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { hoverScale, confettiParticle } from '../lib/animations';
import './ExportButton.css';

const CONFETTI_COLORS = ['#9d4edd', '#c77dff', '#ffd700', '#ff6b6b', '#2d6a4f'];

export default function ExportButton({
  onClick,
  isLoading = false,
  isSuccess = false,
  disabled = false,
}) {
  const [showConfetti, setShowConfetti] = useState(false);

  const handleClick = async () => {
    if (!disabled && !isLoading && onClick) {
      onClick();
    }
  };

  // Trigger confetti when success state is reached
  if (isSuccess && !showConfetti) {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1500);
  }

  return (
    <div className="export-button-wrapper">
      {/* Confetti particles */}
      <AnimatePresence>
        {showConfetti && (
          <div className="confetti-container">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="confetti-particle"
                style={{
                  backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                  left: `${40 + Math.random() * 20}%`,
                }}
                {...confettiParticle(i)}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.button
        className={`export-button ${isLoading ? 'export-button--loading' : ''} ${isSuccess ? 'export-button--success' : ''}`}
        onClick={handleClick}
        disabled={disabled || isLoading}
        {...(!isLoading && !disabled ? hoverScale : {})}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: 0.6 }}
      >
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.span
              key="loading"
              className="button-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.svg
                viewBox="0 0 24 24"
                className="button-spinner"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="50, 100"
                  strokeLinecap="round"
                />
              </motion.svg>
              <span>Enchanting PDF...</span>
            </motion.span>
          ) : isSuccess ? (
            <motion.span
              key="success"
              className="button-content"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="button-icon">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
              </svg>
              <span>Download Ready!</span>
            </motion.span>
          ) : (
            <motion.span
              key="default"
              className="button-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="button-icon">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Export Enchanted PDF</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
