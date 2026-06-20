import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Flower2, Sparkles, Leaf } from 'lucide-react';
import { VoiceRecorder } from '@/components/common/VoiceRecorder';
import type { EmotionType } from '@/types';

const EMOTION_OPTIONS = [
  { key: 'warm' as EmotionType, label: '温暖', icon: Heart, color: 'amber' },
  { key: 'miss' as EmotionType, label: '思念', icon: Flower2, color: 'rose' },
  { key: 'encourage' as EmotionType, label: '鼓励', icon: Sparkles, color: 'cyan' },
  { key: 'peaceful' as EmotionType, label: '宁静', icon: Leaf, color: 'emerald' },
] as const;

const COLORS: Record<string, { active: string; hover: string }> = {
  amber: {
    active: 'from-amber-400/30 to-orange-400/30 border-amber-400/50 text-amber-200',
    hover: 'hover:bg-amber-400/10 hover:border-amber-400/30',
  },
  rose: {
    active: 'from-rose-400/30 to-pink-400/30 border-rose-400/50 text-rose-200',
    hover: 'hover:bg-rose-400/10 hover:border-rose-400/30',
  },
  cyan: {
    active: 'from-cyan-400/30 to-blue-400/30 border-cyan-400/50 text-cyan-200',
    hover: 'hover:bg-cyan-400/10 hover:border-cyan-400/30',
  },
  emerald: {
    active: 'from-emerald-400/30 to-teal-400/30 border-emerald-400/50 text-emerald-200',
    hover: 'hover:bg-emerald-400/10 hover:border-emerald-400/30',
  },
};

interface ThrowTabProps {
  throwAnimation: boolean;
  selectedEmotion: EmotionType;
  onSelectEmotion: (emotion: EmotionType) => void;
  onRecordingComplete: (blob: Blob, duration: number, transcript?: string) => Promise<void>;
}

export function ThrowTab({ throwAnimation, selectedEmotion, onSelectEmotion, onRecordingComplete }: ThrowTabProps) {
  return (
    <motion.div
      key="throw"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="relative w-full max-w-2xl mx-auto py-8"
    >
      <AnimatePresence mode="wait">
        {throwAnimation ? (
          <motion.div
            key="animation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative h-[500px] flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ y: -100, opacity: 0, scale: 0.5 }}
              animate={{
                y: [0, 150, 400],
                opacity: [1, 1, 0],
                scale: [1, 1.2, 0.3],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                ease: [0.4, 0, 0.6, 1],
                times: [0, 0.5, 1],
              }}
              className="relative"
            >
              <div
                className="absolute inset-0 blur-3xl scale-150"
                style={{
                  background:
                    'radial-gradient(circle, rgba(34,211,238,0.5) 0%, rgba(167,139,250,0.3) 40%, transparent 70%)',
                }}
              />
              <svg viewBox="0 0 64 96" className="w-24 h-36 relative z-10">
                <path
                  d="M26 4 Q28 2 32 2 Q36 2 38 4 L38 16 Q34 18 32 18 Q30 18 26 16 Z"
                  fill="rgba(255,255,255,0.3)"
                  stroke="rgba(180,220,255,0.6)"
                  strokeWidth="1.5"
                />
                <path
                  d="M24 16 L24 22 Q16 26 16 38 L16 80 Q16 92 32 92 Q48 92 48 80 L48 38 Q48 26 40 22 L40 16 Q36 18 32 18 Q28 18 24 16 Z"
                  fill="rgba(200,240,255,0.2)"
                  stroke="rgba(180,220,255,0.6)"
                  strokeWidth="1.5"
                />
                <rect
                  x="26"
                  y="40"
                  width="12"
                  height="16"
                  rx="1"
                  fill="rgba(255,230,180,0.95)"
                  transform="rotate(8 32 48)"
                />
              </svg>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-12 text-white/70 text-xl"
            >
              瓶子正在飘向远方...
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-2 text-white/40 text-sm"
            >
              愿它能温暖另一个灵魂
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="recorder"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center gap-8"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-2"
            >
              <h2 className="text-2xl font-bold text-white/90 mb-2">说出你的心声</h2>
              <p className="text-white/50">
                你的声音将被匿名装入瓶中，漂向远方的朋友
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="w-full max-w-md mb-6"
            >
              <p className="text-white/70 text-sm text-center mb-3">选择瓶子的情感标签</p>
              <div className="grid grid-cols-4 gap-2">
                {EMOTION_OPTIONS.map(({ key, label, icon: Icon, color }) => {
                  const isSelected = selectedEmotion === key;
                  return (
                    <motion.button
                      key={key}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onSelectEmotion(key)}
                      className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border transition-all ${
                        isSelected
                          ? `bg-gradient-to-br ${COLORS[color].active}`
                          : `bg-white/5 border-white/10 text-white/60 ${COLORS[color].hover}`
                      }`}
                      data-gaze="true"
                    >
                      <Icon className={`w-5 h-5 ${isSelected ? '' : 'opacity-70'}`} />
                      <span className="text-xs font-medium">{label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            <div className="relative w-48 h-48 mb-4 flex items-center justify-center">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(34,211,238,0.2) 0%, rgba(167,139,250,0.1) 40%, transparent 70%)',
                }}
              />
              <motion.div
                animate={{ rotate: [0, 3, -3, 0], y: [0, -5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <svg viewBox="0 0 64 96" className="w-28 h-40 drop-shadow-[0_0_30px_rgba(34,211,238,0.4)]">
                  <defs>
                    <linearGradient id="tbGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
                      <stop offset="50%" stopColor="rgba(180,230,255,0.2)" />
                      <stop offset="100%" stopColor="rgba(140,200,255,0.3)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M26 4 Q28 2 32 2 Q36 2 38 4 L38 16 Q34 18 32 18 Q30 18 26 16 Z"
                    fill="url(#tbGlass)"
                    stroke="rgba(180,220,255,0.6)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M24 16 L24 22 Q16 26 16 38 L16 80 Q16 92 32 92 Q48 92 48 80 L48 38 Q48 26 40 22 L40 16 Q36 18 32 18 Q28 18 24 16 Z"
                    fill="url(#tbGlass)"
                    stroke="rgba(180,220,255,0.6)"
                    strokeWidth="1.5"
                  />
                </svg>
              </motion.div>
            </div>

            <VoiceRecorder
              onRecordingComplete={onRecordingComplete}
              maxDuration={180}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
