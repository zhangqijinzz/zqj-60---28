import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Waves, Send, Shell } from 'lucide-react';
import { GazeButton } from '@/components/common/GazeButton';
import { OceanCanvas } from '@/components/driftbottle/OceanCanvas';
import { BottleModal } from '@/components/driftbottle/BottleModal';
import { DriftBottleToast } from '@/components/driftbottle/DriftBottleToast';
import { OceanTab } from '@/components/driftbottle/tabs/OceanTab';
import { ThrowTab } from '@/components/driftbottle/tabs/ThrowTab';
import { BeachTab } from '@/components/driftbottle/tabs/BeachTab';
import { cn } from '@/lib/utils';
import type { TabType } from '@/stores/driftBottleStore';
import { useDriftBottleStore } from '@/stores/driftBottleStore';

export default function DriftBottlePage() {
  const navigate = useNavigate();

  const {
    activeTab,
    selectedBottle,
    floatingBottles,
    myBottles,
    isLoadingMyBottles,
    throwAnimation,
    toast,
    selectedEmotion,
    setActiveTab,
    setSelectedBottle,
    setSelectedEmotion,
    generateFloatingBottles,
    loadMyBottles,
    handleGazeStart,
    handleGazeEnd,
    handleWarm,
    handleResonate,
    handleDrift,
    handleRecordingComplete,
    cleanupGazeTimers,
  } = useDriftBottleStore();

  useEffect(() => {
    generateFloatingBottles();
    return cleanupGazeTimers;
  }, [generateFloatingBottles, cleanupGazeTimers]);

  useEffect(() => {
    if (activeTab === 'beach') {
      loadMyBottles();
    }
  }, [activeTab, loadMyBottles]);

  const TABS = useMemo(
    () => [
      { id: 'ocean' as TabType, label: '海面', icon: <Waves className="w-5 h-5" /> },
      { id: 'throw' as TabType, label: '扔瓶子', icon: <Send className="w-5 h-5" /> },
      { id: 'beach' as TabType, label: '我的海滩', icon: <Shell className="w-5 h-5" /> },
    ],
    []
  );

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <OceanCanvas />

      <AnimatePresence>
        {toast && <DriftBottleToast message={toast.message} type={toast.type} />}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <GazeButton
            variant="ghost"
            className="!min-h-[56px] !min-w-[56px] !w-14 !h-14 !p-0 !rounded-2xl"
            icon={<ArrowLeft className="w-6 h-6" />}
            onActivate={() => navigate('/')}
          >
            <span className="sr-only">返回</span>
          </GazeButton>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-100 via-white to-purple-200 bg-clip-text text-transparent">
              病友漂流瓶
            </h1>
            <p className="text-white/40 text-sm mt-1">匿名心声，温暖共鸣</p>
          </motion.div>

          <div className="w-14" />
        </div>

        <div className="px-6 mb-6">
          <div className="relative flex p-1.5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 max-w-md mx-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300',
                  activeTab === tab.id
                    ? 'text-white'
                    : 'text-white/50 hover:text-white/80'
                )}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-white/15"
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  />
                )}
                <span className="relative z-10">{tab.icon}</span>
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 px-6 pb-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'ocean' && (
              <OceanTab
                floatingBottles={floatingBottles}
                onGazeStart={handleGazeStart}
                onGazeEnd={handleGazeEnd}
              />
            )}

            {activeTab === 'throw' && (
              <ThrowTab
                throwAnimation={throwAnimation}
                selectedEmotion={selectedEmotion}
                onSelectEmotion={setSelectedEmotion}
                onRecordingComplete={handleRecordingComplete}
              />
            )}

            {activeTab === 'beach' && (
              <BeachTab
                myBottles={myBottles}
                isLoading={isLoadingMyBottles}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      <BottleModal
        bottle={selectedBottle}
        onClose={() => setSelectedBottle(null)}
        onWarm={handleWarm}
        onResonate={handleResonate}
        onDrift={handleDrift}
      />
    </div>
  );
}
