import { motion } from 'framer-motion';
import './AuraBadge.css';

// Aura types with colors from DESIGN.md
const AURA_CONFIG = {
  'Focus Goblin': {
    color: '#2d6a4f',
    icon: '🎯',
  },
  'Deadline Phantom': {
    color: '#9d0208',
    icon: '👻',
  },
  'Meeting Magnet': {
    color: '#fb8500',
    icon: '🧲',
  },
  'Scope Creep': {
    color: '#7209b7',
    icon: '🌊',
  },
  'Coffee Elemental': {
    color: '#6f4e37',
    icon: '☕',
  },
  'Reply All Demon': {
    color: '#d62828',
    icon: '😈',
  },
};

// Fallback for unknown auras
const DEFAULT_AURA = {
  color: '#9d4edd',
  icon: '✨',
};

export default function AuraBadge({ aura, size = 'medium' }) {
  const config = AURA_CONFIG[aura] || DEFAULT_AURA;

  return (
    <motion.div
      className={`aura-badge aura-badge--${size}`}
      style={{
        '--aura-color': config.color,
        backgroundColor: `${config.color}33`,
        borderColor: config.color,
        color: config.color,
      }}
      initial={{ opacity: 0, scale: 0.8, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
        delay: 0.3,
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 16px ${config.color}66`,
      }}
    >
      <span className="aura-icon" role="img" aria-hidden="true">
        {config.icon}
      </span>
      <span className="aura-label">{aura}</span>
    </motion.div>
  );
}
