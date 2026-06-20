import { motion } from 'framer-motion';
import { Shell, Calendar, Play, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DriftBottle, EmotionType } from '@/types';

const EMOTION_CONFIG: Record<EmotionType, { label: string; color: string; bg: string }> = {
  warm: { label: '温暖', color: 'text-amber-300', bg: 'from-amber-400/20 to-orange-400/20' },
  miss: { label: '思念', color: 'text-rose-300', bg: 'from-rose-400/20 to-pink-400/20' },
  encourage: { label: '鼓励', color: 'text-cyan-300', bg: 'from-cyan-400/20 to-blue-400/20' },
  peaceful: { label: '宁静', color: 'text-emerald-300', bg: 'from-emerald-400/20 to-teal-400/20' },
};

interface BeachTabProps {
  myBottles: DriftBottle[];
  isLoading: boolean;
}

export function BeachTab({ myBottles, isLoading }: BeachTabProps) {
  if (isLoading) {
    return (
      <motion.div
        key="beach"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-4xl mx-auto"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white/90 mb-2">我的海滩</h2>
          <p className="text-white/50">
            这里是你收藏和发送的每一份心意
          </p>
        </div>
        <div className="flex justify-center py-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 rounded-full border-2 border-cyan-400/30 border-t-cyan-400"
          />
        </div>
      </motion.div>
    );
  }

  if (myBottles.length === 0) {
    return (
      <motion.div
        key="beach"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-4xl mx-auto"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white/90 mb-2">我的海滩</h2>
          <p className="text-white/50">
            这里是你收藏和发送的每一份心意
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400/10 to-purple-400/10 border border-white/10 flex items-center justify-center mb-6">
            <Shell className="w-12 h-12 text-white/30" />
          </div>
          <p className="text-white/50 text-lg mb-2">海滩空空如也</p>
          <p className="text-white/30 text-sm">
            去海面捞一个瓶子，或扔一个属于你的吧
          </p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key="beach"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white/90 mb-2">我的海滩</h2>
        <p className="text-white/50">
          这里是你收藏和发送的每一份心意
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {myBottles.map((bottle, index) => {
          const emotion = bottle.emotion ? EMOTION_CONFIG[bottle.emotion] : null;
          const dateStr = new Date(bottle.createdAt).toLocaleDateString('zh-CN');
          const timeStr = new Date(bottle.createdAt).toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <motion.div
              key={bottle.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, type: 'spring' }}
              className="group relative"
            >
              <div
                className="absolute -inset-0.5 rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity"
                style={{
                  background: bottle.isSentByMe
                    ? 'linear-gradient(135deg, rgba(251,191,36,0.3), rgba(251,113,133,0.2))'
                    : 'linear-gradient(135deg, rgba(34,211,238,0.3), rgba(167,139,250,0.2))',
                }}
              />

              <div className="relative rounded-2xl bg-gradient-to-br from-[#1a2847]/90 to-[#0f1a3d]/90 border border-white/10 backdrop-blur-sm p-5 overflow-hidden">
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl"
                  style={{
                    background: bottle.isSentByMe
                      ? 'rgba(251,191,36,0.1)'
                      : 'rgba(34,211,238,0.1)',
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0',
                          bottle.isSentByMe
                            ? 'bg-gradient-to-br from-amber-400/20 to-rose-400/20 border border-amber-400/20'
                            : 'bg-gradient-to-br from-cyan-400/20 to-purple-400/20 border border-cyan-400/20'
                        )}
                      >
                        <Shell
                          className={cn(
                            'w-5 h-5',
                            bottle.isSentByMe ? 'text-amber-300' : 'text-cyan-300'
                          )}
                        />
                      </div>
                      <div>
                        <div className="text-white/90 font-medium">
                          {bottle.fromAnonymous}
                        </div>
                        <div className="flex items-center gap-2 text-white/40 text-xs mt-0.5">
                          <Calendar className="w-3 h-3" />
                          <span>{dateStr} {timeStr}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {emotion && (
                        <span
                          className={cn(
                            'px-2.5 py-1 rounded-full text-xs font-medium border border-white/10',
                            emotion.color,
                            emotion.bg
                          )}
                        >
                          {emotion.label}
                        </span>
                      )}
                      {bottle.isSentByMe && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-400/10 text-amber-300 border border-amber-400/20">
                          我发出的
                        </span>
                      )}
                      {bottle.isCollected && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-400/10 text-emerald-300 border border-emerald-400/20">
                          已收藏
                        </span>
                      )}
                    </div>
                  </div>

                  {bottle.content && (
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-3 mb-4">
                      {bottle.content}
                    </p>
                  )}

                  <div className="flex items-center gap-4 text-white/40 text-xs pt-3 border-t border-white/5">
                    {bottle.voiceBlobUrl && (
                      <div className="flex items-center gap-1.5">
                        <Play className="w-3 h-3" />
                        <span>{Math.floor(bottle.duration / 60)}分{bottle.duration % 60}秒</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      <span>
                        {bottle.duration >= 60
                          ? `${Math.floor(bottle.duration / 60)}分${bottle.duration % 60}秒`
                          : `${bottle.duration}秒`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
