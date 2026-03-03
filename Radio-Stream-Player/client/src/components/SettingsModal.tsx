import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { activeColor, setActiveColor, availableColors, themeMode, setThemeMode } = useTheme();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-md bg-card border border-border rounded-3xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border bg-muted/20">
                <div>
                  <h2 className="text-xl font-display text-foreground">Appearance</h2>
                  <p className="text-sm text-muted-foreground mt-1">Customize your radio experience</p>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-8">
                {/* Theme Mode */}
                <div>
                  <h3 className="text-sm font-medium text-foreground mb-4 uppercase tracking-wider">Theme Mode</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setThemeMode('light')}
                      className={`
                        flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all
                        ${themeMode === 'light' 
                          ? 'border-primary bg-primary/10 text-primary' 
                          : 'border-transparent bg-muted/50 text-muted-foreground hover:bg-muted'}
                      `}
                    >
                      <Sun className="w-5 h-5" />
                      <span className="font-medium">Light</span>
                    </button>
                    <button
                      onClick={() => setThemeMode('dark')}
                      className={`
                        flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all
                        ${themeMode === 'dark' 
                          ? 'border-primary bg-primary/10 text-primary' 
                          : 'border-transparent bg-muted/50 text-muted-foreground hover:bg-muted'}
                      `}
                    >
                      <Moon className="w-5 h-5" />
                      <span className="font-medium">Dark</span>
                    </button>
                  </div>
                </div>

                {/* Theme Color */}
                <div>
                  <h3 className="text-sm font-medium text-foreground mb-4 uppercase tracking-wider">Theme Color</h3>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                    {availableColors.map((color) => {
                      const isSelected = activeColor.value === color.value;
                      return (
                        <button
                          key={color.name}
                          onClick={() => setActiveColor(color)}
                          className="group flex flex-col items-center gap-2"
                          title={color.name}
                        >
                          <div 
                            className={`
                              w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                              ${isSelected ? 'scale-110 shadow-[0_0_20px_var(--color-val)]' : 'hover:scale-105 opacity-80 hover:opacity-100'}
                            `}
                            style={{ 
                              backgroundColor: `hsl(${color.value})`,
                              '--color-val': `hsl(${color.value})`
                            } as React.CSSProperties}
                          >
                            {isSelected && <Check className="w-5 h-5 text-black" strokeWidth={3} />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              
              {/* Footer */}
              <div className="p-4 border-t border-border bg-muted/10 flex justify-end">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity active:scale-95"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
