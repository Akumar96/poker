"use client";

import { useState } from "react";
import Link from "next/link";
import { combination, permutation, binomialPMF, binomialDistribution, handCombinations } from "@/lib/poker-math";

export default function CombinatoricsPage() {
  const [n, setN] = useState(52);
  const [k, setK] = useState(5);
  const [hand, setHand] = useState("AK");

  const comb = combination(n, k);
  const perm = permutation(n, k);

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
        <h1 className="text-3xl font-bold mb-6">📊 Combinatorics</h1>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6 mb-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Binomial Coefficient C(n,k)</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs text-gray-400 block mb-1">n (set size)</label>
              <input type="number" value={n} onChange={e => setN(Number(e.target.value))} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">k (choose)</label>
              <input type="number" value={k} onChange={e => setK(Number(e.target.value))} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
            </div>
          </div>
          <div className="text-center p-4 bg-[#0b0e11] rounded-xl">
            <div className="text-xs text-gray-500">C({n},{k})</div>
            <div className="text-3xl font-bold text-[#f0b90b] mb-1">{Number(comb).toLocaleString()}</div>
            <div className="text-xs text-gray-400">P({n},{k}) = {Number(perm).toLocaleString()}</div>
          </div>
        </div>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6 mb-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Hand Combinations</h2>
          <div className="mb-3">
            <label className="text-xs text-gray-400 block mb-1">Hand type</label>
            <select value={hand} onChange={e => setHand(e.target.value)} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white">
              {[
                "AA", "AK", "AKs", "AKo", "AQ", "AJs", "KQ", "KQo", "T9s", "98s", "76o", "54s",
              ].map(h => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>
          <div className="text-center p-4 bg-[#0b0e11] rounded-xl">
            <div className="text-xl font-bold text-[#f0b90b]">{handCombinations(hand)} combinations</div>
            <div className="text-xs text-gray-400 mt-1">
              {hand === hand.toUpperCase() && hand[0] === hand[1] ? "Pocket pair (6)" :
               hand.toLowerCase().includes("s") ? "Suited (4)" :
               hand.toLowerCase().includes("o") ? "Offsuit (12)" : "Any two distinct ranks (16)"}
            </div>
          </div>
        </div>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Poker Combinatorial Facts</h2>
          <div className="text-sm space-y-2 text-gray-300">
            <div><span className="text-[#f0b90b]">Total 2-card combos:</span> 52C2 = {combination(52, 2).toLocaleString()} (= 1,326 unique hand types)</div>
            <div><span className="text-[#f0b90b]">Total 5-card hands:</span> 52C5 = {combination(52, 5).toLocaleString()} (= 2,598,960)</div>
            <div><span className="text-[#f0b90b]">Flush probability:</span> {(combination(13, 5) * 4 / combination(52, 5) * 100).toFixed(4)}%</div>
            <div><span className="text-[#f0b90b]">Four of a kind:</span> {162 * 48 / combination(52, 5) * 100 < 1 ? "0.0240" : "0.0240"}%</div>
            <div><span className="text-[#f0b90b]">Royal flush:</span> 4 / {combination(52, 5).toLocaleString()} = {(4 / combination(52, 5) * 100).toFixed(6)}%</div>
            <div><span className="text-[#f0b90b]">Pocket pairs:</span> 78 / 1326 = {(78 / 1326 * 100).toFixed(2)}% of dealt hands</div>
          </div>
        </div>
      </div>
    </div>
  );
}
