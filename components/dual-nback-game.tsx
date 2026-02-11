"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Volume2, VolumeX } from "lucide-react"
import { useDualNBack } from "@/hooks/use-dual-nback"
import { GameGrid } from "./game-grid"
import { GameControls } from "./game-controls"
import { GameStatus } from "./game-status"
import { GameFeedback } from "./game-feedback"
import { WelcomeScreen } from "./welcome-screen"
import { ResultsScreen } from "./results-screen"

export function DualNBackGame() {
  const {
    gameState,
    startGame,
    pressPosition,
    pressLetter,
    setNLevel,
    resetToWelcome,
    soundEnabled,
    toggleSound,
  } = useDualNBack()

  // キーボードショートカット
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (gameState.phase === "playing") {
        if (e.key === "l" || e.key === "L" || e.key === "ArrowLeft") {
          e.preventDefault()
          pressPosition()
        } else if (e.key === "a" || e.key === "A" || e.key === "ArrowRight") {
          e.preventDefault()
          pressLetter()
        }
      } else if (gameState.phase === "welcome") {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault()
          startGame()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [gameState.phase, pressPosition, pressLetter, startGame])

  return (
    <div className="relative flex flex-col items-center justify-center min-h-dvh overflow-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background to-[hsl(225_35%_4%)]" />

      {/* Subtle ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/[0.02] rounded-full blur-3xl" />
      </div>

      {/* 効果音 ON/OFF トグル（右上） */}
      <motion.button
        onClick={toggleSound}
        className="fixed top-4 right-4 z-40 p-2.5 rounded-xl bg-card/40 backdrop-blur-md border border-border/30 text-muted-foreground cursor-pointer"
        whileTap={{ scale: 0.9 }}
        whileHover={{ borderColor: "hsl(210 100% 60% / 0.3)" }}
        title={soundEnabled ? "効果音 OFF" : "効果音 ON"}
      >
        {soundEnabled ? (
          <Volume2 className="w-4 h-4" />
        ) : (
          <VolumeX className="w-4 h-4 text-muted-foreground/50" />
        )}
      </motion.button>

      {/* Feedback overlay */}
      <GameFeedback feedback={gameState.feedback} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-4 py-8">
        <AnimatePresence mode="wait">
          {gameState.phase === "welcome" && (
            <motion.div key="welcome" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <WelcomeScreen
                nLevel={gameState.nLevel}
                onNLevelChange={setNLevel}
                onStart={startGame}
              />
            </motion.div>
          )}

          {gameState.phase === "countdown" && (
            <motion.div
              key="countdown"
              className="flex flex-col items-center justify-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.span
                key={gameState.countdownValue}
                className="text-7xl font-light text-primary/80 font-mono"
                initial={{ opacity: 0, scale: 1.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.5 }}
              >
                {gameState.countdownValue > 0 ? gameState.countdownValue : ""}
              </motion.span>
              <p className="text-muted-foreground/50 text-xs font-mono tracking-[0.3em] uppercase">
                Focus
              </p>
            </motion.div>
          )}

          {gameState.phase === "playing" && (
            <motion.div
              key="playing"
              className="flex flex-col items-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* ルール説明（コンパクト版） */}
              <motion.p
                className="text-muted-foreground/60 text-sm sm:text-base text-center max-w-[420px] leading-relaxed tracking-wide font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                {gameState.nLevel}回前と同じ「位置」or「文字」ならボタンを押す。両方同じなら両方押す。
              </motion.p>

              {/* Status bar */}
              <GameStatus
                nLevel={gameState.nLevel}
                currentTrial={gameState.currentTrial}
                totalTrials={gameState.totalTrials}
                positionScore={gameState.score.positionCorrect}
                letterScore={gameState.score.letterCorrect}
                totalScored={gameState.score.positionTotal}
              />

              {/* 3x3 Grid（文字もグリッド内に表示） */}
              <GameGrid
                activePosition={gameState.activePosition}
                activeLetter={gameState.activeLetter}
              />

              {/* Controls */}
              <GameControls
                onPositionPress={pressPosition}
                onLetterPress={pressLetter}
                disabled={gameState.phase !== "playing"}
              />

              {/* Keyboard hint */}
              <p className="text-muted-foreground/40 text-xs font-mono tracking-widest uppercase hidden sm:block">
                L / ← = 位置 · A / → = 文字
              </p>
            </motion.div>
          )}

          {gameState.phase === "results" && (
            <motion.div key="results" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <ResultsScreen
                nLevel={gameState.nLevel}
                positionCorrect={gameState.score.positionCorrect}
                letterCorrect={gameState.score.letterCorrect}
                total={gameState.score.positionTotal}
                onRestart={resetToWelcome}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
