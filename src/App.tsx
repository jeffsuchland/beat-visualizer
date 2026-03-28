import { useEffect } from 'react';
import { useSequencerStore } from './stores/useSequencerStore';
import { initEngine } from './audio/engine';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { SequencerGrid } from './components/sequencer/SequencerGrid';
import { PadGrid } from './components/pads/PadGrid';
import { AudioVisualizer } from './components/visualizer/AudioVisualizer';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useUrlSync } from './hooks/useUrlSync';

export default function App() {
  const mode = useSequencerStore((s) => s.mode);

  useEffect(() => {
    initEngine();
  }, []);

  useKeyboardShortcuts();
  useUrlSync();

  return (
    <div className="min-h-screen flex flex-col gap-3 p-3 sm:p-4 max-w-5xl mx-auto">
      <Header />

      <main className="flex-1 flex flex-col gap-3">
        {mode === 'sequencer' ? <SequencerGrid /> : <PadGrid />}
        <AudioVisualizer />
      </main>

      <Footer />
    </div>
  );
}
