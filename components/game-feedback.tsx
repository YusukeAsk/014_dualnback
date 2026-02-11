"use client"

import { motion, AnimatePresence } from "framer-motion"

interface GameFeedbackProps {
  feedback: "correct" | "incorrect" | null
}

export function GameFeedback({ feedback }: GameFeedbackProps) {
  return (
    <AnimatePresence>
      {feedback === "correct" && (
        <motion.div
          key="correct"
          className="fixed inset-0 pointer-events-none z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Soft edge glow */}
          <div className="absolute inset-0 border-2 border-success/30 rounded-none" />
          {/* Corner glows */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-success/10 blur-3xl" />
          <div className="absolute top-0 right-0 w-32 h-32 bg-success/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-success/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-success/10 blur-3xl" />
        </motion.div>
      )}
      {feedback === "incorrect" && (
        <motion.div
          key="incorrect"
          className="fixed inset-0 pointer-events-none z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 border-2 border-destructive/20 rounded-none" />
          <div className="absolute top-0 left-0 w-32 h-32 bg-destructive/8 blur-3xl" />
          <div className="absolute top-0 right-0 w-32 h-32 bg-destructive/8 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-destructive/8 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-destructive/8 blur-3xl" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
