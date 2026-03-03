import { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Radio } from "lucide-react";
import { useSettings } from "@/hooks/use-settings";
import { useAudio } from "@/hooks/use-audio";
import { useTheme } from "@/hooks/use-theme";
import { Visualizer } from "@/components/Visualizer";
import { PlayerBar } from "@/components/PlayerBar";
import { SettingsModal } from "@/components/SettingsModal";

export default function Home() {
  const { data: settings, isLoading: isSettingsLoading, error: settingsError } = useSettings();
  const audioContext = useAudio(settings?.streamUrl);
  const { activeColor } = useTheme(); // Just to initialize theme on mount
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      
      {/* Background Ambient Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px] opacity-10 pointer-events-none transition-colors duration-1000"
        style={{ backgroundColor: `hsl(${activeColor.value})` }}
      />

      {/* Top Header */}
      <header className="relative z-10 w-full p-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden">
            <Radio className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl text-foreground font-display font-bold uppercase tracking-wider">
              100% <span className="text-primary">TURBOS</span>
            </h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] -mt-1">
              Online Station
            </p>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setIsSettingsOpen(true)}
          className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-foreground hover:text-primary transition-colors hover:scale-105 active:scale-95 border border-border"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5" />
        </motion.button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10 pb-32 px-4">
        
        {/* Error State */}
        {settingsError && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <div className="inline-flex w-16 h-16 rounded-full bg-destructive/10 items-center justify-center mb-4">
              <Radio className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Station Offline</h2>
            <p className="text-muted-foreground">
              Unable to connect to the broadcast server. Please try again later.
            </p>
          </motion.div>
        )}

        {/* Player Visualizer State */}
        {!settingsError && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <Visualizer isPlaying={audioContext.isPlaying} />
            
            <div className="mt-12 text-center space-y-2">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground tracking-widest text-glow">
                100% <span className="text-primary">TURBOS</span>
              </h2>
              <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm">
                Live 24/7 • High Fidelity
              </p>
            </div>
          </motion.div>
        )}

      </main>

      {/* Bottom Player Bar */}
      <PlayerBar
        isPlaying={audioContext.isPlaying}
        isLoading={audioContext.isLoading || isSettingsLoading}
        error={audioContext.error}
        volume={audioContext.volume}
        onTogglePlay={audioContext.togglePlay}
        onVolumeChange={audioContext.setVolume}
        disabled={isSettingsLoading || !!settingsError || !settings?.streamUrl}
      />

      {/* Modals */}
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
      
    </div>
  );
}
