"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { legalHeroes } from "@/data/heroes";

export default function HeroesPage() {
  const [expandedHero, setExpandedHero] = useState<number | null>(null);

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-3xl mr-2">🌟</span>
          <span className="bg-gradient-to-r from-[#4169E1] to-[#D4AF37] bg-clip-text text-transparent">
            Legal Heroes
          </span>
        </h1>
        <p className="text-gray-400">Meet the pioneers who changed the world through law and justice</p>
      </motion.div>

      {/* Hero Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {legalHeroes.map((hero, index) => (
          <motion.div
            key={hero.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div
              className={`glass-card p-5 cursor-pointer transition-all h-full ${
                expandedHero === hero.id ? "!border-[#D4AF37] !bg-[rgba(212,175,55,0.08)]" : ""
              }`}
              onClick={() => setExpandedHero(expandedHero === hero.id ? null : hero.id)}
            >
              {/* Avatar */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#4169E1] to-[#D4AF37] flex items-center justify-center text-2xl shrink-0">
                  {hero.emoji}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{hero.name}</h3>
                  <span className="text-xs text-[#D4AF37]">{hero.years}</span>
                </div>
              </div>

              <p className="text-xs text-[#6389FF] font-medium mb-2">{hero.title}</p>
              <p className="text-sm text-gray-400">{hero.shortBio}</p>

              {/* Expand indicator */}
              <div className="mt-3 text-xs text-gray-500 flex items-center gap-1">
                <span>{expandedHero === hero.id ? "Click to collapse" : "Click to learn more"}</span>
                <span className={`transition-transform ${expandedHero === hero.id ? "rotate-180" : ""}`}>
                  &#9660;
                </span>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedHero === hero.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[rgba(65,105,225,0.15)] mt-4 pt-4">
                      <p className="text-sm text-gray-300 mb-4">{hero.fullBio}</p>

                      {/* Quote */}
                      <div className="bg-[rgba(65,105,225,0.08)] border border-[rgba(65,105,225,0.2)] rounded-xl p-4 mb-4">
                        <p className="text-sm text-gray-200 italic">
                          &ldquo;{hero.famousQuote}&rdquo;
                        </p>
                      </div>

                      {/* Achievements */}
                      <h4 className="text-sm font-semibold text-[#D4AF37] mb-2">Key Achievements:</h4>
                      <ul className="space-y-1.5 mb-4">
                        {hero.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-gray-300">
                            <span className="text-[#4169E1] mt-0.5">&#9733;</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>

                      {/* Fun Fact */}
                      <div className="bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.2)] rounded-xl p-3">
                        <span className="text-[#D4AF37] font-semibold text-xs">Fun Fact: </span>
                        <span className="text-gray-300 text-xs">{hero.funFact}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
