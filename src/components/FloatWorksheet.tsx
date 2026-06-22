"use client";

import { useState, useMemo } from "react";

interface WorksheetInputs {
  companyName: string;
  lossReserves: string;
  unearnedPremiums: string;
  premiumsReceivable: string;
  dac: string;
  shareholdersEquity: string;
  combinedRatios: string[];
  investmentReturnPct: string;
}

const EMPTY_INPUTS: WorksheetInputs = {
  companyName: "",
  lossReserves: "",
  unearnedPremiums: "",
  premiumsReceivable: "",
  dac: "",
  shareholdersEquity: "",
  combinedRatios: ["", "", "", "", "", "", "", "", "", ""],
  investmentReturnPct: "",
};

function classify(value: number, thresholds: [number, string][]) {
  for (const [threshold, label] of thresholds) {
    if (value <= threshold) return label;
  }
  return thresholds[thresholds.length - 1][1];
}

export default function FloatWorksheet() {
  const [inputs, setInputs] = useState<WorksheetInputs>(EMPTY_INPUTS);

  const computed = useMemo(() => {
    const loss = parseFloat(inputs.lossReserves) || 0;
    const unearned = parseFloat(inputs.unearnedPremiums) || 0;
    const recv = parseFloat(inputs.premiumsReceivable) || 0;
    const dac = parseFloat(inputs.dac) || 0;
    const equity = parseFloat(inputs.shareholdersEquity) || 0;
    const invReturn = parseFloat(inputs.investmentReturnPct) || 0;

    const float = loss + unearned - recv - dac;
    const floatToEquity = equity > 0 ? float / equity : 0;

    const validRatios = inputs.combinedRatios
      .map((r) => parseFloat(r))
      .filter((r) => !isNaN(r) && r > 0);

    const avgCombined =
      validRatios.length > 0
        ? validRatios.reduce((a, b) => a + b, 0) / validRatios.length
        : 0;

    const worstYear = validRatios.length > 0 ? Math.max(...validRatios) : 0;
    const bestYear = validRatios.length > 0 ? Math.min(...validRatios) : 0;
    const yearsAbove100 = validRatios.filter((r) => r > 100).length;
    const yearsBelow95 = validRatios.filter((r) => r < 95).length;

    const costOfFloat = avgCombined > 0 ? avgCombined - 100 : 0;
    const spread = invReturn - costOfFloat;

    const floatQuality =
      avgCombined > 0
        ? classify(avgCombined, [
            [95, "Elite"],
            [98, "Strong"],
            [100, "Acceptable"],
            [103, "Expensive"],
            [Infinity, "Dangerous"],
          ])
        : "—";

    const floatQualityColor =
      avgCombined > 0
        ? avgCombined <= 95
          ? "var(--color-green)"
          : avgCombined <= 100
          ? "var(--color-amber)"
          : "var(--color-red)"
        : "var(--color-text-dim)";

    return {
      float,
      floatToEquity,
      avgCombined,
      worstYear,
      bestYear,
      yearsAbove100,
      yearsBelow95,
      costOfFloat,
      spread,
      floatQuality,
      floatQualityColor,
      hasData: float > 0 || avgCombined > 0,
    };
  }, [inputs]);

  const updateField = (field: keyof WorksheetInputs, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const updateRatio = (index: number, value: string) => {
    setInputs((prev) => {
      const newRatios = [...prev.combinedRatios];
      newRatios[index] = value;
      return { ...prev, combinedRatios: newRatios };
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="border border-[var(--color-border)] rounded-xl bg-[var(--color-surface)] overflow-hidden">
      <div className="p-6 border-b border-[var(--color-border)]">
        <h3 className="text-lg font-semibold mb-1">Float Analysis Worksheet</h3>
        <p className="text-sm text-[var(--color-text-muted)]">
          Pull these numbers from a company&apos;s 10-K. The sheet computes float quality, cost, and spread automatically.
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Company */}
        <div>
          <label className="block text-xs font-mono text-[var(--color-text-muted)] mb-2 uppercase tracking-wider">
            Company Name / Ticker
          </label>
          <input
            className="metric-input"
            placeholder="e.g., Markel (MKL)"
            value={inputs.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
          />
        </div>

        {/* Float Calculation */}
        <div>
          <h4 className="text-sm font-semibold text-[var(--color-accent)] mb-3">
            Step 1: Compute Float
          </h4>
          <p className="text-xs text-[var(--color-text-muted)] mb-3">
            Float = Loss & LAE Reserves + Unearned Premiums − Premiums Receivable − Deferred Acquisition Costs
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[var(--color-text-dim)] mb-1">
                Loss & LAE Reserves ($M)
              </label>
              <input
                className="metric-input"
                type="number"
                placeholder="0"
                value={inputs.lossReserves}
                onChange={(e) => updateField("lossReserves", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs text-[var(--color-text-dim)] mb-1">
                Unearned Premiums ($M)
              </label>
              <input
                className="metric-input"
                type="number"
                placeholder="0"
                value={inputs.unearnedPremiums}
                onChange={(e) => updateField("unearnedPremiums", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs text-[var(--color-text-dim)] mb-1">
                Premiums Receivable ($M)
              </label>
              <input
                className="metric-input"
                type="number"
                placeholder="0"
                value={inputs.premiumsReceivable}
                onChange={(e) =>
                  updateField("premiumsReceivable", e.target.value)
                }
              />
            </div>
            <div>
              <label className="block text-xs text-[var(--color-text-dim)] mb-1">
                Deferred Acq. Costs ($M)
              </label>
              <input
                className="metric-input"
                type="number"
                placeholder="0"
                value={inputs.dac}
                onChange={(e) => updateField("dac", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Equity */}
        <div>
          <h4 className="text-sm font-semibold text-[var(--color-accent)] mb-3">
            Step 2: Float-to-Equity Ratio
          </h4>
          <label className="block text-xs text-[var(--color-text-dim)] mb-1">
            Shareholders&apos; Equity ($M)
          </label>
          <input
            className="metric-input"
            type="number"
            placeholder="0"
            value={inputs.shareholdersEquity}
            onChange={(e) => updateField("shareholdersEquity", e.target.value)}
          />
        </div>

        {/* Combined Ratios */}
        <div>
          <h4 className="text-sm font-semibold text-[var(--color-accent)] mb-3">
            Step 3: Underwriting History (10-Year Combined Ratios)
          </h4>
          <div className="grid grid-cols-5 gap-3">
            {inputs.combinedRatios.map((ratio, i) => (
              <div key={i}>
                <label className="block text-xs text-[var(--color-text-dim)] mb-1">
                  {currentYear - 10 + i + 1}
                </label>
                <input
                  className="metric-input text-center text-sm"
                  type="number"
                  step="0.1"
                  placeholder="—"
                  value={ratio}
                  onChange={(e) => updateRatio(i, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Investment Return */}
        <div>
          <h4 className="text-sm font-semibold text-[var(--color-accent)] mb-3">
            Step 4: Investment Performance
          </h4>
          <label className="block text-xs text-[var(--color-text-dim)] mb-1">
            Avg. Annual Investment Return (%)
          </label>
          <input
            className="metric-input w-40"
            type="number"
            step="0.1"
            placeholder="0.0"
            value={inputs.investmentReturnPct}
            onChange={(e) => updateField("investmentReturnPct", e.target.value)}
          />
        </div>

        {/* Results */}
        {computed.hasData && (
          <div className="border-t border-[var(--color-border)] pt-6">
            <h4 className="text-sm font-semibold text-[var(--color-gold)] mb-4">
              Computed Results
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <ResultCard
                label="Float"
                value={`$${computed.float.toLocaleString()}M`}
              />
              <ResultCard
                label="Float / Equity"
                value={`${computed.floatToEquity.toFixed(2)}x`}
              />
              <ResultCard
                label="Avg Combined Ratio"
                value={
                  computed.avgCombined > 0
                    ? `${computed.avgCombined.toFixed(1)}%`
                    : "—"
                }
                color={
                  computed.avgCombined > 0
                    ? computed.avgCombined <= 100
                      ? "var(--color-green)"
                      : "var(--color-red)"
                    : undefined
                }
              />
              <ResultCard
                label="Cost of Float"
                value={
                  computed.avgCombined > 0
                    ? `${computed.costOfFloat > 0 ? "+" : ""}${computed.costOfFloat.toFixed(1)}%`
                    : "—"
                }
                color={
                  computed.costOfFloat <= 0
                    ? "var(--color-green)"
                    : "var(--color-red)"
                }
              />
              <ResultCard
                label="Spread (Inv Return − Cost)"
                value={
                  computed.avgCombined > 0
                    ? `${computed.spread > 0 ? "+" : ""}${computed.spread.toFixed(1)}%`
                    : "—"
                }
                color={
                  computed.spread > 0
                    ? "var(--color-green)"
                    : "var(--color-red)"
                }
              />
              <div className="bg-[var(--color-surface-2)] rounded-lg p-4">
                <div className="text-xs text-[var(--color-text-dim)] mb-1">
                  Float Quality
                </div>
                <div
                  className="text-xl font-bold"
                  style={{ color: computed.floatQualityColor }}
                >
                  {computed.floatQuality}
                </div>
              </div>
            </div>

            {computed.avgCombined > 0 && (
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <div className="text-[var(--color-text-muted)]">
                  Best year:{" "}
                  <span className="text-[var(--color-green)]">
                    {computed.bestYear.toFixed(1)}%
                  </span>
                </div>
                <div className="text-[var(--color-text-muted)]">
                  Worst year:{" "}
                  <span className="text-[var(--color-red)]">
                    {computed.worstYear.toFixed(1)}%
                  </span>
                </div>
                <div className="text-[var(--color-text-muted)]">
                  Years &gt;100%:{" "}
                  <span className="text-[var(--color-text)]">
                    {computed.yearsAbove100}
                  </span>
                </div>
                <div className="text-[var(--color-text-muted)]">
                  Years &lt;95%:{" "}
                  <span className="text-[var(--color-text)]">
                    {computed.yearsBelow95}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ResultCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="bg-[var(--color-surface-2)] rounded-lg p-4">
      <div className="text-xs text-[var(--color-text-dim)] mb-1">{label}</div>
      <div className="text-xl font-bold" style={color ? { color } : undefined}>
        {value}
      </div>
    </div>
  );
}
