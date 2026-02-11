"use client"

import { motion } from "framer-motion"
import { RotateCcw, TrendingUp, TrendingDown } from "lucide-react"

interface ResultsScreenProps {
  nLevel: number
  positionCorrect: number
  letterCorrect: number
  total: number
  onRestart: () => void
}

export function ResultsScreen({
  nLevel,
  positionCorrect,
  letterCorrect,
  total,
  onRestart,
}: ResultsScreenProps) {
  const posPercent = total > 0 ? Math.round((positionCorrect / total) * 100) : 0
  const ltrPercent = total > 0 ? Math.round((letterCorrect / total) * 100) : 0
  
  // 全体の正答率（位置 + 文字の合計正解数 / 合計判定数）
  const totalCorrect = positionCorrect + letterCorrect
  const totalJudgments = total * 2
  const overallPercent = totalJudgments > 0 
    ? Math.round((totalCorrect / totalJudgments) * 100) 
    : 0
  
  const isGoodScore = overallPercent >= 70

  return (
    <motion.div
      className="flex flex-col items-center gap-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
    >
      {/* Result icon */}
      <motion.div
        className="relative"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <div
          className={`absolute inset-0 rounded-full blur-2xl scale-150 ${
            isGoodScore ? "bg-success/20" : "bg-primary/20"
          }`}
        />
        {isGoodScore ? (
          <TrendingUp className="relative w-12 h-12 text-success" strokeWidth={1.5} />
        ) : (
          <TrendingDown className="relative w-12 h-12 text-primary" strokeWidth={1.5} />
        )}
      </motion.div>

      {/* Session complete */}
      <motion.p
        className="text-muted-foreground/70 text-sm tracking-[0.25em] uppercase font-mono font-semibold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        セッション完了
      </motion.p>

      {/* Overall score */}
      <motion.div
        className="flex flex-col items-center gap-2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <span className="text-sm text-muted-foreground/60 font-mono tracking-wider">
          全体の正答率
        </span>
        <div className="text-6xl font-light text-foreground font-mono">
          {overallPercent}
          <span className="text-2xl text-muted-foreground/50">%</span>
        </div>
      </motion.div>

      {/* Detailed scores */}
      <motion.div
        className="flex gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm font-mono tracking-widest text-primary uppercase font-semibold">
            位置
          </span>
          <span className="text-xl font-mono text-foreground/80 font-semibold">
            {positionCorrect}/{total}
          </span>
          <span className="text-sm text-muted-foreground/60 font-mono">{posPercent}%</span>
        </div>
        <div className="w-px bg-border/30" />
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm font-mono tracking-widest text-accent uppercase font-semibold">
            文字
          </span>
          <span className="text-xl font-mono text-foreground/80 font-semibold">
            {letterCorrect}/{total}
          </span>
          <span className="text-sm text-muted-foreground/60 font-mono">{ltrPercent}%</span>
        </div>
      </motion.div>

      {/* Level info */}
      <motion.p
        className="text-sm text-muted-foreground/50 font-mono tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        レベル N = {nLevel}
        {isGoodScore ? " — 次のレベルへ準備完了！" : " — 練習を続けましょう"}
      </motion.p>

      {/* Restart */}
      <motion.button
        onClick={onRestart}
        className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-card/50 border border-border/40 text-muted-foreground text-sm font-mono tracking-wider cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        whileTap={{ scale: 0.95 }}
        whileHover={{
          borderColor: "hsl(210 100% 60% / 0.3)",
          color: "hsl(210 100% 60%)",
        }}
      >
        <RotateCcw className="w-4 h-4" />
        もう一度
      </motion.button>
    </motion.div>
  )
}
