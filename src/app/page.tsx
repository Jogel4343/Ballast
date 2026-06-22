"use client";

import { useState } from "react";
import { modules } from "@/data/companies";
import CompanyLab from "@/components/CompanyLab";
import FloatWorksheet from "@/components/FloatWorksheet";

type View = "landing" | "lab" | "worksheet" | "modules";

export default function Home() {
  const [view, setView] = useState<View>("landing");

  if (view === "landing") {
    return <Landing onNavigate={setView} />;
  }

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setView("landing")}
            className="text-lg font-bold tracking-tight"
          >
            <span className="text-[var(--color-accent)]">Ballast</span>{" "}
            <span className="text-[var(--color-text-dim)] font-normal text-sm">
              Float Lab
            </span>
          </button>
          <div className="flex gap-4 text-sm">
            <NavButton
              active={view === "modules"}
              onClick={() => setView("modules")}
            >
              Modules
            </NavButton>
            <NavButton active={view === "lab"} onClick={() => setView("lab")}>
              Case Lab
            </NavButton>
            <NavButton
              active={view === "worksheet"}
              onClick={() => setView("worksheet")}
            >
              Worksheet
            </NavButton>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {view === "lab" && <CompanyLab />}
        {view === "worksheet" && <FloatWorksheet />}
        {view === "modules" && <Modules />}
      </main>
    </div>
  );
}

function NavButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg transition-colors ${
        active
          ? "bg-[var(--color-accent)] text-white"
          : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
      }`}
    >
      {children}
    </button>
  );
}

function Landing({ onNavigate }: { onNavigate: (v: View) => void }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-3xl text-center">
          <div className="text-sm font-mono text-[var(--color-accent)] mb-4 tracking-wider">
            FLOAT ANALYSIS LAB
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            <span className="text-[var(--color-text)]">Ballast</span>
          </h1>
          <p className="text-xl md:text-2xl text-[var(--color-text-muted)] mb-4 leading-relaxed">
            Learn to analyze and value float-driven businesses like a serious
            capital allocator.
          </p>
          <p className="text-base text-[var(--color-text-dim)] mb-10 max-w-2xl mx-auto leading-relaxed">
            A Socratic system for dissecting Berkshire-style insurers and
            &quot;mini-Berkshire&quot; hybrids. Not stock tips — a repeatable
            workflow for reading filings, measuring float quality, and
            sanity-checking the narrative.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => onNavigate("lab")}
              className="px-8 py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold hover:bg-[var(--color-accent-hover)] transition-colors text-lg"
            >
              Enter the Lab
            </button>
            <button
              onClick={() => onNavigate("worksheet")}
              className="px-8 py-3 rounded-xl border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-text-dim)] transition-colors text-lg"
            >
              Open Worksheet
            </button>
          </div>

          {/* What You'll Learn */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6">
              <div className="text-2xl mb-3">1</div>
              <h3 className="font-semibold mb-2">Pull the Numbers</h3>
              <p className="text-sm text-[var(--color-text-muted)]">
                Open real 10-Ks. Find float, reserves, combined ratios. Enter
                them into the worksheet. You do the work — we give you the map.
              </p>
            </div>
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6">
              <div className="text-2xl mb-3">2</div>
              <h3 className="font-semibold mb-2">Answer Before You Read</h3>
              <p className="text-sm text-[var(--color-text-muted)]">
                Every concept starts with a question. Write your thinking first.
                Then compare it to our commentary. Socratic, not passive.
              </p>
            </div>
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6">
              <div className="text-2xl mb-3">3</div>
              <h3 className="font-semibold mb-2">Classify and Decide</h3>
              <p className="text-sm text-[var(--color-text-muted)]">
                Is this float cheap or expensive? Is the narrative ahead of the
                numbers? Make a call — and justify it with evidence.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Case Studies Preview */}
      <div className="border-t border-[var(--color-border)] py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-sm font-mono text-[var(--color-text-dim)] mb-4 tracking-wider">
            CASE STUDIES
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Berkshire Hathaway",
              "Markel Group",
              "Fairfax Financial",
              "White Mountains",
              "Howard Hughes (HHH)",
            ].map((name) => (
              <span
                key={name}
                className="px-4 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-sm text-[var(--color-text-muted)]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Modules() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Curriculum</h2>
      <p className="text-[var(--color-text-muted)] mb-8">
        Six modules. Each one teaches a concept, then makes you apply it to real
        companies.
      </p>
      <div className="space-y-4">
        {modules.map((m) => (
          <div
            key={m.id}
            className="border border-[var(--color-border)] rounded-xl p-6 bg-[var(--color-surface)] hover:border-[var(--color-text-dim)] transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="text-3xl font-bold text-[var(--color-accent)] opacity-40 leading-none">
                {m.number}
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">{m.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {m.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
