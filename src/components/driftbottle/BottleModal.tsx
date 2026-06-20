import { motion, AnimatePresence } from 'framer-motion';
import { User, Calendar, X, Play, Clock, Heart, Sparkles, Anchor } from 'lucide-react';
import { GazeButton } from '@/components/common/GazeButton';
import { cn } from '@/lib/utils';
import type { DriftBottle, EmotionType } from '@/types';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';

const EMOTION_CONFIG: Record<EmotionType, { label: string; color: string; bg: string }> = {
  warm: { label: '温暖', color: 'text-amber-300', bg: 'from-amber-400/20 to-orange-400/20' },
  miss: { label: '思念', color: 'text-rose-300', bg: 'from-rose-400/20 to-pink-400/20' },
  encourage: { label: '鼓励', color: 'text-cyan-300', bg: 'from-cyan-400/20 to-blue-400/20' },
  peaceful: { label: '宁静', color: 'text-emerald-300', bg: 'from-emerald-400/20 to-teal-400/20' },
};

interface BottleModalProps {
  bottle: DriftBottle | null;
  onClose: () => void;
  onWarm: () => void;
  onResonate: () => void;
  onDrift: () => void;
}

export function BottleModal({ bottle, onClose, onWarm, onResonate, onDrift }: BottleModalProps) {
  const { isPlaying: audioPlaying, toggle: toggleAudio } = useAudioPlayer({
    src: bottle?.voiceBlobUrl,
  });

  const emotion = bottle?.emotion ? EMOTION_CONFIG[bottle.emotion] : null;
  const dateStr = bottle ? new Date(bottle.createdAt).toLocaleDateString('zh-CN') : '';
  const duration = bottle ? `${Math.floor(bottle.duration / 60)}分${bottle.duration % 60}秒` : '';

  return (
    <AnimatePresence>
      {bottle && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 40 }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cyan-400/30 via-purple-400/20 to-amber-400/30 blur-xl" />

            <div className="relative rounded-3xl bg-gradient-to-br from-[#0f1a3d]/95 via-[#1a2847]/95 to-[#0f2847]/95 border border-white/15 backdrop-blur-xl p-8 shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-400/10 rounded-full -translate-x-32 -translate-y-32 blur-3xl" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full translate-x-32 translate-y-32 blur-3xl" />

              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-white/60" />
              </button>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-400/20 border border-white/10 flex items-center justify-center">
                      <User className="w-6 h-6 text-cyan-300" />
                    </div>
                    <div>
                      <div className="text-white/90 font-medium text-lg">{bottle.fromAnonymous}</div>
                      <div className="flex items-center gap-2 text-white/40 text-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{dateStr}</span>
                      </div>
                    </div>
                  </div>
                  {emotion && (
                    <div className={cn(
                      'px-4 py-2 rounded-full bg-gradient-to-r border border-white/10',
                      emotion.bg
                    )}>
                      <span className={cn('font-medium', emotion.color)}>{emotion.label}</span>
                    </div>
                  )}
                </div>

                {bottle.voiceBlobUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center gap-4">
                      <button
                        onClick={toggleAudio}
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-400/30 border border-cyan-400/30 flex items-center justify-center hover:scale-105 transition-transform"
                      >
                        <Play className={cn('w-5 h-5 text-cyan-300 ml-0.5', audioPlaying && 'hidden')} />
                        {audioPlaying && (
                          <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 0.8, repeat: Infinity }} className="flex gap-1">
                            <span className="w-1 h-4 bg-cyan-300 rounded-full" />
                            <span className="w-1 h-5 bg-cyan-300 rounded-full" style={{ animationDelay: '0.1s' }} />
                            <span className="w-1 h-3 bg-cyan-300 rounded-full" style={{ animationDelay: '0.2s' }} />
                          </motion.div>
                        )}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                          <Clock className="w-3.5 h-3.5" />
                          <span>语音留言 · {duration}</span>
                        </div>
                        <div className="flex items-end gap-1 h-8">
                          {Array.from({ length: 20 }).map((_, i) => (
                            <motion.div
                              key={i}
                              animate={audioPlaying ? {
                                height: ['20%', `${30 + Math.random() * 70}%`, '20%'],
                              } : {}}
                              transition={audioPlaying ? {
                                duration: 0.6,
                                repeat: Infinity,
                                delay: i * 0.05,
                              } : {}}
                              className="w-1.5 rounded-full bg-gradient-to-t from-cyan-400/50 to-purple-400/50"
                              style={{ height: `${20 + Math.sin(i) * 30}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-8 p-5 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/5"
                >
                  <p className="text-white/80 text-base leading-relaxed whitespace-pre-wrap">
                    {bottle.content}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-3 gap-3"
                >
                  <GazeButton
                    variant="glow"
                    className="!min-h-[70px] !px-4 !py-3 flex-col !gap-1"
                    icon={<Heart className="w-5 h-5" />}
                    onActivate={onWarm}
                  >
                    <span className="text-sm">温暖</span>
                  </GazeButton>
                  <GazeButton
                    variant="primary"
                    className="!min-h-[70px] !px-4 !py-3 flex-col !gap-1"
                    icon={<Sparkles className="w-5 h-5" />}
                    onActivate={onResonate}
                  >
                    <span className="text-sm">共鸣</span>
                  </GazeButton>
                  <GazeButton
                    variant="ghost"
                    className="!min-h-[70px] !px-4 !py-3 flex-col !gap-1"
                    icon={<Anchor className="w-5 h-5" />}
                    onActivate={onDrift}
                  >
                    <span className="text-sm">漂流</span>
                  </GazeButton>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
