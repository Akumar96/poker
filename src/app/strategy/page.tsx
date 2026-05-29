"use client";

import { useState } from "react";
import Link from "next/link";

const handMatrix = [
  ["AA", "AKs", "AQs", "KQs", "AKo", "AJs", "KTs", "A2s", "A5o", "AQo"],
  ["KK", "KQo", "QJs", "ATs", "A4s", "A3o", "KJo", "QTs", "A6o", "K9s"],
  ["QQ", "KJs", "JTs", "QJo", "K9o", "K8s", "T9s", "K4o", "A2o", "K5o"],
  ["JJ", "Q9s", "J9s", "ATo", "K3o", "K7s", "T8s", "Q8s", "Q3o", "K6o"],
  ["TT", "J8s", "T9o", "K2o", "Q5o", "J7s", "98s", "Q4o", "J6s", "J2o"],
  ["99", "T4s", "J9o", "Q2o", "K4s", "T5s", "J3o", "97s", "Q6o", "T3o"],
  ["88", "T6s", "T7o", "J2o", "T2s", "Q7s", "96s", "J5o", "T7s", "J4o"],
  ["77", "94s", "87s", "J4s", "T3o", "95s", "86s", "T4o", "Q8o", "85s"],
  ["66", "85s", "76s", "84s", "93s", "T8o", "75s", "94o", "J7o", "65s"],
  ["55", "74s", "65s", "73s", "83s", "96o", "64s", "85o", "97o", "82s"],
];

const categories = {
  "Premium": ["AA", "KK", "QQ", "AKs"],
  "Strong": ["AQs", "AKo", "AAs", "KQs", "JJ", "QQ"],
  "Medium": ["AJs", "ATs", "KQo", "KTs", "QJs", "TT", "99"],
  "Small Pairs": ["88", "77", "66", "55", "44", "33", "22"],
  "Suited Connectors": ["T9s", "98s", "87s", "76s", "65s", "JTs"],
  "Big Suits": ["A2s", "A5s", "A4s", "KJs", "QTs"],
};

export default function StrategyPage() {
  const [activeTab, setActiveTab] = useState("ranges");
  const [position, setPosition] = useState("BTN");

  const ranges: Record<string, string[]> = {
  "BB": ["AA", "AK", "AQ", "AT", "KK", "QQ", "JJ", "KT", "QT"],
  "UTG": ["AA", "AK", "AQ", "KK", "QQ", "JJ", "AKs"],
  "MP": ["AA", "AK", "AQ", "AT", "KK", "QQ", "JJ", "AJs", "KTs"],
  "CO": ["AA", "AK", "AQs", "AJs", "KK", "QQ", "JJ", "TT", "KTs", "QJs", "99s"],
  "BTN": ["AA", "AK", "AQs", "AJs", "ATs", "KK", "QQ", "JJ", "TT", "99", "KTs", "QJs", "T9s", "A5s", "A4s"],
  "SB": ["AA", "AK", "AQs", "A5s", "ATs", "KK", "QQ", "JJ", "TT", "99", "KTs", "QJs", "T9s", "A5s", "A4s"],
};

  const openingRange = ranges[position] || ranges["BTN"];

  const sections = [
    { id: "ranges", label: "Hand Ranges" },
    { id: "gto", label: "GTO Principles" },
    { id: "exploat", label: "Exploitation" },
    { id: "binomial", label: "Stat Modeling" },
  ];

  return (
    <div className="min-h-screen bg-[#0b0e11] text-white">
      <nav className="flex items-center justify-between p-4 border-b border-[#1e222d]">
        <Link href="/" className="text-xl font-bold text-[#f0b90b]">PokerTheory</Link>
        <div className="flex gap-6">
          <Link href="/calculator" className="text-gray-400 hover:text-[#f0b90b] transition-colors">Calculator</Link>
          <Link href="/visualize" className="text-gray-400 hover:text-[#f0b90b] transition-colors">Visualizations</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold mb-2">🧠 Strategy & Game Theory</h1>
        <p className="text-gray-400 mb-8">Hand ranges, GTO fundamentals, exploitation, and statistical decision-making</p>

        <div className="flex gap-2 mb-8">
          {sections.map(s => (
            <button key={s.id} onClick={() => setActiveTab(s.id)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${activeTab === s.id ? "bg-[#f0b90b] text-black" : "bg-[#141722] text-gray-400 hover:bg-[#1e222d]"}`}>
              {s.label}
            </button>
          ))}
        </div>

        {activeTab === "ranges" && (
          <div className="space-y-6">
            <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-2">Opening Range by Position</h2>
              <p className="text-gray-400 text-sm mb-4">Simplified tight-aggressive (TAG) opening ranges. Wider ranges are justified for exploitative play.</p>
              <div className="flex gap-2 mb-4">
                {["UTG", "MP", "CO", "BTN", "SB", "BB"].map(p => (
                  <button key={p} onClick={() => setPosition(p)} className={`px-3 py-1 rounded text-sm ${position === p ? "bg-[#f0b90b] text-black" : "bg-[#1a1e2a] text-gray-400"}`}>
                    {p}
                  </button>
                ))}
              </div>
              <div className="bg-[#0b0e11] rounded-xl p-4">
                <h3 className="font-semibold mb-2 text-[#f0b90b]">{position} Opening Range</h3>
                <div className="flex flex-wrap gap-2">
                  {openingRange.map((hand, i) => (
                    <span key={i} className="px-2 py-1 bg-[#f0b90b20] border border-[#f0b90b40] rounded text-sm">{hand}</span>
                  ))}
                </div>
                <div className="mt-2 text-xs text-gray-500">{openingRange.length} hand types (~{(openingRange.length / 169 * 100).toFixed(1)}% of all hands)</div>
              </div>
            </div>

            <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">Hand Category Guide</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(categories).map(([cat, hands]) => (
                  <div key={cat} className="p-4 bg-[#0b0e11] rounded-xl">
                    <h3 className="font-semibold text-[#f0b90b] mb-2">{cat}</h3>
                    <div className="flex flex-wrap gap-1">
                      {hands.map((hand, i) => (
                        <span key={i} className="px-2 py-1 bg-[#1a1e2a] rounded text-xs text-gray-300">{hand}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "gto" && (
          <div className="space-y-6 max-w-4xl">
            <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">Game Theory Optimal (GTO) Basics</h2>
              <div className="space-y-4 text-gray-300 text-sm">
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">1. Unexploitable Strategy</h3>
                  <p className="text-gray-400">A GTO strategy cannot be exploited by any opponent, even if they know your exact strategy. It forms a Nash equilibrium where neither player can gain by unilaterally changing.</p>
                </div>
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">2. Balanced Ranges</h3>
                  <p className="text-gray-400">Your betting range must include both value hands and bluffs in a mathematically determined ratio. The bluff-to-value ratio should make your opponent indifferent to calling or folding.</p>
                </div>
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">3. Optimal Bluff Frequency</h3>
                  <p className="text-gray-400">Bluff frequency = (Pot - Bet) / (Pot + Bet). For a pot-sized bet, bluff 50% of the time with your bluffs.</p>
                </div>
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">4. Optimal Call Frequency</h3>
                  <p className="text-gray-400">Calling too often makes your opponent over-bluff. Calling too little makes them over-value. The optimal call frequency makes bluffs EV-neutral.</p>
                </div>
              </div>
            </div>

            <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">The Math of Optimal Bet Sizing</h2>
              <div className="text-xs font-mono bg-[#0b0e11] p-4 rounded-lg text-gray-300 space-y-2">
                <div><strong>Pot odds offered:</strong> Pot / (Pot + Bet)</div>
                <div><strong>Required bluff frequency:</strong> (Pot - Bet) / (Pot + Bet)</div>
                <div><strong>For half pot bet:</strong> Bluff 33% of the time</div>
                <div><strong>For 3/4 pot bet:</strong> Bluff 25% of the time</div>
                <div><strong>For pot-sized bet:</strong> Bluff 20% of the time</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "exploit" && (
          <div className="space-y-6 max-w-4xl">
            <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">Exploitative Adjustments</h2>
              <div className="space-y-4 text-gray-300 text-sm">
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">Opponent Folds Too Much</h3>
                  <p className="text-gray-400">Increase your bluff frequency beyond the GTO optimal. If they fold 70%+ to single pots, bluff 40-50% of the time as aggressor.</p>
                </div>
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">Opponent Calls Too Much</h3>
                  <p className="text-gray-400">Eliminate bluffs from your range. Only bet for value. Use semi-bluffs with strong equity (draws + overcards).</p>
                </div>
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">Opponent Bluffs Too Much</h3>
                  <p className="text-gray-400">Widen your calling range. Call with any marginal hand when the math works. Consider raising with medium-strength hands to reverse roles.</p>
                </div>
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">Opponent Bluffs Too Little</h3>
                  <p className="text-gray-400">Widen your value betting range and fold marginal holdings more often. Consider checking behind with medium strength to induce bluffs.</p>
                </div>
              </div>
            </div>

            <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">EV Comparison: GTO vs Exploit</h2>
              <div className="text-sm text-gray-400 space-y-2">
                <p>GTO guarantees no losses against any strategy, but exploitative play maximizes gains against known tendencies.</p>
                <div className="text-xs font-mono bg-[#0b0e11] p-3 rounded-lg text-gray-300">
                  <div><strong>GTO EV:</strong> ≥ 0 (guaranteed)</div>
                  <div><strong>Exploit EV:</strong> ≥ GTO (if exploitable)</div>
                  <div><strong>Risk:</strong> If opponent plays perfectly, exploit EV = GTO EV</div>
                  <div><strong>Formula:</strong> Exploit EV = GTO EV + Edge·f(Deviation from GTO)</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "binomial" && (
          <div className="space-y-6 max-w-4xl">
            <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">Statistical Decision Making</h2>
              <div className="space-y-4 text-gray-300 text-sm">
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">Hypothesis Testing: Is My Strategy Good?</h3>
                  <p className="text-gray-400">Use binomial distribution to test if your win rate is significantly above 50%. H₀: p=0.5, H₁: p&gt;0.5. If P(≥your wins | p=0.5) &lt; 0.05, reject H₀.</p>
                </div>
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">Sample Size for Confidence</h3>
                  <p className="text-gray-400">To detect a true win rate of 55% with 95% confidence at α=0.05, you need about 267 hands. For 60%, 37 hands. More hands = tighter confidence intervals.</p>
                </div>
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">Variance Management</h3>
                  <p className="text-gray-400">Understanding that SD = √(n·p·(1-p)) tells you how volatile your results will be. With n=1000, p=0.55: SD=45.8 wins. Don't panic at downswings within 2 SD.</p>
                </div>
                <div className="p-4 bg-[#0b0e11] rounded-lg">
                  <h3 className="font-semibold text-[#f0b90b] mb-1">Bankroll Management</h3>
                  <p className="text-gray-400">Ruin probability can be modeled with binomial/normal distribution. With a 20-buyin bankroll and -4 SD risk, ruin probability &lt; 0.01% for a winning strategy.</p>
                </div>
              </div>
            </div>

            <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">Key Statistical Concepts</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-3 bg-[#0b0e11] rounded-lg">
                  <h4 className="font-semibold text-[#f0b90b] text-sm">Central Limit Theorem</h4>
                  <p className="text-xs text-gray-400 mt-1">Large sample averages converge to normal distribution, enabling confidence intervals.</p>
                </div>
                <div className="p-3 bg-[#0b0e11] rounded-lg">
                  <h4 className="font-semibold text-[#f0b90b] text-sm">Law of Large Numbers</h4>
                  <p className="text-xs text-gray-400 mt-1">As sample size increases, sample mean converges to true expected value.</p>
                </div>
                <div className="p-3 bg-[#0b0e11] rounded-lg">
                  <h4 className="font-semibold text-[#f0b90b] text-sm">Confidence Intervals</h4>
                  <p className="text-xs text-gray-400 mt-1">A 95% CI for win rate: [p̂ - 1.96·√(p̂(1-p̂)/n), p̂ + 1.96·√(p̂(1-p̂)/n)].</p>
                </div>
                <div className="p-3 bg-[#0b0e11] rounded-lg">
                  <h4 className="font-semibold text-[#f0b90b] text-sm">Bayesian Updating</h4>
                  <p className="text-xs text-gray-400 mt-1">Continuously update your beliefs about opponent strategy using Bayes theorem with observed frequencies.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
