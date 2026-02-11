"use client"

import { motion } from "framer-motion"
import { Brain, ChevronDown, ChevronUp } from "lucide-react"
import { getTimingForLevel } from "@/hooks/use-dual-nback"

interface WelcomeScreenProps {
  nLevel: number
  onNLevelChange: (n: number) => void
  onStart: () => void
}

export function WelcomeScreen({ nLevel, onNLevelChange, onStart }: WelcomeScreenProps) {
  const timing = getTimingForLevel(nLevel)
  const intervalSec = (timing.interval / 1000).toFixed(1)

  return (
    <motion.div
      className="flex flex-col items-center gap-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Icon */}
      <motion.div
        className="relative"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl scale-150" />
        <Brain className="relative w-16 h-16 text-primary/80" strokeWidth={1.2} />
      </motion.div>

      {/* Title */}
      <motion.div
        className="flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <h1 className="text-2xl sm:text-3xl font-light tracking-wider text-foreground text-balance text-center">
          Dual N-Back
        </h1>
        <p className="text-muted-foreground/70 text-sm tracking-wide font-light text-center max-w-[280px] leading-relaxed">
          ワーキングメモリを鍛える脳トレーニング
        </p>
      </motion.div>

      {/* ルール説明 */}
      <motion.div
        className="max-w-[360px] px-6 py-5 rounded-2xl bg-card/30 backdrop-blur-sm border border-border/30"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <p className="text-muted-foreground/70 text-sm leading-relaxed text-center font-medium">
          N回前に出た
          「<span className="text-primary font-semibold">位置</span>」または
          「<span className="text-accent font-semibold">文字</span>」
          と同じなら、下のボタンを押してください。
          <br />
          両方同じなら両方のボタンを押します。
        </p>
        <div className="mt-4 flex justify-center gap-5 text-xs font-mono text-muted-foreground/50 tracking-wider">
          <span>L / ← = 位置</span>
          <span>A / → = 文字</span>
        </div>
      </motion.div>

      {/* N-Level Selector */}
      <motion.div
        className="flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <div className="flex items-center gap-4">
          <span className="text-sm font-mono tracking-widest text-muted-foreground/80 uppercase font-semibold">
            レベル
          </span>
          <div className="flex items-center gap-2">
            <motion.button
              onClick={() => onNLevelChange(Math.max(1, nLevel - 1))}
              className="p-2 rounded-lg bg-card/50 border border-border/40 text-muted-foreground cursor-pointer"
              whileTap={{ scale: 0.9 }}
              whileHover={{ borderColor: "hsl(210 100% 60% / 0.4)" }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.button>
            <span className="text-2xl font-mono text-primary w-10 text-center font-bold">{nLevel}</span>
            <motion.button
              onClick={() => onNLevelChange(Math.min(9, nLevel + 1))}
              className="p-2 rounded-lg bg-card/50 border border-border/40 text-muted-foreground cursor-pointer"
              whileTap={{ scale: 0.9 }}
              whileHover={{ borderColor: "hsl(210 100% 60% / 0.4)" }}
            >
              <ChevronUp className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
        {/* スピード表示 */}
        <span className="text-xs font-mono text-muted-foreground/50 tracking-wider">
          スピード: {intervalSec}秒 / 回
        </span>
      </motion.div>

      {/* Start button */}
      <motion.button
        onClick={onStart}
        className="relative px-10 py-3 rounded-2xl bg-primary/10 border border-primary/25 text-primary text-sm font-medium tracking-wider uppercase font-mono cursor-pointer overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        whileTap={{ scale: 0.95 }}
        whileHover={{
          backgroundColor: "hsl(210 100% 60% / 0.15)",
          borderColor: "hsl(210 100% 60% / 0.4)",
        }}
      >
        {/* Ambient glow behind button */}
        <div className="absolute inset-0 bg-primary/5 blur-xl" />
        <span className="relative">Start</span>
      </motion.button>
    </motion.div>
  )
}
