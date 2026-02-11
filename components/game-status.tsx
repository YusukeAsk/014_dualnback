"use client"

import { motion } from "framer-motion"

interface GameStatusProps {
  nLevel: number
  currentTrial: number
  totalTrials: number
  positionScore: number
  letterScore: number
  totalScored: number
}

export function GameStatus({
  nLevel,
  currentTrial,
  totalTrials,
  positionScore,
  letterScore,
  totalScored,
}: GameStatusProps) {
  const progress = Math.max(0, ((currentTrial + 1) / totalTrials) * 100)
  
  // 全体の正答率を計算（位置 + 文字の合計正解数 / 合計判定数 × 2）
  const totalCorrect = positionScore + letterScore
  const totalJudgments = totalScored * 2 // 位置と文字の両方
  const overallAccuracy = totalJudgments > 0 
    ? Math.round((totalCorrect / totalJudgments) * 100) 
    : 0

  return (
    <div className="flex flex-col gap-4 w-full max-w-[400px]">
      {/* N-Level and scores */}
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="text-sm font-mono tracking-widest uppercase font-semibold">
          レベル N = {nLevel}
        </span>
        <div className="flex gap-4 text-sm font-mono tracking-wider">
          <span>
            <span className="text-primary font-semibold">位置</span>{" "}
            {totalScored > 0 ? `${positionScore}/${totalScored}` : "--"}
          </span>
          <span>
            <span className="text-accent font-semibold">文字</span>{" "}
            {totalScored > 0 ? `${letterScore}/${totalScored}` : "--"}
          </span>
        </div>
      </div>

      {/* 全体の正答率 */}
      {totalScored > 0 && (
        <div className="text-center">
          <span className="text-sm font-mono text-foreground/80">
            正答率: <span className="text-base font-bold text-primary">{overallAccuracy}%</span>
          </span>
        </div>
      )}

      {/* Progress bar */}
      <div className="relative h-1.5 w-full rounded-full bg-border/50 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-primary/60"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        {/* Glow on progress tip */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary/40 blur-sm"
          initial={{ left: "0%" }}
          animate={{ left: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      {/* Trial counter */}
      <div className="text-center text-sm text-muted-foreground/70 font-mono tracking-widest">
        {currentTrial + 1} / {totalTrials}
      </div>
    </div>
  )
}
