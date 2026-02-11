"use client"

import { motion } from "framer-motion"
import { Grid3X3, Type } from "lucide-react"

interface GameControlsProps {
  onPositionPress: () => void
  onLetterPress: () => void
  disabled: boolean
}

export function GameControls({
  onPositionPress,
  onLetterPress,
  disabled,
}: GameControlsProps) {
  return (
    <div className="flex gap-6">
      <motion.button
        onClick={onPositionPress}
        disabled={disabled}
        className="flex flex-col items-center gap-2 px-8 py-4 rounded-2xl bg-primary/10 border border-primary/20 text-primary disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer select-none"
        whileTap={disabled ? {} : { scale: 0.92 }}
        whileHover={disabled ? {} : { backgroundColor: "hsl(210 100% 60% / 0.2)" }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <Grid3X3 className="w-6 h-6" />
        <span className="text-sm font-medium tracking-wider uppercase font-mono">
          Position
        </span>
        <span className="text-[9px] font-mono text-primary/40 tracking-wider">
          L / ←
        </span>
      </motion.button>

      <motion.button
        onClick={onLetterPress}
        disabled={disabled}
        className="flex flex-col items-center gap-2 px-8 py-4 rounded-2xl bg-accent/10 border border-accent/20 text-accent disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer select-none"
        whileTap={disabled ? {} : { scale: 0.92 }}
        whileHover={disabled ? {} : { backgroundColor: "hsl(170 80% 50% / 0.2)" }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <Type className="w-6 h-6" />
        <span className="text-sm font-medium tracking-wider uppercase font-mono">
          Letter
        </span>
        <span className="text-[9px] font-mono text-accent/40 tracking-wider">
          A / →
        </span>
      </motion.button>
    </div>
  )
}
