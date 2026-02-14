"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { courtParts, caseFlowSteps } from "@/data/legal-system";

export default function LegalSystemPage() {
  const [selectedPart, setSelectedPart] = useState<number | null>(null);
  const [isAdvanced, setIsAdvanced] = useState(false);
  const [activeTab, setActiveTab] = useState<"structure" | "flow">("structure");
  const [activeFlowStep, setActiveFlowStep] = useState(0);

  const stateCourts = courtParts.filter((p) => p.level === "state");
  const roles = courtParts.filter((p) => p.level === "role");

  const selected = courtParts.find((p) => p.id === selectedPart);

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-3xl mr-2">🏛️</span>
          <span className="bg-gradient-to-r from-[#4169E1] to-[#D4AF37] bg-clip-text text-transparent">
            The Legal System
          </span>
        </h1>
        <p className="text-gray-400">Click on any part to learn more about how our courts work</p>
      </motion.div>

      {/* Tab Toggle */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => setActiveTab("structure")}
          className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
            activeTab === "structure"
              ? "btn-primary"
              : "glass-card text-gray-400 hover:text-white"
          }`}
        >
          Court Structure
        </button>
        <button
          onClick={() => setActiveTab("flow")}
          className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
            activeTab === "flow"
              ? "btn-primary"
              : "glass-card text-gray-400 hover:text-white"
          }`}
        >
          How a Case Flows
        </button>
      </div>

      {activeTab === "structure" ? (
        <>
          {/* Simple/Advanced Toggle */}
          <div className="flex justify-center mb-8">
            <button
              onClick={() => setIsAdvanced(!isAdvanced)}
              className="btn-secondary text-sm"
            >
              {isAdvanced ? "Switch to Simple Mode" : "Switch to Advanced Mode"}
            </button>
          </div>

          {/* Court Hierarchy */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 mb-8"
          >
            <h2 className="text-xl font-bold text-white mb-6 text-center">
              Federal Court Hierarchy
            </h2>
            <div className="flex flex-col items-center gap-4">
              {[
                { id: 1, emoji: "🏛️", name: "U.S. Supreme Court", sub: "9 Justices • Final Word", maxW: "max-w-sm" },
                { id: 2, emoji: "⚖️", name: "Courts of Appeals", sub: "13 Circuits • Review Decisions", maxW: "max-w-md" },
                { id: 3, emoji: "🏢", name: "District Courts", sub: "94 Courts • Where Trials Happen", maxW: "max-w-lg" },
              ].map((court, idx) => (
                <div key={court.id} className="flex flex-col items-center w-full">
                  {idx > 0 && (
                    <svg width="24" height="30" viewBox="0 0 24 30" className="mb-4">
                      <path d="M12 0 L12 22 M6 16 L12 24 L18 16" stroke="#4169E1" strokeWidth="2" fill="none" />
                    </svg>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedPart(court.id)}
                    className={`glass-card px-8 py-4 text-center cursor-pointer w-full ${court.maxW} ${
                      selectedPart === court.id ? "!border-[#D4AF37] !bg-[rgba(212,175,55,0.1)]" : ""
                    }`}
                  >
                    <span className="text-3xl block mb-1">{court.emoji}</span>
                    <span className="font-bold text-white">{court.name}</span>
                    <span className="block text-xs text-gray-400">{court.sub}</span>
                  </motion.button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* State Courts & Roles */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div>
              <h2 className="text-xl font-bold text-white mb-4">State Courts</h2>
              <div className="space-y-3">
                {stateCourts.map((court) => (
                  <motion.button
                    key={court.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPart(court.id)}
                    className={`glass-card p-4 text-left w-full cursor-pointer ${
                      selectedPart === court.id ? "!border-[#D4AF37] !bg-[rgba(212,175,55,0.1)]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{court.emoji}</span>
                      <div>
                        <span className="font-semibold text-white block">{court.name}</span>
                        <span className="text-sm text-gray-400">{court.description}</span>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">Courtroom Roles</h2>
              <div className="space-y-3">
                {roles.map((role) => (
                  <motion.button
                    key={role.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPart(role.id)}
                    className={`glass-card p-4 text-left w-full cursor-pointer ${
                      selectedPart === role.id ? "!border-[#D4AF37] !bg-[rgba(212,175,55,0.1)]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{role.emoji}</span>
                      <div>
                        <span className="font-semibold text-white block">{role.name}</span>
                        <span className="text-sm text-gray-400">{role.description}</span>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Detail Panel */}
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="glass-card p-6 mb-8"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span>{selected.emoji}</span>
                    {selected.name}
                  </h3>
                  <button
                    onClick={() => setSelectedPart(null)}
                    className="text-gray-400 hover:text-white text-xl"
                  >
                    &times;
                  </button>
                </div>
                <p className="text-gray-300 mb-4">
                  {isAdvanced ? selected.details : selected.description}
                </p>
                {isAdvanced && (
                  <div className="bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.2)] rounded-xl p-4">
                    <span className="text-[#D4AF37] font-semibold text-sm">Fun Fact: </span>
                    <span className="text-gray-300 text-sm">{selected.funFact}</span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        /* Case Flow Walkthrough */
        <div className="glass-card p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-6 text-center">
            How a Case Flows Through the System
          </h2>

          {/* Progress Bar */}
          <div className="progress-bar mb-6">
            <div
              className="progress-fill"
              style={{ width: `${((activeFlowStep + 1) / caseFlowSteps.length) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 mb-8">
            {caseFlowSteps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setActiveFlowStep(index)}
                className={`p-2 rounded-xl text-center transition-all ${
                  index === activeFlowStep
                    ? "bg-[rgba(65,105,225,0.2)] border border-[#4169E1]"
                    : index < activeFlowStep
                    ? "bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.2)]"
                    : "bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]"
                }`}
              >
                <span className="text-xl block">{step.emoji}</span>
                <span className="text-[10px] text-gray-400 block mt-1">{step.name}</span>
              </button>
            ))}
          </div>

          {/* Active Step Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFlowStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{caseFlowSteps[activeFlowStep].emoji}</span>
                <div>
                  <span className="badge-primary">Step {activeFlowStep + 1} of {caseFlowSteps.length}</span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    {caseFlowSteps[activeFlowStep].name}
                  </h3>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                {caseFlowSteps[activeFlowStep].details}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-4">
            <button
              onClick={() => setActiveFlowStep(Math.max(0, activeFlowStep - 1))}
              disabled={activeFlowStep === 0}
              className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={() => setActiveFlowStep(Math.min(caseFlowSteps.length - 1, activeFlowStep + 1))}
              disabled={activeFlowStep === caseFlowSteps.length - 1}
              className="btn-primary disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Next Step
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
