"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { lawFacts, lawyerQuotes } from "@/data/law-facts";

const navCards = [
  { href: "/legal-system", emoji: "🏛️", title: "Legal System", description: "Explore courts, judges, juries & how cases flow" },
  { href: "/quiz", emoji: "📝", title: "Law Quiz", description: "Test your legal knowledge across 6 categories" },
  { href: "/career-path", emoji: "🎓", title: "Career Path", description: "Your journey from student to lawyer or judge" },
  { href: "/procedures", emoji: "📋", title: "Procedures", description: "20 legal procedures from arraignment to appeal" },
  { href: "/heroes", emoji: "🌟", title: "Legal Heroes", description: "Meet 9 pioneers who changed the world through law" },
  { href: "/courtroom", emoji: "🔨", title: "Courtroom Moments", description: "Famous arguments & dramatic courtroom history" },
  { href: "/justice-guide", emoji: "🤖", title: "Justice Guide", description: "Chat with your AI law mentor" },
];

export default function Home() {
  const [dailyFact, setDailyFact] = useState(lawFacts[0]);
  const [currentQuote, setCurrentQuote] = useState(lawyerQuotes[0]);

  useEffect(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    setDailyFact(lawFacts[dayOfYear % lawFacts.length]);
    setCurrentQuote(lawyerQuotes[dayOfYear % lawyerQuotes.length]);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => {
        const currentIndex = lawyerQuotes.findIndex((q) => q.id === prev.id);
        return lawyerQuotes[(currentIndex + 1) % lawyerQuotes.length];
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        {/* Animated Scales */}
        <div className="text-7xl mb-6 scale-balance inline-block">⚖️</div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
          <span className="bg-gradient-to-r from-[#4169E1] to-[#6389FF] bg-clip-text text-transparent">
            Lawyer
          </span>
          <span className="gold-shimmer">Quest</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-6">
          Your interactive journey into the world of law and justice.
          Explore, learn, and discover your path to becoming a lawyer!
        </p>

        {/* Justice Line SVG */}
        <svg
          className="mx-auto mb-8"
          width="200"
          height="4"
          viewBox="0 0 200 4"
        >
          <line
            x1="0"
            y1="2"
            x2="200"
            y2="2"
            stroke="#4169E1"
            strokeWidth="2"
            className="justice-line"
          />
        </svg>
      </motion.div>

      {/* Daily Law Fact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-card p-6 mb-8 max-w-3xl mx-auto"
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl">📖</span>
          <div>
            <h2 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider mb-1">
              Daily Law Fact
            </h2>
            <p className="text-gray-200 text-lg">{dailyFact.fact}</p>
            <span className="badge-primary mt-2 inline-block">{dailyFact.category}</span>
          </div>
        </div>
      </motion.div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
        {navCards.map((card, index) => (
          <motion.div
            key={card.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
          >
            <Link href={card.href} className="glass-card p-5 block h-full group">
              <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">
                {card.emoji}
              </span>
              <h3 className="text-lg font-semibold text-white mb-1">{card.title}</h3>
              <p className="text-sm text-gray-400">{card.description}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Rotating Quote */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="glass-card p-6 max-w-2xl mx-auto text-center"
      >
        <motion.div
          key={currentQuote.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-300 italic text-lg mb-3">
            &ldquo;{currentQuote.quote}&rdquo;
          </p>
          <p className="text-[#D4AF37] font-medium text-sm">
            — {currentQuote.author}
          </p>
          <p className="text-gray-500 text-xs">{currentQuote.role}</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
