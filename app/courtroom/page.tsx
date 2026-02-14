"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { courtroomMoments } from "@/data/courtroom-moments";

export default function CourtroomPage() {
  const [selectedMoment, setSelectedMoment] = useState<number | null>(null);
  const [revealedQuotes, setRevealedQuotes] = useState<Set<number>>(new Set());
  const [challengeMode, setChallengeMode] = useState(false);
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [challengeResult, setChallengeResult] = useState<"correct" | "wrong" | null>(null);
  const [challengeIndex, setChallengeIndex] = useState(0);

  const selected = courtroomMoments.find((m) => m.id === selectedMoment);

  const challengeMoments = courtroomMoments.filter((m) => m.caseNameChallenge);

  const revealQuote = (id: number) => {
    setRevealedQuotes((prev) => new Set([...prev, id]));
  };

  const checkChallenge = () => {
    const current = challengeMoments[challengeIndex];
    const isCorrect = current.caseNameChallenge!
      .toLowerCase()
      .includes(challengeAnswer.toLowerCase().trim()) && challengeAnswer.trim().length > 3;
    setChallengeResult(isCorrect ? "correct" : "wrong");
  };

  const nextChallenge = () => {
    setChallengeIndex((i) => (i + 1) % challengeMoments.length);
    setChallengeAnswer("");
    setChallengeResult(null);
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-3xl mr-2 gavel-strike inline-block">🔨</span>
          <span className="bg-gradient-to-r from-[#4169E1] to-[#D4AF37] bg-clip-text text-transparent">
            Courtroom Moments
          </span>
        </h1>
        <p className="text-gray-400">Famous arguments, dramatic rulings, and historic courtroom moments</p>
      </motion.div>

      {/* Toggle */}
      <div className="flex justify-center gap-3 mb-8">
        <button
          onClick={() => setChallengeMode(false)}
          className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
            !challengeMode ? "btn-primary" : "glass-card text-gray-400 hover:text-white"
          }`}
        >
          Famous Moments
        </button>
        <button
          onClick={() => setChallengeMode(true)}
          className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
            challengeMode ? "btn-primary" : "glass-card text-gray-400 hover:text-white"
          }`}
        >
          Name That Case!
        </button>
      </div>

      {!challengeMode ? (
        <>
          {/* Moments Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            {courtroomMoments.map((moment, index) => (
              <motion.div
                key={moment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`glass-card p-5 cursor-pointer transition-all ${
                  selectedMoment === moment.id ? "!border-[#D4AF37] !bg-[rgba(212,175,55,0.08)]" : ""
                }`}
                onClick={() => setSelectedMoment(selectedMoment === moment.id ? null : moment.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{moment.emoji}</span>
                  <div className="flex items-center gap-2">
                    <span className="badge-secondary text-[10px]">{moment.year}</span>
                    <span className="badge-primary text-[10px]">{moment.category}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{moment.title}</h3>
                <p className="text-sm text-gray-400">{moment.shortDescription}</p>

                {/* Dramatic Quote Reveal */}
                <div className="mt-4">
                  {revealedQuotes.has(moment.id) ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-[rgba(65,105,225,0.08)] border border-[rgba(65,105,225,0.2)] rounded-xl p-3"
                    >
                      <p className="text-sm text-gray-200 italic">
                        &ldquo;{moment.dramaticQuote}&rdquo;
                      </p>
                      <p className="text-xs text-[#D4AF37] mt-1">— {moment.quoteAttribution}</p>
                    </motion.div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        revealQuote(moment.id);
                      }}
                      className="btn-secondary text-xs py-2"
                    >
                      Reveal Famous Quote
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Full Story */}
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                onClick={() => setSelectedMoment(null)}
              >
                <motion.div
                  initial={{ scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 20 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-card p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto !bg-[rgba(10,15,30,0.95)]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <span>{selected.emoji}</span>
                        {selected.title}
                      </h3>
                      <div className="flex gap-2 mt-1">
                        <span className="badge-secondary text-[10px]">{selected.year}</span>
                        <span className="badge-primary text-[10px]">{selected.category}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedMoment(null)}
                      className="text-gray-400 hover:text-white text-2xl"
                    >
                      &times;
                    </button>
                  </div>

                  <p className="text-gray-300 mb-4">{selected.fullStory}</p>

                  <div className="bg-[rgba(65,105,225,0.08)] border border-[rgba(65,105,225,0.2)] rounded-xl p-4 mb-4">
                    <p className="text-gray-200 italic">
                      &ldquo;{selected.dramaticQuote}&rdquo;
                    </p>
                    <p className="text-[#D4AF37] text-sm mt-2">— {selected.quoteAttribution}</p>
                  </div>

                  <div className="bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.2)] rounded-xl p-4">
                    <span className="text-[#D4AF37] font-semibold text-sm block mb-1">Impact:</span>
                    <span className="text-gray-300 text-sm">{selected.impact}</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        /* Name That Case Challenge */
        <div className="max-w-xl mx-auto">
          <div className="glass-card p-6">
            <div className="text-center mb-6">
              <span className="text-4xl block mb-2">{challengeMoments[challengeIndex].emoji}</span>
              <span className="badge-secondary">{challengeMoments[challengeIndex].year}</span>
            </div>

            <p className="text-gray-300 mb-4 text-center">
              {challengeMoments[challengeIndex].shortDescription}
            </p>

            <div className="bg-[rgba(65,105,225,0.08)] border border-[rgba(65,105,225,0.2)] rounded-xl p-4 mb-6">
              <p className="text-gray-200 italic text-center">
                &ldquo;{challengeMoments[challengeIndex].dramaticQuote}&rdquo;
              </p>
            </div>

            <div className="mb-4">
              <label className="text-sm text-gray-400 block mb-2">What is this case called?</label>
              <input
                type="text"
                value={challengeAnswer}
                onChange={(e) => setChallengeAnswer(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && checkChallenge()}
                placeholder="e.g., Brown v. Board of Education"
                className="w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(65,105,225,0.2)] rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#4169E1] transition-colors"
                disabled={challengeResult !== null}
              />
            </div>

            {challengeResult === null ? (
              <button onClick={checkChallenge} className="btn-primary w-full" disabled={!challengeAnswer.trim()}>
                Check Answer
              </button>
            ) : (
              <div>
                <div
                  className={`p-4 rounded-xl mb-4 ${
                    challengeResult === "correct"
                      ? "bg-[rgba(46,204,113,0.1)] border border-green-500/30"
                      : "bg-[rgba(231,76,60,0.1)] border border-red-500/30"
                  }`}
                >
                  <p className={`font-bold ${challengeResult === "correct" ? "text-green-400" : "text-red-400"}`}>
                    {challengeResult === "correct" ? "Correct!" : "Not quite!"}
                  </p>
                  <p className="text-gray-300 text-sm mt-1">
                    The answer is: <span className="text-[#D4AF37] font-medium">{challengeMoments[challengeIndex].caseNameChallenge}</span>
                  </p>
                </div>
                <button onClick={nextChallenge} className="btn-primary w-full">
                  Next Challenge
                </button>
              </div>
            )}

            <p className="text-center text-xs text-gray-500 mt-4">
              Challenge {challengeIndex + 1} of {challengeMoments.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
