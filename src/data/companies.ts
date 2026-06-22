export interface YearData {
  year: number;
  float: number | null;
  equity: number | null;
  combinedRatio: number | null;
  lossRatio: number | null;
  expenseRatio: number | null;
  investmentReturn: number | null;
}

export interface CompanyProfile {
  id: string;
  name: string;
  ticker: string;
  description: string;
  lines: string[];
  hasNonInsuranceOps: boolean;
  nonInsuranceDescription: string;
  investmentMix: {
    cash: number;
    bonds: number;
    equities: number;
    other: number;
  };
  historicalData: YearData[];
  socraticPrompts: SocraticPrompt[];
}

export interface SocraticPrompt {
  id: string;
  module: string;
  question: string;
  hint: string;
  commentary: string;
}

export const companies: CompanyProfile[] = [
  {
    id: "brk",
    name: "Berkshire Hathaway",
    ticker: "BRK.A / BRK.B",
    description:
      "The archetype. Buffett built a textile company into the world's largest insurance-anchored conglomerate by combining underwriting discipline with world-class capital allocation over 60 years.",
    lines: ["P&C", "Reinsurance", "Specialty"],
    hasNonInsuranceOps: true,
    nonInsuranceDescription:
      "BNSF Railway, Berkshire Hathaway Energy, manufacturing, retail, and services — collectively generating more operating earnings than the insurance segment.",
    investmentMix: { cash: 25, bonds: 5, equities: 45, other: 25 },
    historicalData: [
      { year: 2015, float: 88000, equity: 255000, combinedRatio: 97.7, lossRatio: 67.0, expenseRatio: 30.7, investmentReturn: 6.4 },
      { year: 2016, float: 91000, equity: 283000, combinedRatio: 95.3, lossRatio: 64.8, expenseRatio: 30.5, investmentReturn: 11.5 },
      { year: 2017, float: 114000, equity: 349000, combinedRatio: 104.6, lossRatio: 73.6, expenseRatio: 31.0, investmentReturn: 16.8 },
      { year: 2018, float: 123000, equity: 349000, combinedRatio: 97.3, lossRatio: 66.8, expenseRatio: 30.5, investmentReturn: -2.7 },
      { year: 2019, float: 130000, equity: 425000, combinedRatio: 97.9, lossRatio: 67.5, expenseRatio: 30.4, investmentReturn: 20.5 },
      { year: 2020, float: 138000, equity: 443000, combinedRatio: 98.7, lossRatio: 68.5, expenseRatio: 30.2, investmentReturn: 2.4 },
      { year: 2021, float: 147000, equity: 501000, combinedRatio: 92.3, lossRatio: 62.0, expenseRatio: 30.3, investmentReturn: 29.6 },
      { year: 2022, float: 164000, equity: 472000, combinedRatio: 99.7, lossRatio: 69.2, expenseRatio: 30.5, investmentReturn: -18.1 },
      { year: 2023, float: 169000, equity: 561000, combinedRatio: 95.2, lossRatio: 64.8, expenseRatio: 30.4, investmentReturn: 15.8 },
      { year: 2024, float: 171000, equity: 630000, combinedRatio: 94.5, lossRatio: 64.0, expenseRatio: 30.5, investmentReturn: 25.5 },
    ],
    socraticPrompts: [
      {
        id: "brk-1",
        module: "float-basics",
        question:
          "Berkshire's float grew from $88B to $171B over 10 years. Is bigger float always better — or can growing float actually destroy value?",
        hint: "Think about what happens to combined ratios when an insurer aggressively chases premium volume.",
        commentary:
          "Float growth only creates value if the cost of that float stays low (combined ratio ≤ 100%). Berkshire maintained an average combined ratio around 97% while nearly doubling float — meaning the float was essentially free capital. If combined ratios had averaged 105% to grow faster, that 'free' float would have cost ~5% annually, making it expensive debt in disguise.",
      },
      {
        id: "brk-2",
        module: "underwriting",
        question:
          "In 2017, Berkshire posted a 104.6% combined ratio — an underwriting loss. Does one bad year invalidate the model?",
        hint: "2017 was the year of Hurricanes Harvey, Irma, and Maria. Look at the years before and after.",
        commentary:
          "Catastrophe years are inevitable in insurance. What matters is the long-term average and how the company responds. Berkshire's 10-year average stayed well under 100% despite 2017. Buffett didn't chase volume after the loss year or cut reserves — he absorbed it and returned to profitable underwriting. One bad year in a decade of discipline is noise, not signal.",
      },
      {
        id: "brk-3",
        module: "capital-allocation",
        question:
          "Berkshire holds ~25% of its portfolio in cash/short-term instruments. Is Buffett leaving money on the table, or is this part of the model?",
        hint: "Think about what cash enables during a market panic or insurance catastrophe.",
        commentary:
          "The cash pile is not laziness — it's a strategic weapon. In insurance, claims can spike suddenly (catastrophes). In investing, opportunities appear in crises. Berkshire's massive cash position means it can: (1) pay any claim instantly without fire-selling assets, (2) deploy capital when others are forced sellers. This is the 'permanent capital' advantage Ackman wants to replicate.",
      },
    ],
  },
  {
    id: "mkl",
    name: "Markel Group",
    ticker: "MKL",
    description:
      "Often called a 'mini-Berkshire.' A specialty insurer with a growing portfolio of non-insurance businesses (Markel Ventures) and a long track record of book value compounding.",
    lines: ["Specialty", "E&S", "Professional Liability"],
    hasNonInsuranceOps: true,
    nonInsuranceDescription:
      "Markel Ventures owns ~20 businesses in manufacturing, services, and construction. Growing but still smaller than the insurance engine.",
    investmentMix: { cash: 10, bonds: 55, equities: 25, other: 10 },
    historicalData: [
      { year: 2015, float: 8900, equity: 8700, combinedRatio: 89.0, lossRatio: 57.0, expenseRatio: 32.0, investmentReturn: 3.2 },
      { year: 2016, float: 9200, equity: 9200, combinedRatio: 92.0, lossRatio: 59.5, expenseRatio: 32.5, investmentReturn: 8.5 },
      { year: 2017, float: 10800, equity: 10300, combinedRatio: 105.0, lossRatio: 71.0, expenseRatio: 34.0, investmentReturn: 11.2 },
      { year: 2018, float: 11000, equity: 9800, combinedRatio: 96.0, lossRatio: 63.0, expenseRatio: 33.0, investmentReturn: -6.4 },
      { year: 2019, float: 11400, equity: 11600, combinedRatio: 94.0, lossRatio: 61.0, expenseRatio: 33.0, investmentReturn: 18.2 },
      { year: 2020, float: 12800, equity: 12100, combinedRatio: 98.0, lossRatio: 65.0, expenseRatio: 33.0, investmentReturn: 5.1 },
      { year: 2021, float: 14200, equity: 16100, combinedRatio: 88.0, lossRatio: 56.0, expenseRatio: 32.0, investmentReturn: 22.3 },
      { year: 2022, float: 18000, equity: 13300, combinedRatio: 93.0, lossRatio: 60.0, expenseRatio: 33.0, investmentReturn: -13.1 },
      { year: 2023, float: 19200, equity: 16300, combinedRatio: 90.0, lossRatio: 57.5, expenseRatio: 32.5, investmentReturn: 16.4 },
      { year: 2024, float: 20500, equity: 17800, combinedRatio: 91.0, lossRatio: 58.0, expenseRatio: 33.0, investmentReturn: 18.7 },
    ],
    socraticPrompts: [
      {
        id: "mkl-1",
        module: "float-basics",
        question:
          "Markel's float-to-equity ratio hovers around 1.0–1.15x. Berkshire's is much lower (0.27x). Does that make Markel riskier or more leveraged to float?",
        hint: "Consider that Berkshire's massive equity includes non-insurance businesses worth hundreds of billions.",
        commentary:
          "A higher float/equity ratio means the company is more leveraged to its insurance operations — both the upside (cheap float fueling returns) and the downside (underwriting losses hitting equity harder). Berkshire's low ratio reflects the sheer size of its non-insurance empire. Markel is more 'pure play' float — which means underwriting quality matters even more.",
      },
      {
        id: "mkl-2",
        module: "underwriting",
        question:
          "Markel's 10-year average combined ratio is around 93.5%. Is that elite, average, or merely acceptable for a specialty insurer?",
        hint: "Industry average for P&C is typically 98-102%. Specialty lines often carry higher expense ratios but can have better loss ratios.",
        commentary:
          "A 93.5% average is genuinely strong — it means Markel consistently earns a 6.5-cent underwriting profit on every dollar of premium. For context, the industry average hovers around 100%, meaning most insurers barely break even on underwriting alone. Markel's specialty focus gives it pricing power in niche markets, which supports these margins.",
      },
      {
        id: "mkl-3",
        module: "capital-allocation",
        question:
          "Markel keeps ~55% of its portfolio in bonds vs Berkshire's ~5%. What does this tell you about their investment philosophy and risk appetite?",
        hint: "Think about regulatory requirements, company size, and management's investing skill/mandate.",
        commentary:
          "Markel is more conservative on the asset side — partly by necessity (regulatory capital requirements for smaller insurers), partly by choice. Berkshire can afford a massive equity allocation because its capital base is so enormous that even a 50% drawdown wouldn't threaten solvency. Markel can't take that risk. This is exactly the 'talent and control' gap Ackman identified: Buffett had both the skill and the structural freedom to invest aggressively.",
      },
    ],
  },
  {
    id: "ffh",
    name: "Fairfax Financial Holdings",
    ticker: "FFH (TSX)",
    description:
      "The Canadian Berkshire analog. Prem Watsa built a global P&C platform with a more volatile, sometimes contrarian investment approach. Known for aggressive macro bets and derivative positions.",
    lines: ["P&C", "Reinsurance", "Runoff"],
    hasNonInsuranceOps: true,
    nonInsuranceDescription:
      "Recipe Unlimited (restaurants), Fairfax India, Thomas Cook India, and various minority stakes. More eclectic and global than Markel Ventures.",
    investmentMix: { cash: 15, bonds: 40, equities: 35, other: 10 },
    historicalData: [
      { year: 2015, float: 20800, equity: 9200, combinedRatio: 95.0, lossRatio: 62.0, expenseRatio: 33.0, investmentReturn: -3.8 },
      { year: 2016, float: 22100, equity: 9800, combinedRatio: 94.0, lossRatio: 61.0, expenseRatio: 33.0, investmentReturn: 4.1 },
      { year: 2017, float: 23400, equity: 12400, combinedRatio: 104.9, lossRatio: 71.9, expenseRatio: 33.0, investmentReturn: 14.5 },
      { year: 2018, float: 24300, equity: 11700, combinedRatio: 97.3, lossRatio: 64.3, expenseRatio: 33.0, investmentReturn: -7.2 },
      { year: 2019, float: 25600, equity: 13800, combinedRatio: 97.0, lossRatio: 64.0, expenseRatio: 33.0, investmentReturn: 10.8 },
      { year: 2020, float: 27200, equity: 14500, combinedRatio: 98.0, lossRatio: 65.0, expenseRatio: 33.0, investmentReturn: 2.3 },
      { year: 2021, float: 28600, equity: 18200, combinedRatio: 95.4, lossRatio: 62.4, expenseRatio: 33.0, investmentReturn: 21.5 },
      { year: 2022, float: 30200, equity: 19800, combinedRatio: 95.0, lossRatio: 62.0, expenseRatio: 33.0, investmentReturn: 4.6 },
      { year: 2023, float: 32000, equity: 23500, combinedRatio: 93.2, lossRatio: 60.2, expenseRatio: 33.0, investmentReturn: 16.2 },
      { year: 2024, float: 33800, equity: 26200, combinedRatio: 94.1, lossRatio: 61.1, expenseRatio: 33.0, investmentReturn: 19.4 },
    ],
    socraticPrompts: [
      {
        id: "ffh-1",
        module: "float-basics",
        question:
          "Fairfax's float-to-equity ratio was 2.26x in 2015 and dropped to 1.29x by 2024. Is that improvement or decline?",
        hint: "The ratio dropped because equity grew faster than float. What drives equity growth?",
        commentary:
          "This is actually improvement. Equity grew much faster than float — meaning investment returns and retained earnings built a larger capital cushion relative to insurance obligations. A declining float/equity ratio from very high levels means reduced leverage risk. In 2015, Fairfax was running aggressively levered to float; by 2024, the balance sheet was much healthier.",
      },
      {
        id: "ffh-2",
        module: "underwriting",
        question:
          "Fairfax posted a 104.9% combined ratio in 2017 — similar to Berkshire. But Fairfax also had negative investment returns in 2015 (-3.8%) and 2018 (-7.2%). What does this pattern tell you that combined ratios alone don't?",
        hint: "An insurer can have decent underwriting but terrible investment performance. What's the combined effect on float's value?",
        commentary:
          "This is the crucial insight: cost of float is only half the equation. If you earn 'free' float but then lose money investing it, the net effect is negative. Fairfax's macro bets (equity hedges, short positions) occasionally destroyed investment value even in rising markets. Berkshire never had negative annual investment returns this frequently. Watsa's contrarian style created a more volatile path even with similar underwriting quality.",
      },
      {
        id: "ffh-3",
        module: "capital-allocation",
        question:
          "Fairfax holds 35% in equities — between Berkshire's 45% and Markel's 25%. But the composition is very different: Fairfax owns Indian conglomerates, Greek banks, and restaurant chains. How should you think about that?",
        hint: "Consider concentration risk, emerging market risk, and the quality of each position's compounding ability.",
        commentary:
          "Allocation percentage is surface-level analysis. Fairfax's equity portfolio is more concentrated, more geographically diverse (India, Greece, Canada), and includes more illiquid or operationally complex businesses. That's not inherently bad — some of these (Fairfax India) have compounded extremely well — but the risk profile is categorically different from Berkshire's Coca-Cola/Apple/Amex portfolio. Students should learn to look through the percentage to the underlying quality and liquidity.",
      },
    ],
  },
  {
    id: "wtm",
    name: "White Mountains Insurance Group",
    ticker: "WTM",
    description:
      "A deal-oriented holding company that has owned, restructured, and sold insurance businesses over decades. More transactional than Berkshire — thinks like a private equity firm that happens to know insurance.",
    lines: ["P&C (via subsidiaries)", "Runoff", "Specialty"],
    hasNonInsuranceOps: true,
    nonInsuranceDescription:
      "NSM Insurance Group, Kudu Investment Management, and various minority stakes. WTM has also done direct deals with Berkshire (swapped its stake for runoff units and cash).",
    investmentMix: { cash: 20, bonds: 50, equities: 20, other: 10 },
    historicalData: [
      { year: 2015, float: 3200, equity: 3400, combinedRatio: 91.0, lossRatio: 58.0, expenseRatio: 33.0, investmentReturn: 2.1 },
      { year: 2016, float: 3400, equity: 3700, combinedRatio: 93.0, lossRatio: 60.0, expenseRatio: 33.0, investmentReturn: 7.8 },
      { year: 2017, float: 3100, equity: 3800, combinedRatio: 99.0, lossRatio: 66.0, expenseRatio: 33.0, investmentReturn: 9.2 },
      { year: 2018, float: 2800, equity: 3500, combinedRatio: 95.0, lossRatio: 62.0, expenseRatio: 33.0, investmentReturn: -1.5 },
      { year: 2019, float: 3000, equity: 4100, combinedRatio: 94.0, lossRatio: 61.0, expenseRatio: 33.0, investmentReturn: 14.3 },
      { year: 2020, float: 3300, equity: 3900, combinedRatio: 96.0, lossRatio: 63.0, expenseRatio: 33.0, investmentReturn: 1.2 },
      { year: 2021, float: 3600, equity: 4800, combinedRatio: 92.0, lossRatio: 59.0, expenseRatio: 33.0, investmentReturn: 18.5 },
      { year: 2022, float: 3800, equity: 4200, combinedRatio: 94.0, lossRatio: 61.0, expenseRatio: 33.0, investmentReturn: -8.3 },
      { year: 2023, float: 4000, equity: 4900, combinedRatio: 91.0, lossRatio: 58.5, expenseRatio: 32.5, investmentReturn: 12.7 },
      { year: 2024, float: 4200, equity: 5300, combinedRatio: 92.0, lossRatio: 59.0, expenseRatio: 33.0, investmentReturn: 15.1 },
    ],
    socraticPrompts: [
      {
        id: "wtm-1",
        module: "float-basics",
        question:
          "White Mountains' float barely grew from $3.2B to $4.2B over 10 years — a CAGR of only ~2.8%. Berkshire's grew at ~6.9%. Is WTM doing something wrong?",
        hint: "WTM has actively sold and restructured insurance businesses during this period. Float growth isn't always the goal.",
        commentary:
          "White Mountains is a different animal: it's a 'capital recycler,' not a 'float accumulator.' It buys insurance businesses, improves them, sometimes sells them, and redeploys capital. Low float growth doesn't mean failure — it means a different strategy. The question for Ballast analysis is: does the float WTM holds have good economics (low cost, decent duration), even if it isn't growing fast? The answer is yes — combined ratios have been consistently strong.",
      },
      {
        id: "wtm-2",
        module: "underwriting",
        question:
          "WTM's 10-year average combined ratio is about 93.7% — very similar to Markel's 93.5%. If underwriting quality is similar, why does WTM trade at a different P/B multiple?",
        hint: "Think beyond underwriting — what else determines an insurer's value? Growth? Capital allocation track record? Predictability?",
        commentary:
          "Valuation reflects more than just underwriting quality. Markel has a clearer 'compounding narrative' (growing float, growing Ventures, long-term book value growth). WTM is more transactional and harder to model — it might sell a subsidiary next quarter, or do a big acquisition. Predictability gets a premium. WTM's return on equity might be competitive, but the market often assigns a lower multiple to complex, deal-driven holding companies because the future shape of the business is harder to forecast.",
      },
      {
        id: "wtm-3",
        module: "capital-allocation",
        question:
          "White Mountains once swapped its Berkshire Hathaway shares directly with Buffett in exchange for a runoff business and cash. What does that transaction tell you about how WTM thinks about capital?",
        hint: "Most investors would never sell Berkshire shares. What would make that trade rational?",
        commentary:
          "WTM traded a passive investment (Berkshire shares) for an active one (a runoff insurance business it could manage and extract value from). This is the hallmark of an operator-investor: they'd rather own something they can improve than something that compounds passively. It's a fundamentally different philosophy from 'buy and hold forever' — and it works when management truly has operational skill. This deal illuminates why WTM looks different from Berkshire despite operating in the same industry.",
      },
    ],
  },
  {
    id: "hhh",
    name: "Howard Hughes Holdings",
    ticker: "HHH",
    description:
      "Bill Ackman's experiment: bolt a Berkshire-style insurance engine onto a real estate developer. In 2026, HHH acquired Vantage Group ($2.1B specialty insurer) to create an insurance float + real assets hybrid.",
    lines: ["Specialty (via Vantage)", "Reinsurance (via Vantage)"],
    hasNonInsuranceOps: true,
    nonInsuranceDescription:
      "Master-planned communities, operating assets (The Woodlands, Ward Village, Summerlin), and development properties. Real estate is the original business; insurance is the new engine.",
    investmentMix: { cash: 30, bonds: 30, equities: 10, other: 30 },
    historicalData: [
      { year: 2024, float: null, equity: 4200, combinedRatio: null, lossRatio: null, expenseRatio: null, investmentReturn: null },
    ],
    socraticPrompts: [
      {
        id: "hhh-1",
        module: "float-basics",
        question:
          "HHH just acquired an insurer. It has real estate assets but no track record of managing float. How would you evaluate whether this combination can work — before there's any data?",
        hint: "Think about what you'd need to see in the first 2-3 years of combined operations. What metrics would signal success vs failure?",
        commentary:
          "Without historical data, you evaluate: (1) Vantage's standalone underwriting track record — was it profitable before acquisition? (2) Ackman's stated investment philosophy and track record with Pershing Square. (3) Whether HHH's capital structure can absorb insurance volatility on top of real estate cyclicality. (4) Management incentives — does Ackman have enough skin in the game to maintain underwriting discipline? This is the 'pre-data' version of the Ballast framework: assessing the ingredients before the recipe has been tested.",
      },
      {
        id: "hhh-2",
        module: "underwriting",
        question:
          "Ackman says HHH will replicate Berkshire's model. But Buffett spent 60 years building insurance operations organically and through acquisitions he deeply understood. Ackman bought a single insurer. What's different about the risk profile?",
        hint: "Consider concentration, track record, and operational depth.",
        commentary:
          "Berkshire's insurance operations are massively diversified: GEICO, Gen Re, Berkshire Hathaway Primary Group, and National Indemnity, spanning auto, commercial, reinsurance, and specialty. HHH has one insurer (Vantage). That concentration means a single bad underwriting year or a key-person departure could be far more damaging. Buffett also built deep institutional knowledge over decades. HHH is trying to compress that into an acquisition. It might work — but the risk is categorically different from what Berkshire faced after decades of operation.",
      },
      {
        id: "hhh-3",
        module: "capital-allocation",
        question:
          "If you could only watch three metrics over the next three years to judge whether HHH's 'Berkshire model' is working, what would they be and why?",
        hint: "Think about what separates narrative from substance. What numbers can't be faked or marketed away?",
        commentary:
          "The three metrics: (1) Combined ratio at Vantage — is the float actually free or cheap? If it's consistently above 100%, the entire thesis collapses regardless of what Ackman says on earnings calls. (2) Book value per share growth — is the combination actually compounding, or is the complexity destroying value? (3) Float growth relative to underwriting quality — is HHH growing float by writing more business, and if so, is it maintaining discipline? These cut through the narrative and tell you whether the engine is running or the marketing is ahead of the reality.",
      },
    ],
  },
];

export const modules = [
  {
    id: "float-basics",
    title: "What Is Float — And When Does It Destroy Value?",
    number: 1,
    description:
      "Most people learn float as a definition. Here you'll learn it as an economic force — one that can compound wealth or quietly bankrupt a company.",
  },
  {
    id: "finding-float",
    title: "Finding Float in Real Filings",
    number: 2,
    description:
      "Open a 10-K. Navigate to the balance sheet. Pull the numbers that actually matter. No one teaches this step by step — until now.",
  },
  {
    id: "underwriting",
    title: "Combined Ratios, Cost of Float, and Underwriting Quality",
    number: 3,
    description:
      "The heart of the framework. You'll compute cost of float, classify underwriting quality, and learn to spot the difference between cheap capital and expensive disguise.",
  },
  {
    id: "capital-allocation",
    title: "Capital Allocation and the Investment Engine",
    number: 4,
    description:
      "Float is the fuel. Investment skill is the engine. Here you'll evaluate how management deploys float — and whether their investment philosophy matches their structure.",
  },
  {
    id: "comparison",
    title: "Comparing Float Businesses: Berkshire vs. Markel vs. Fairfax vs. WTM",
    number: 5,
    description:
      "Side-by-side analysis using everything you've learned. You'll rank, classify, and justify — not just observe.",
  },
  {
    id: "fake-berkshires",
    title: "Spotting Fake Mini-Berkshires",
    number: 6,
    description:
      "The checklist that separates real float compounders from marketing narratives. Apply it to HHH and any future 'next Berkshire' claim.",
  },
];
