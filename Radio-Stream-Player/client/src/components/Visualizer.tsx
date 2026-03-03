import { motion } from "framer-motion";

interface VisualizerProps {
  isPlaying: boolean;
}

export function Visualizer({ isPlaying }: VisualizerProps) {
  // A stunning CSS/Framer Motion based fake visualizer
  // Creates glowing concentric rings that pulse when playing
  
  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
      {/* Outer Glow Ring 1 */}
      <motion.div
        className="absolute inset-0 rounded-full border border-primary/20 box-glow"
        animate={{
          scale: isPlaying ? [1, 1.2, 1] : 1,
          opacity: isPlaying ? [0.3, 0.8, 0.3] : 0.3,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Middle Glow Ring 2 */}
      <motion.div
        className="absolute inset-4 rounded-full border border-primary/40"
        animate={{
          scale: isPlaying ? [1, 1.1, 1] : 1,
          opacity: isPlaying ? [0.5, 1, 0.5] : 0.5,
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.2,
        }}
      />

      {/* Inner Core */}
      <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-primary/10 to-primary/5 backdrop-blur-md border border-white/5 shadow-2xl flex items-center justify-center overflow-hidden box-glow-strong">
        
        {/* Core pulsing entity */}
        <motion.div 
          className="w-24 h-24 rounded-full bg-primary mix-blend-screen blur-xl"
          animate={{
            scale: isPlaying ? [0.8, 1.3, 0.8] : 0.8,
            opacity: isPlaying ? [0.6, 0.9, 0.6] : 0.4,
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Logo or Center text */}
        <div className="absolute z-10 text-center">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 rounded-full border-2 border-dashed border-primary/50"
          />
        </div>
        
        <div className="absolute z-20 flex flex-col items-center">
          <span className="font-display font-bold text-2xl tracking-widest text-white text-glow mix-blend-overlay">
            LIVE
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-primary/80 mt-1">
            Stream
          </span>
        </div>
      </div>
    </div>
  );
}
