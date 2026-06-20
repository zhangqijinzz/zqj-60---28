import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ToastProps {
  message: string;
  type?: 'success' | 'info';
}

export function DriftBottleToast({ message, type }: ToastProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full border backdrop-blur-sm flex items-center gap-2"
      style={{
        background: type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(34,211,238,0.15)',
        borderColor: type === 'success' ? 'rgba(16,185,129,0.4)' : 'rgba(34,211,238,0.4)',
      }}
    >
      {type === 'success' ? (
        <Check className="w-4 h-4 text-emerald-300" />
      ) : (
        <Sparkles className="w-4 h-4 text-cyan-300" />
      )}
      <span className={cn(
        'font-medium',
        type === 'success' ? 'text-emerald-200' : 'text-cyan-200'
      )}>{message}</span>
    </motion.div>
  );
}
