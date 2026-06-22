"use client";

import { useState } from "react";
import type { SocraticPrompt } from "@/data/companies";

export default function SocraticCard({ prompt }: { prompt: SocraticPrompt }) {
  const [userAnswer, setUserAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showCommentary, setShowCommentary] = useState(false);

  const canReveal = userAnswer.trim().length > 20;

  return (
    <div className="border border-[var(--color-border)] rounded-xl p-6 mb-6 bg-[var(--color-surface)]">
      <div className="text-xs font-mono text-[var(--color-accent)] mb-3 uppercase tracking-wider">
        {prompt.module.replace("-", " ")}
      </div>

      <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4 leading-relaxed">
        {prompt.question}
      </h3>

      <textarea
        className="metric-input min-h-[100px] mb-4 resize-y text-sm"
        placeholder="Write your thinking here before revealing the commentary..."
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
      />

      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setShowHint(!showHint)}
          className="text-sm px-4 py-2 rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-text-dim)] transition-colors"
        >
          {showHint ? "Hide Hint" : "Show Hint"}
        </button>

        <button
          onClick={() => setShowCommentary(true)}
          disabled={!canReveal}
          className={`text-sm px-4 py-2 rounded-lg transition-colors ${
            canReveal
              ? "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]"
              : "bg-[var(--color-surface-2)] text-[var(--color-text-dim)] cursor-not-allowed"
          }`}
        >
          {canReveal
            ? "Reveal Commentary"
            : "Write your answer first (20+ characters)"}
        </button>
      </div>

      {showHint && (
        <div className="bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-lg p-4 mb-4 text-sm text-[var(--color-text-muted)] italic">
          {prompt.hint}
        </div>
      )}

      <div
        className={`socratic-reveal ${showCommentary ? "open" : ""}`}
      >
        <div className="bg-[var(--color-surface-2)] border-l-4 border-[var(--color-gold)] rounded-lg p-5 text-sm leading-relaxed">
          <div className="text-xs font-mono text-[var(--color-gold)] mb-2 uppercase tracking-wider">
            Ballast Commentary
          </div>
          {prompt.commentary}
        </div>
      </div>
    </div>
  );
}
