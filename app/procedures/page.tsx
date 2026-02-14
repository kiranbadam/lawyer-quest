"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { legalProcedures, type ProcedureCategory, type Complexity } from "@/data/procedures";

export default function ProceduresPage() {
  const [selectedProcedure, setSelectedProcedure] = useState<number | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<ProcedureCategory | "all">("all");
  const [complexityFilter, setComplexityFilter] = useState<Complexity | "all">("all");

  const categories: (ProcedureCategory | "all")[] = ["all", "Pre-Trial", "Trial", "Post-Trial", "General"];
  const complexities: (Complexity | "all")[] = ["all", "Basic", "Intermediate", "Advanced"];

  const filtered = legalProcedures.filter((p) => {
    if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
    if (complexityFilter !== "all" && p.complexity !== complexityFilter) return false;
    return true;
  });

  const selected = legalProcedures.find((p) => p.id === selectedProcedure);

  const complexityColor = (c: Complexity) => {
    switch (c) {
      case "Basic": return "text-green-400 bg-[rgba(46,204,113,0.1)] border-[rgba(46,204,113,0.3)]";
      case "Intermediate": return "text-yellow-400 bg-[rgba(241,196,15,0.1)] border-[rgba(241,196,15,0.3)]";
      case "Advanced": return "text-red-400 bg-[rgba(231,76,60,0.1)] border-[rgba(231,76,60,0.3)]";
    }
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
          <span className="text-3xl mr-2">📋</span>
          <span className="bg-gradient-to-r from-[#4169E1] to-[#D4AF37] bg-clip-text text-transparent">
            Legal Procedures
          </span>
        </h1>
        <p className="text-gray-400">20 key legal procedures from arraignment to appeal</p>
      </motion.div>

      {/* Filters */}
      <div className="glass-card p-4 mb-6">
        <div className="flex flex-wrap gap-4">
          <div>
            <span className="text-xs text-gray-400 block mb-2">Category</span>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    categoryFilter === cat
                      ? "bg-[rgba(65,105,225,0.2)] text-[#6389FF] border border-[#4169E1]"
                      : "bg-[rgba(255,255,255,0.03)] text-gray-400 border border-transparent hover:text-white"
                  }`}
                >
                  {cat === "all" ? "All" : cat}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="text-xs text-gray-400 block mb-2">Complexity</span>
            <div className="flex flex-wrap gap-1.5">
              {complexities.map((comp) => (
                <button
                  key={comp}
                  onClick={() => setComplexityFilter(comp)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    complexityFilter === comp
                      ? "bg-[rgba(65,105,225,0.2)] text-[#6389FF] border border-[#4169E1]"
                      : "bg-[rgba(255,255,255,0.03)] text-gray-400 border border-transparent hover:text-white"
                  }`}
                >
                  {comp === "all" ? "All" : comp}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3 text-xs text-gray-500">
          Showing {filtered.length} of {legalProcedures.length} procedures
        </div>
      </div>

      {/* Procedures Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {filtered.map((proc, index) => (
          <motion.button
            key={proc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
            onClick={() => setSelectedProcedure(proc.id === selectedProcedure ? null : proc.id)}
            className={`glass-card p-5 text-left cursor-pointer transition-all ${
              selectedProcedure === proc.id ? "!border-[#D4AF37] !bg-[rgba(212,175,55,0.1)]" : ""
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{proc.emoji}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${complexityColor(proc.complexity)}`}>
                {proc.complexity}
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-1">{proc.name}</h3>
            <p className="text-xs text-gray-400">{proc.shortDescription}</p>
            <span className="badge-primary mt-2 inline-block text-[10px]">{proc.category}</span>
          </motion.button>
        ))}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedProcedure(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto !bg-[rgba(10,15,30,0.95)]"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{selected.emoji}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{selected.name}</h3>
                    <div className="flex gap-2 mt-1">
                      <span className="badge-primary text-[10px]">{selected.category}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${complexityColor(selected.complexity)}`}>
                        {selected.complexity}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProcedure(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  &times;
                </button>
              </div>

              <p className="text-gray-300 mb-4">{selected.fullDescription}</p>

              <div className="bg-[rgba(65,105,225,0.08)] border border-[rgba(65,105,225,0.2)] rounded-xl p-4 mb-4">
                <span className="text-[#4169E1] font-semibold text-sm block mb-1">Real-World Example:</span>
                <span className="text-gray-300 text-sm">{selected.realWorldExample}</span>
              </div>

              <div className="bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.2)] rounded-xl p-4">
                <span className="text-[#D4AF37] font-semibold text-sm block mb-1">Fun Fact:</span>
                <span className="text-gray-300 text-sm">{selected.funFact}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
