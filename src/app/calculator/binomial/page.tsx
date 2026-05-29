"use client";

import { useState } from "react";
import Link from "next/link";
import { binomialPMF, binomialCDF, binomialMean, binomialVariance, binomialStdDev, binomialDistribution } from "@/lib/poker-math";

export default function BinomialPage() {
  const [n, setN] = useState(1000);
  const [p, setP] = useState(0.55);

  const mean = binomialMean(n, p);
  const variance = binomialVariance(n, p);
  const stdDev = binomialStdDev(n, p);
  const dist = binomialDistribution(Math.min(n, 100), p);
  const probWithin1SD = binomialCDF(Math.floor(mean + stdDev), Math.min(n, 100), p) - binomialCDF(Math.ceil(mean - stdDev) - 1, Math.min(n, 100), p);
  const probWithin2SD = binomialCDF(Math.floor(mean + 2 * stdDev), Math.min(n, 100), p) - binomialCDF(Math.ceil(mean - 2 * stdDev) - 1, Math.min(n, 100), p);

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
        <h1 className="text-3xl font-bold mb-2">📈 Binomial Distribution</h1>
        <p className="text-gray-400 mb-8">Model poker outcomes: wins/losses with fixed probability over n trials</p>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6 mb-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Parameters</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs text-gray-400 block mb-1">n (number of hands/trials)</label>
              <input type="number" value={n} onChange={e => setN(Number(e.target.value))} min={1} max={100000} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">p (win probability 0-1)</label>
              <input type="number" value={p} onChange={e => setP(Math.min(1, Math.max(0, Number(e.target.value))))} min={0} max={1} step={0.01} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-4 text-center">
            <div className="text-xs text-gray-500 mb-1">Mean (μ)</div>
            <div className="text-2xl font-bold text-[#f0b90b]">{mean.toFixed(1)}</div>
            <div className="text-xs text-gray-400">np = {n} × {p}</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-4 text-center">
            <div className="text-xs text-gray-500 mb-1">Variance (σ²)</div>
            <div className="text-2xl font-bold text-[#f0b90b]">{variance.toFixed(1)}</div>
            <div className="text-xs text-gray-400">np(1-p) = {n}×{p}×{(1-p).toFixed(2)}</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-4 text-center">
            <div className="text-xs text-gray-500 mb-1">Std Dev (σ)</div>
            <div className="text-2xl font-bold text-[#f0b90b]">{stdDev.toFixed(1)}</div>
            <div className="text-xs text-gray-400">√variance</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-4 text-center">
            <div className="text-xs text-gray-500 mb-1">Range (±1 SD)</div>
            <div className="text-2xl font-bold text-[#f0b90b]">{Math.max(0, mean - stdDev).toFixed(0)}-{(mean + stdDev).toFixed(0)}</div>
            <div className="text-xs text-gray-400">~68% of outcomes</div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-5">
            <div className="text-xs text-gray-500 mb-1">Within ±1 SD</div>
            <div className="text-2xl font-bold text-green-400">{(probWithin1SD * 100).toFixed(2)}%</div>
            <div className="text-xs text-gray-400 mt-1">Expected: ~68.27% (normal approx)</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-5">
            <div className="text-xs text-gray-500 mb-1">Within ±2 SD</div>
            <div className="text-2xl font-bold text-green-400">{(probWithin2SD * 100).toFixed(2)}%</div>
            <div className="text-xs text-gray-400 mt-1">Expected: ~95.45% (normal approx)</div>
          </div>
        </div>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6 mb-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Poker Application: ROI Confidence</h2>
          <div className="text-sm text-gray-300 space-y-2">
            <p>If you're a +{Math.round((p - 0.5) * 200)}bb/100 player (win rate {p * 100}%), after playing {n.toLocaleString()} hands:</p>
            <ul className="list-disc list-inside text-gray-400 space-y-1 ml-4">
              <li>Expected wins: <strong>{mean.toFixed(0)}</strong> (range {Math.max(0, mean - stdDev).toFixed(0)} to {(mean + stdDev).toFixed(0)})</li>
              <li>95% confidence interval: {Math.max(0, mean - 2 * stdDev).toFixed(0)} to {(mean + 2 * stdDev).toFixed(0)} wins</li>
              <li>Chance of being unprofitable (below 50%): <strong>{(binomialCDF(Math.floor(n * 0.5), Math.min(n, 100), p) * 100).toFixed(2)}%</strong></li>
            </ul>
          </div>
        </div>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Formula Reference</h2>
          <div className="text-xs font-mono space-y-2 text-gray-300">
            <div><strong>PMF:</strong> P(X=k) = C(n,k) · p^k · (1-p)^(n-k)</div>
            <div><strong>CDF:</strong> P(X≤k) = Σ(i=0..k) C(n,i) · p^i · (1-p)^(n-i)</div>
            <div><strong>Mean:</strong> μ = np = {mean.toFixed(4)}</div>
            <div><strong>Variance:</strong> σ² = np(1-p) = {variance.toFixed(4)}</div>
            <div><strong>Std Dev:</strong> σ = √(np(1-p)) = {stdDev.toFixed(4)}</div>
            <div><strong>Coeff of Variation:</strong> CV = σ/μ = {(stdDev / mean).toFixed(4)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
