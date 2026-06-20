import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { FloatingBottle as FloatingBottleType } from '@/stores/driftBottleStore';

interface FloatingBottleProps {
  bottle: FloatingBottleType;
  onGazeStart: (id: string) => void;
  onGazeEnd: (id: string) => void;
}

export function FloatingBottle({ bottle, onGazeStart, onGazeEnd }: FloatingBottleProps) {
  return (
    <motion.div
      key={bottle.id}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: bottle.delay * 0.3, type: 'spring' }}
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
      style={{
        left: `${bottle.x}%`,
        top: `${bottle.y}%`,
      }}
    >
      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [bottle.rotation - 3, bottle.rotation + 3, bottle.rotation - 3],
        }}
        transition={{
          duration: bottle.duration,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div
          data-gaze="true"
          data-gaze-id={bottle.id}
          onMouseEnter={() => onGazeStart(bottle.id)}
          onMouseLeave={() => onGazeEnd(bottle.id)}
          className={cn(
            'relative w-20 h-28 flex items-center justify-center',
            bottle.loading && 'pointer-events-none'
          )}
        >
          <div
            className="absolute inset-0 rounded-full blur-2xl transition-opacity duration-300"
            style={{
              background:
                bottle.isGazing || bottle.gazeProgress > 0
                  ? 'radial-gradient(circle, rgba(34,211,238,0.6) 0%, rgba(167,139,250,0.35) 40%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(34,211,238,0.4) 0%, rgba(167,139,250,0.2) 40%, transparent 70%)',
            }}
          />
          <motion.div
            animate={{
              opacity: bottle.isGazing ? [0.6, 1, 0.6] : [0.6, 1, 0.6],
            }}
            transition={{
              duration: bottle.isGazing ? 1 : 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={cn(
              'absolute -inset-2 rounded-full border-2 transition-colors duration-300',
              bottle.isGazing ? 'border-cyan-400/50' : 'border-cyan-400/20'
            )}
          />

          {bottle.gazeProgress > 0 && (
            <svg
              className="absolute inset-0 w-20 h-28 -rotate-90 pointer-events-none z-20"
              viewBox="0 0 80 112"
            >
              <circle
                cx="40"
                cy="56"
                r="50"
                fill="none"
                stroke="rgba(34,211,238,0.25)"
                strokeWidth="2"
              />
              <circle
                cx="40"
                cy="56"
                r="50"
                fill="none"
                stroke="url(#gazeGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 50}
                strokeDashoffset={2 * Math.PI * 50 * (1 - bottle.gazeProgress)}
                className="transition-all duration-75"
              />
              <defs>
                <linearGradient id="gazeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
            </svg>
          )}

          <svg
            viewBox="0 0 64 96"
            className={cn(
              'relative z-10 w-16 h-24 transition-all duration-300',
              bottle.isGazing
                ? 'drop-shadow-[0_0_30px_rgba(34,211,238,0.8)]'
                : 'drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]'
            )}
          >
            <defs>
              <linearGradient id="bottleGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                <stop offset="50%" stopColor="rgba(180,230,255,0.15)" />
                <stop offset="100%" stopColor="rgba(140,200,255,0.25)" />
              </linearGradient>
              <linearGradient id="bottleHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>

            <path
              d="M26 4 Q28 2 32 2 Q36 2 38 4 L38 16 Q34 18 32 18 Q30 18 26 16 Z"
              fill="url(#bottleGlass)"
              stroke="rgba(180,220,255,0.5)"
              strokeWidth="1"
            />
            <path
              d="M24 16 L24 22 Q16 26 16 38 L16 80 Q16 92 32 92 Q48 92 48 80 L48 38 Q48 26 40 22 L40 16 Q36 18 32 18 Q28 18 24 16 Z"
              fill="url(#bottleGlass)"
              stroke="rgba(180,220,255,0.5)"
              strokeWidth="1"
            />
            <path
              d="M22 28 L20 80 Q20 86 24 88"
              fill="none"
              stroke="url(#bottleHighlight)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <g opacity={bottle.loading ? 0 : 1}>
              <rect
                x="26"
                y="40"
                width="12"
                height="16"
                rx="1"
                fill="rgba(255,230,180,0.9)"
                transform="rotate(8 32 48)"
              />
              <line
                x1="29"
                y1="46"
                x2="35"
                y2="46"
                stroke="rgba(180,120,60,0.6)"
                strokeWidth="0.5"
                transform="rotate(8 32 48)"
              />
              <line
                x1="29"
                y1="50"
                x2="34"
                y2="50"
                stroke="rgba(180,120,60,0.6)"
                strokeWidth="0.5"
                transform="rotate(8 32 48)"
              />
            </g>

            {bottle.loading && (
              <motion.circle
                cx="32"
                cy="56"
                r="6"
                fill="none"
                stroke="rgba(34,211,238,0.8)"
                strokeWidth="2"
                strokeDasharray="20 20"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '32px 56px' }}
              />
            )}
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
}
