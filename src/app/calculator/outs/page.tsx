"use client";

import { useState } from "react";
import Link from "next/link";

export default function OutsPage() {
  const [outs, setOuts] = useState(9);
  const [street, setStreet] = useState<"flop" | "turn">("flop");

  const cardsRemaining = street === "flop" ? 47 : 46;
  const cardsToCome = street === "flop" ? 2 : 1;

  const hitProbability = 1 - ((cardsRemaining - outs) / cardsRemaining) * ((cardsRemaining - outs - 1) / (cardsRemaining - 1));
  const singleCardProb = outs / cardsRemaining;
  const hit = street === "flop" ? hitProbability : singleCardProb;
  const miss = 1 - hit;

  const rule4 = outs * 4;
  const rule2 = outs * 2;

  return (
    <div className="min-h-screen bg-[#0b0e11] text-white">
      <nav className="flex items-center justify-between p-4 border-b border-[#1e222d]">
        <Link href="/" className="text-xl font-bold text-[#f0b90b]">PokerTheory</Link>
        <div className="flex gap-6">
          <Link href="/calculator" className="text-gray-400 hover:text-[#f0b90b] transition-colors">← Calculators</Link>
          <Link href="/visualize" className="text-gray-400 hover:text-[#f0b90b] transition-colors">Visualizations</Link>
          <Link href="/strategy" className="text-gray-400 hover:text-[#f0b90b] transition-colors">Strategy</Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-6">🎯 Outs & Draw Calculator</h1>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6 mb-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs text-gray-400 block mb-1">Number of Outs</label>
              <input type="number" value={outs} onChange={e => setOuts(Number(e.target.value))} min={1} max={15} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Street</label>
              <select value={street} onChange={e => setStreet(e.target.value as any)} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white">
                <option value="flop">Flop (2 cards to come)</option>
                <option value="turn">Turn (1 card to come)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-5">
            <div className="text-xs text-gray-500 mb-1">Exact Hit Probability</div>
            <div className="text-3xl font-bold text-[#f0b90b]">{(hit * 100).toFixed(1)}%</div>
            <div className="text-xs text-gray-400 mt-1">{cardsToCome} card{cardsToCome > 1 ? "s" : ""} to come</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-5">
            <div className="text-xs text-gray-500 mb-1">Rule of {cardsToCome === 2 ? "4" : "2"}</div>
            <div className="text-3xl font-bold text-[#f0b90b]">{cardsToCome === 2 ? rule4 : rule2}%</div>
            <div className="text-xs text-gray-400 mt-1">Quick estimate (actual: {(hit * 100).toFixed(1)}%)</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-5">
            <div className="text-xs text-gray-500 mb-1">Miss Probability</div>
            <div className="text-3xl font-bold text-red-400">{(miss * 100).toFixed(1)}%</div>
            <div className="text-xs text-gray-400 mt-1">Chance draw doesn't hit</div>
          </div>
        </div>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6 mb-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Common Outs Reference</h2>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            {[
              { draw: "Flush draw (9 outs)", outs: 9 },
              { draw: "Open-ended straight (8 outs)", outs: 8 },
              { draw: "Gutshot straight (4 outs)", outs: 4 },
              { draw: "Backdoor flush (6 outs to draw)", outs: 6 },
              { draw: "Overcards + gutshot (6 outs)", outs: 6 },
              { draw: "Trips possibility (2 outs)", outs: 2 },
            ].map((d, i) => (
              <button key={i} onClick={() => setOuts(d.outs)} className={`text-left px-3 py-2 rounded transition-colors ${outs === d.outs ? "bg-[#f0b90b] text-black" : "bg-[#1a1e2a] text-gray-300 hover:bg-[#2a2e3a]"}`}>
                {d.draw} → {(d.outs * (street === "flop" ? 4 : 2)).toFixed(0)}% (rule of {street === "flop" ? "4" : "2"})
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Probability Table ({outs} outs)</h2>
          <div className="text-xs font-mono text-gray-300">
            <div>Turn hit: {(outs / 47 * 100).toFixed(2)}% (47 unknown cards)</div>
            <div>Turn + River: {(1 - (1 - outs / 47) * (1 - outs / 46) * 100).toFixed(2)}% (both tries)</div>
            <div>Miss both: {((1 - outs / 47) * (1 - outs / 46) * 100).toFixed(2)}%</div>
            <div>Binomial: n={street === "flop" ? 2 : 1}, p={((outs / (street === "flop" ? 47 : 46)).toFixed(4))}, P(≥1 hit) = 1 - (1-p)^n = {(hit * 100).toFixed(2)}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
