"use client";

import { useState } from "react";
import Link from "next/link";
import { hypergeometricPMF, hypergeometricDistribution } from "@/lib/poker-math";

export default function HypergeometricPage() {
  const [N, setN] = useState(47);
  const [K, setK] = useState(9);
  const [n, setNdraws] = useState(2);

  const dist = hypergeometricDistribution(N, K, n);
  const mean = (n * K) / N;
  const variance = (n * K * (N - K) * (N - n)) / (N * N * (N - 1));
  const stdDev = Math.sqrt(variance);
  const maxProb = Math.max(...dist.map(d => d.probability));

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

      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-2">🎲 Hypergeometric Distribution</h1>
        <p className="text-gray-400 mb-8">Exact card probabilities — sampling without replacement</p>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6 mb-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Parameters</h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="text-xs text-gray-400 block mb-1">N (population size)</label>
              <input type="number" value={N} onChange={e => setN(Math.max(1, Number(e.target.value)))} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
              <div className="text-xs text-gray-500 mt-1">Default: 47 (flop unknown cards)</div>
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">K (successes in population)</label>
              <input type="number" value={K} onChange={e => setK(Math.max(0, Number(e.target.value)))} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
              <div className="text-xs text-gray-500 mt-1">Default: 9 (flush outs)</div>
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">n (sample size)</label>
              <input type="number" value={n} onChange={e => setNdraws(Math.max(1, Number(e.target.value)))} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
              <div className="text-xs text-gray-500 mt-1">Default: 2 (turn + river)</div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-4 text-center">
            <div className="text-xs text-gray-500 mb-1">Mean</div>
            <div className="text-2xl font-bold text-[#f0b90b]">{mean.toFixed(3)}</div>
            <div className="text-xs text-gray-400">nK/N = {n}×{K}/{N}</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-4 text-center">
            <div className="text-xs text-gray-500 mb-1">Variance</div>
            <div className="text-2xl font-bold text-[#f0b90b]">{variance.toFixed(4)}</div>
            <div className="text-xs text-gray-400">σ² = {(stdDev).toFixed(4)}</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-4 text-center">
            <div className="text-xs text-gray-500 mb-1">P(≥1 hit)</div>
            <div className="text-2xl font-bold text-green-400">{((1 - dist[0]?.probability) * 100).toFixed(2)}%</div>
            <div className="text-xs text-gray-400">Chance of at least 1 success</div>
          </div>
        </div>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6 mb-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Distribution</h2>
          <div className="flex items-end gap-1 h-40">
            {dist.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div className="text-xs text-gray-400 mb-1">{(d.probability * 100).toFixed(1)}%</div>
                <div className="w-full bg-[#f0b90b] rounded-t" style={{ height: `${d.probability / maxProb * 100}%`, minHeight: "4px" }}></div>
                <div className="text-xs text-gray-500 mt-1">{d.k}</div>
              </div>
            ))}
          </div>
          <div className="text-center text-xs text-gray-500 mt-2">Number of successes (out of {n} draws)</div>
        </div>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Poker Context: Flush Draw (9 outs, 47 unknowns)</h2>
          <div className="text-sm text-gray-300 space-y-2">
            <p>Hypergeometric gives <strong>exact</strong> probabilities (no independence assumption):</p>
            <ul className="list-disc list-inside text-gray-400 space-y-1 ml-4">
              <li>P(exactly 0 flush cards in 2): {(hypergeometricPMF(0, 47, 9, 2) * 100).toFixed(2)}%</li>
              <li>P(exactly 1 flush card in 2): {(hypergeometricPMF(1, 47, 9, 2) * 100).toFixed(2)}%</li>
              <li>P(exactly 2 flush cards in 2): {(hypergeometricPMF(2, 47, 9, 2) * 100).toFixed(2)}%</li>
              <li>P(at least 1 in 2): {((1 - hypergeometricPMF(0, 47, 9, 2)) * 100).toFixed(2)}%</li>
            </ul>
            <p className="mt-2">Compare with binomial approximation (with replacement): {(1 - Math.pow(1 - 9 / 47, 2) * 100).toFixed(2)}%</p>
            <p className="mt-2">The hypergeometric is <strong>always</strong> more accurate for cards since we draw without replacement.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
