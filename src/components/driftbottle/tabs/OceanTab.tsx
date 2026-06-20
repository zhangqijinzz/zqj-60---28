import { motion } from 'framer-motion';
import { FloatingBottle } from '../FloatingBottle';
import type { FloatingBottle as FloatingBottleType } from '@/stores/driftBottleStore';

interface OceanTabProps {
  floatingBottles: FloatingBottleType[];
  onGazeStart: (id: string) => void;
  onGazeEnd: (id: string) => void;
}

export function OceanTab({ floatingBottles, onGazeStart, onGazeEnd }: OceanTabProps) {
  return (
    <motion.div
      key="ocean"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="relative w-full max-w-4xl mx-auto"
      style={{ height: 'calc(100vh - 280px)', minHeight: '400px' }}
    >
      {floatingBottles.map((bottle) => (
        <FloatingBottle
          key={bottle.id}
          bottle={bottle}
          onGazeStart={onGazeStart}
          onGazeEnd={onGazeEnd}
        />
      ))}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center"
      >
        <p className="text-white/40 text-sm">
          ✨ 凝视瓶子 1.5 秒即可捞起打开
        </p>
      </motion.div>
    </motion.div>
  );
}
