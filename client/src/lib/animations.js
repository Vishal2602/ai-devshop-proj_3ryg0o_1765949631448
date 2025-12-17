// Animation tokens - aligned with ARCHITECTURE.md and DESIGN.md
// Framer Motion configuration for consistent animations

export const timing = {
  instant: 0,
  fast: 0.12,
  normal: 0.24,
  slow: 0.5,
  flip: 0.6,
};

export const easing = {
  smooth: [0.4, 0, 0.2, 1],
  bounce: [0.68, -0.55, 0.27, 1.55],
  spring: [0.5, 1.8, 0.5, 0.8],
};

// Card entrance animation (fade + y slide, 240ms, easeOut)
export const cardEntrance = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: {
    duration: timing.normal,
    ease: easing.smooth
  },
};

// Card flip animation (rotateY with perspective, 500-650ms spring)
export const cardFlip = {
  initial: { rotateY: 180, opacity: 0 },
  animate: { rotateY: 0, opacity: 1 },
  transition: {
    duration: timing.flip,
    type: "spring",
    stiffness: 100,
    damping: 15,
  },
};

// Hover micro-interaction (1.02 scale, subtle shadow ramp, 120ms)
export const hoverScale = {
  whileHover: {
    scale: 1.02,
    transition: { duration: timing.fast }
  },
  whileTap: {
    scale: 0.98,
    transition: { duration: timing.fast }
  },
};

// Progress bar animation
export const progressBar = {
  initial: { scaleX: 0 },
  animate: { scaleX: 1 },
  transition: {
    duration: 2,
    ease: "easeInOut"
  },
};

// Success animation (confetti/stamp pop)
export const successPop = {
  initial: { scale: 0, rotate: -180 },
  animate: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    }
  },
};

// Page transition wrapper variants
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: timing.normal,
      ease: easing.smooth,
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: timing.fast,
      ease: easing.smooth,
    }
  },
};

// Stagger children animation
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

// Dropzone animations
export const dropzoneVariants = {
  idle: {
    borderColor: "rgba(35, 35, 46, 1)",
    backgroundColor: "transparent",
    scale: 1,
  },
  hover: {
    borderColor: "rgba(157, 78, 221, 1)",
    backgroundColor: "rgba(157, 78, 221, 0.05)",
    scale: 1.01,
    transition: { duration: timing.fast },
  },
  active: {
    borderColor: "rgba(157, 78, 221, 1)",
    backgroundColor: "rgba(157, 78, 221, 0.1)",
    scale: 1.02,
    boxShadow: "0 0 20px rgba(157, 78, 221, 0.3)",
  },
};

// Pulse animation for icons
export const pulse = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// Shimmer effect for card backs
export const shimmer = {
  animate: {
    backgroundPosition: ["200% 0", "-200% 0"],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

// Button loading spinner
export const spinnerRotate = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

// Shake animation for errors
export const shake = {
  animate: {
    x: [0, -10, 10, -10, 10, 0],
    transition: {
      duration: 0.3,
    },
  },
};

// Confetti particle animation
export const confettiParticle = (index) => ({
  initial: {
    opacity: 1,
    y: 0,
    x: 0,
    rotate: 0,
    scale: 1,
  },
  animate: {
    opacity: 0,
    y: -100 - Math.random() * 100,
    x: (index % 2 === 0 ? 1 : -1) * (20 + Math.random() * 60),
    rotate: Math.random() * 360,
    scale: 0,
    transition: {
      duration: 0.8 + Math.random() * 0.4,
      ease: "easeOut",
    },
  },
});
