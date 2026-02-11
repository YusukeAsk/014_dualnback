"use client"

import { useState, useCallback, useRef, useEffect } from "react"

export type GamePhase = "welcome" | "countdown" | "playing" | "feedback" | "results"

export interface Trial {
  position: number // 0-8 index in 3x3 grid
  letter: string // アルファベット文字
}

export interface LevelTiming {
  interval: number // 刺激間隔(ms)
  duration: number // 刺激表示時間(ms)
}

export interface GameState {
  phase: GamePhase
  nLevel: number
  currentTrial: number
  totalTrials: number
  trials: Trial[]
  activePosition: number | null
  activeLetter: string | null
  score: {
    positionCorrect: number
    positionTotal: number
    letterCorrect: number
    letterTotal: number
  }
  feedback: "correct" | "incorrect" | null
  countdownValue: number
}

// 表示に使うアルファベット（見分けやすい8文字）
const LETTERS = ["C", "H", "K", "L", "Q", "R", "S", "T"]
const TOTAL_TRIALS = 20

// レベルごとのタイミング設定
const LEVEL_TIMING: Record<number, LevelTiming> = {
  1: { interval: 5000, duration: 2200 },
  2: { interval: 4000, duration: 1800 },
  3: { interval: 3500, duration: 1400 },
  4: { interval: 3000, duration: 1200 },
  5: { interval: 2700, duration: 1000 },
  6: { interval: 2500, duration: 900 },
  7: { interval: 2300, duration: 800 },
  8: { interval: 2100, duration: 750 },
  9: { interval: 2000, duration: 700 },
}

export function getTimingForLevel(level: number): LevelTiming {
  return LEVEL_TIMING[level] || LEVEL_TIMING[2]
}

// ─── Web Audio API 効果音 ───────────────────────────
let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext()
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume()
  }
  return audioCtx
}

function playCorrectSound() {
  try {
    const ctx = getAudioContext()
    const now = ctx.currentTime

    // 短い高音「ピン」
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = "sine"
    osc.frequency.setValueAtTime(880, now) // A5（高めの音）
    gain.gain.setValueAtTime(0.25, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12)
    osc.start(now)
    osc.stop(now + 0.12)
  } catch {
    // AudioContext が使えない環境では無視
  }
}

function playIncorrectSound() {
  try {
    const ctx = getAudioContext()
    const now = ctx.currentTime

    // 低めのブザー「ブーッ」
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = "sawtooth"
    osc.frequency.setValueAtTime(150, now)
    gain.gain.setValueAtTime(0.15, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4)
    osc.start(now)
    osc.stop(now + 0.4)
  } catch {
    // AudioContext が使えない環境では無視
  }
}
// ────────────────────────────────────────────────────

function generateTrials(n: number, count: number): Trial[] {
  const trials: Trial[] = []

  for (let i = 0; i < count; i++) {
    let position: number
    if (i >= n && Math.random() < 0.3) {
      position = trials[i - n].position
    } else {
      position = Math.floor(Math.random() * 9)
    }

    let letter: string
    if (i >= n && Math.random() < 0.3) {
      letter = trials[i - n].letter
    } else {
      letter = LETTERS[Math.floor(Math.random() * LETTERS.length)]
    }

    trials.push({ position, letter })
  }

  return trials
}

export function useDualNBack() {
  const [gameState, setGameState] = useState<GameState>({
    phase: "welcome",
    nLevel: 2,
    currentTrial: -1,
    totalTrials: TOTAL_TRIALS,
    trials: [],
    activePosition: null,
    activeLetter: null,
    score: {
      positionCorrect: 0,
      positionTotal: 0,
      letterCorrect: 0,
      letterTotal: 0,
    },
    feedback: null,
    countdownValue: 3,
  })

  // 効果音 ON/OFF
  const [soundEnabled, setSoundEnabled] = useState(true)
  const soundEnabledRef = useRef(true)

  const positionPressedRef = useRef(false)
  const letterPressedRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const trialIndexRef = useRef(-1)

  const playSfx = useCallback((type: "correct" | "incorrect") => {
    if (!soundEnabledRef.current) return
    if (type === "correct") playCorrectSound()
    else playIncorrectSound()
  }, [])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      soundEnabledRef.current = next
      return next
    })
  }, [])

  const clearTimers = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const startGame = useCallback(() => {
    // ゲーム開始時にクリックイベントで AudioContext を起動しておく
    try {
      getAudioContext()
    } catch {
      // ignore
    }

    const trials = generateTrials(gameState.nLevel, TOTAL_TRIALS)
    setGameState((prev) => ({
      ...prev,
      phase: "countdown",
      trials,
      currentTrial: -1,
      activePosition: null,
      activeLetter: null,
      score: {
        positionCorrect: 0,
        positionTotal: 0,
        letterCorrect: 0,
        letterTotal: 0,
      },
      feedback: null,
      countdownValue: 3,
    }))
    trialIndexRef.current = -1
  }, [gameState.nLevel])

  // カウントダウン
  useEffect(() => {
    if (gameState.phase !== "countdown") return

    if (gameState.countdownValue <= 0) {
      setGameState((prev) => ({ ...prev, phase: "playing" }))
      return
    }

    const timer = setTimeout(() => {
      setGameState((prev) => ({
        ...prev,
        countdownValue: prev.countdownValue - 1,
      }))
    }, 1000)

    return () => clearTimeout(timer)
  }, [gameState.phase, gameState.countdownValue])

  // トライアル進行ループ
  useEffect(() => {
    if (gameState.phase !== "playing") return

    const timing = getTimingForLevel(gameState.nLevel)

    const runTrial = (index: number) => {
      if (index >= TOTAL_TRIALS) {
        setGameState((prev) => ({
          ...prev,
          phase: "results",
          activePosition: null,
          activeLetter: null,
        }))
        return
      }

      const trial = gameState.trials[index]
      positionPressedRef.current = false
      letterPressedRef.current = false
      trialIndexRef.current = index

      // 刺激を表示
      setGameState((prev) => ({
        ...prev,
        currentTrial: index,
        activePosition: trial.position,
        activeLetter: trial.letter,
        feedback: null,
      }))

      // 刺激を非表示にする
      timerRef.current = setTimeout(() => {
        setGameState((prev) => ({
          ...prev,
          activePosition: null,
          activeLetter: null,
        }))

        // 判定 → 次のトライアルへ
        timerRef.current = setTimeout(() => {
          const n = gameState.nLevel
          if (index >= n) {
            const isPositionMatch =
              gameState.trials[index].position === gameState.trials[index - n].position
            const isLetterMatch =
              gameState.trials[index].letter === gameState.trials[index - n].letter

            // 見逃し判定（マッチなのに押さなかった、または誤押下）
            const positionMissed = isPositionMatch && !positionPressedRef.current
            const letterMissed = isLetterMatch && !letterPressedRef.current
            const positionWrong = !isPositionMatch && positionPressedRef.current
            const letterWrong = !isLetterMatch && letterPressedRef.current

            if (positionMissed || letterMissed || positionWrong || letterWrong) {
              playSfx("incorrect")
              setGameState((prev) => ({ ...prev, feedback: "incorrect" }))
              setTimeout(() => {
                setGameState((prev) => ({ ...prev, feedback: null }))
              }, 400)
            }

            setGameState((prev) => {
              const positionCorrectDelta =
                (isPositionMatch && positionPressedRef.current) ||
                (!isPositionMatch && !positionPressedRef.current)
                  ? 1
                  : 0
              const letterCorrectDelta =
                (isLetterMatch && letterPressedRef.current) ||
                (!isLetterMatch && !letterPressedRef.current)
                  ? 1
                  : 0

              return {
                ...prev,
                score: {
                  positionCorrect: prev.score.positionCorrect + positionCorrectDelta,
                  positionTotal: prev.score.positionTotal + 1,
                  letterCorrect: prev.score.letterCorrect + letterCorrectDelta,
                  letterTotal: prev.score.letterTotal + 1,
                },
              }
            })
          }

          runTrial(index + 1)
        }, timing.interval - timing.duration)
      }, timing.duration)
    }

    runTrial(0)

    return () => clearTimers()
  }, [gameState.phase]) // eslint-disable-line react-hooks/exhaustive-deps

  // Position ボタン押下
  const pressPosition = useCallback(() => {
    if (gameState.phase !== "playing") return
    if (positionPressedRef.current) return
    positionPressedRef.current = true

    const index = trialIndexRef.current
    const n = gameState.nLevel

    if (index >= n) {
      const isMatch =
        gameState.trials[index].position === gameState.trials[index - n].position
      const result = isMatch ? "correct" : "incorrect"
      playSfx(result)
      setGameState((prev) => ({
        ...prev,
        feedback: result,
      }))
    }

    setTimeout(() => {
      setGameState((prev) => ({ ...prev, feedback: null }))
    }, 400)
  }, [gameState.phase, gameState.nLevel, gameState.trials, playSfx])

  // Letter ボタン押下
  const pressLetter = useCallback(() => {
    if (gameState.phase !== "playing") return
    if (letterPressedRef.current) return
    letterPressedRef.current = true

    const index = trialIndexRef.current
    const n = gameState.nLevel

    if (index >= n) {
      const isMatch =
        gameState.trials[index].letter === gameState.trials[index - n].letter
      const result = isMatch ? "correct" : "incorrect"
      playSfx(result)
      setGameState((prev) => ({
        ...prev,
        feedback: result,
      }))
    }

    setTimeout(() => {
      setGameState((prev) => ({ ...prev, feedback: null }))
    }, 400)
  }, [gameState.phase, gameState.nLevel, gameState.trials, playSfx])

  const setNLevel = useCallback((n: number) => {
    setGameState((prev) => ({ ...prev, nLevel: n }))
  }, [])

  const resetToWelcome = useCallback(() => {
    clearTimers()
    setGameState((prev) => ({
      ...prev,
      phase: "welcome",
      currentTrial: -1,
      activePosition: null,
      activeLetter: null,
      feedback: null,
    }))
  }, [clearTimers])

  return {
    gameState,
    startGame,
    pressPosition,
    pressLetter,
    setNLevel,
    resetToWelcome,
    soundEnabled,
    toggleSound,
  }
}
