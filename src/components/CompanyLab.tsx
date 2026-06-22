"use client";

import { useState } from "react";
import { companies } from "@/data/companies";
import SocraticCard from "./SocraticCard";

export default function CompanyLab() {
  const [activeId, setActiveId] = useState("brk");
  const company = companies.find((c) => c.id === activeId)!;

  return (
    <div>
      {/* Company Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {companies.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveId(c.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              activeId === c.id
                ? "bg-[var(--color-accent)] text-white"
                : "bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] border border-[var(--color-border)]"
            }`}
          >
            {c.ticker.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Company Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">{company.name}</h2>
        <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
          {company.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-4">
            <div className="text-xs text-[var(--color-text-dim)] mb-1">
              Insurance Lines
            </div>
            <div className="text-sm">{company.lines.join(", ")}</div>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-4">
            <div className="text-xs text-[var(--color-text-dim)] mb-1">
              Non-Insurance Operations
            </div>
            <div className="text-sm">
              {company.hasNonInsuranceOps ? "Yes" : "No"}
            </div>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-4">
            <div className="text-xs text-[var(--color-text-dim)] mb-1">
              Investment Mix
            </div>
            <div className="flex gap-1 mt-1">
              {Object.entries(company.investmentMix).map(([key, pct]) => (
                <div
                  key={key}
                  className="text-xs text-center"
                  style={{ flex: pct }}
                >
                  <div
                    className="h-2 rounded-full mb-1"
                    style={{
                      backgroundColor:
                        key === "cash"
                          ? "#6b7280"
                          : key === "bonds"
                          ? "#3b82f6"
                          : key === "equities"
                          ? "#22c55e"
                          : "#f59e0b",
                    }}
                  />
                  <span className="text-[var(--color-text-dim)]">
                    {key} {pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {company.hasNonInsuranceOps && (
          <p className="text-sm text-[var(--color-text-muted)] italic">
            {company.nonInsuranceDescription}
          </p>
        )}
      </div>

      {/* Historical Data Table */}
      {company.historicalData.length > 1 && (
        <div className="mb-8 overflow-x-auto">
          <h3 className="text-lg font-semibold mb-4">
            Historical Data (Pull These From Filings)
          </h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[var(--color-text-dim)] border-b border-[var(--color-border)]">
                <th className="pb-2 pr-4">Year</th>
                <th className="pb-2 pr-4">Float ($M)</th>
                <th className="pb-2 pr-4">Equity ($M)</th>
                <th className="pb-2 pr-4">Float/Eq</th>
                <th className="pb-2 pr-4">Combined %</th>
                <th className="pb-2 pr-4">Loss %</th>
                <th className="pb-2 pr-4">Expense %</th>
                <th className="pb-2">Inv. Return %</th>
              </tr>
            </thead>
            <tbody>
              {company.historicalData.map((d) => {
                const floatEq =
                  d.float && d.equity ? (d.float / d.equity).toFixed(2) : "—";
                return (
                  <tr
                    key={d.year}
                    className="border-b border-[var(--color-border)] border-opacity-30"
                  >
                    <td className="py-2 pr-4 font-mono">{d.year}</td>
                    <td className="py-2 pr-4">
                      {d.float ? d.float.toLocaleString() : "—"}
                    </td>
                    <td className="py-2 pr-4">
                      {d.equity ? d.equity.toLocaleString() : "—"}
                    </td>
                    <td className="py-2 pr-4">{floatEq}</td>
                    <td
                      className="py-2 pr-4"
                      style={{
                        color: d.combinedRatio
                          ? d.combinedRatio > 100
                            ? "var(--color-red)"
                            : d.combinedRatio < 95
                            ? "var(--color-green)"
                            : "var(--color-amber)"
                          : undefined,
                      }}
                    >
                      {d.combinedRatio?.toFixed(1) ?? "—"}
                    </td>
                    <td className="py-2 pr-4">
                      {d.lossRatio?.toFixed(1) ?? "—"}
                    </td>
                    <td className="py-2 pr-4">
                      {d.expenseRatio?.toFixed(1) ?? "—"}
                    </td>
                    <td
                      className="py-2"
                      style={{
                        color: d.investmentReturn
                          ? d.investmentReturn < 0
                            ? "var(--color-red)"
                            : "var(--color-green)"
                          : undefined,
                      }}
                    >
                      {d.investmentReturn != null
                        ? `${d.investmentReturn > 0 ? "+" : ""}${d.investmentReturn.toFixed(1)}`
                        : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Socratic Prompts */}
      <div>
        <h3 className="text-lg font-semibold mb-4">
          Guided Analysis — Answer Before You Read
        </h3>
        {company.socraticPrompts.map((prompt) => (
          <SocraticCard key={prompt.id} prompt={prompt} />
        ))}
      </div>
    </div>
  );
}
