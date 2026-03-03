import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Loader2, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

interface PlayerBarProps {
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  volume: number;
  onTogglePlay: () => void;
  onVolumeChange: (vol: number) => void;
  disabled: boolean;
}

export function PlayerBar({ 
  isPlaying, 
  isLoading, 
  error, 
  volume, 
  onTogglePlay, 
  onVolumeChange,
  disabled 
}: PlayerBarProps) {
  const [showVolume, setShowVolume] = useState(false);

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", damping: 25, stiffness: 200, delay: 0.2 }}
      className="fixed bottom-0 left-0 right-0 z-40 p-4 sm:p-6 sm:pb-8 flex justify-center pointer-events-none"
    >
      <div className="glass-panel w-full max-w-2xl rounded-3xl p-3 sm:p-4 flex items-center justify-between pointer-events-auto">
        
        {/* Left section: Status / Error */}
        <div className="flex-1 flex items-center px-2 sm:px-4">
          {error ? (
            <span className="text-destructive text-sm font-medium">{error}</span>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {/* Equalizer bars indicator */}
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-primary rounded-full"
                    animate={{
                      height: isPlaying ? [8, 16, 8] : 4,
                      opacity: isPlaying ? 1 : 0.3
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-white uppercase tracking-wider">
                  {isLoading ? 'Connecting...' : (isPlaying ? 'On Air' : 'Ready')}
                </p>
                <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                  High Quality Stream
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Center section: Play Button */}
        <div className="flex-shrink-0 relative">
          <button
            onClick={onTogglePlay}
            disabled={disabled}
            className={`
              w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center
              bg-gradient-to-br from-primary to-primary/80 text-primary-foreground
              shadow-[0_0_30px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.5)]
              hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            {isLoading ? (
              <Loader2 className="w-8 h-8 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-8 h-8 fill-current" />
            ) : (
              <Play className="w-8 h-8 fill-current ml-1" />
            )}
          </button>
          
          {/* Decorative pulse when playing */}
          {isPlaying && (
            <motion.div 
              className="absolute inset-0 rounded-full border border-primary/50 pointer-events-none"
              animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </div>

        {/* Right section: Volume */}
        <div className="flex-1 flex items-center justify-end px-2 sm:px-4">
          <div 
            className="flex items-center gap-2"
            onMouseEnter={() => setShowVolume(true)}
            onMouseLeave={() => setShowVolume(false)}
          >
            <AnimatePresence>
              {showVolume && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 100, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="overflow-hidden flex items-center"
                >
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-primary
                      [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 
                      [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:rounded-full"
                  />
                </motion.div>
              )}
            </AnimatePresence>
            
            <button 
              onClick={() => onVolumeChange(volume === 0 ? 1 : 0)}
              className="p-2.5 rounded-full hover:bg-white/5 text-white/70 hover:text-white transition-colors"
            >
              {volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
