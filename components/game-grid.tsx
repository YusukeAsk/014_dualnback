"use client"

import { motion, AnimatePresence } from "framer-motion"

interface GameGridProps {
  activePosition: number | null
  activeLetter: string | null
}

export function GameGrid({ activePosition, activeLetter }: GameGridProps) {
  return (
    <div className="grid grid-cols-3 gap-3 w-[340px] h-[340px] sm:w-[400px] sm:h-[400px]">
      {Array.from({ length: 9 }).map((_, index) => {
        const isActive = activePosition === index

        return (
          <div
            key={index}
            className="relative flex items-center justify-center rounded-xl border border-border/40 bg-card/30 backdrop-blur-sm overflow-hidden aspect-square"
            style={{ minHeight: "106px", maxHeight: "106px" }}
          >
            {/* Subtle resting glow */}
            <div className="absolute inset-0 bg-primary/[0.02] rounded-xl" />

            {/* Active neon glow */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{
                    enter: { duration: 0.15, ease: "easeOut" },
                    exit: { duration: 0.8, ease: "easeInOut" },
                  }}
                >
                  {/* Inner glow */}
                  <div className="absolute inset-0 rounded-xl bg-primary/30" />
                  {/* Outer bloom */}
                  <div className="absolute -inset-2 rounded-2xl bg-primary/15 blur-xl" />
                  {/* Core light */}
                  <div className="absolute inset-[20%] rounded-lg bg-primary/50 blur-md" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Grid cell border highlight */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-xl border-2 border-primary/60"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </AnimatePresence>

            {/* アクティブなマスの中にアルファベットを表示 */}
            <AnimatePresence>
              {isActive && activeLetter && (
                <motion.span
                  className="relative z-10 text-4xl sm:text-5xl font-mono font-bold text-accent/90 drop-shadow-[0_0_16px_hsl(170_80%_50%_/_0.4)]"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  {activeLetter}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
