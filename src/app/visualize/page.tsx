"use client";

import { useState } from "react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";
import { binomialDistribution, hypergeometricDistribution, confidenceInterval, varianceAnalysis } from "@/lib/poker-math";

export default function VisualizePage() {
  return (
    <div className="min-h-screen bg-[#0b0e11] text-white">
      <nav className="flex items-center justify-between p-4 border-b border-[#1e222d]">
        <Link href="/" className="text-xl font-bold text-[#f0b90b]">PokerTheory</Link>
        <div className="flex gap-6">
          <Link href="/calculator" className="text-gray-400 hover:text-[#f0b90b] transition-colors">Calculator</Link>
          <Link href="/strategy" className="text-gray-400 hover:text-[#f0b90b] transition-colors">Strategy</Link>
        </div>
      </nav>

      <div className="px-6 py-10">
        <h1 className="text-4xl font-bold mb-2 text-center">📊 Visualizations</h1>
        <p className="text-gray-400 mb-10 text-center">Interactive charts for probability distributions, equity curves, and variance</p>

        <div className="grid lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
          <BinomialChart />
          <HypergeometricChart />
          <EquityCurve />
          <VarianceAnalyzer />
        </div>
      </div>
    </div>
  );
}

function BinomialChart() {
  const [n, setN] = useState(20);
  const [p, setP] = useState(0.5);
  const data = binomialDistribution(n, p);

  return (
    <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-1">Binomial Distribution</h2>
      <p className="text-gray-400 text-xs mb-4">PMF and CDF overlay</p>
      <div className="flex gap-4 mb-4">
        <div>
          <label className="text-xs text-gray-400 block mb-1">n = {n}</label>
          <input type="range" min={5} max={50} value={n} onChange={e => setN(Number(e.target.value))} className="w-32" />
        </div>
        <div>
          <label className="text-xs text-gray-400 block mb-1">p = {p}</label>
          <input type="range" min={1} max={99} value={p * 100} onChange={e => setP(Number(e.target.value) / 100)} className="w-32" />
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e222d" />
          <XAxis dataKey="k" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip contentStyle={{ background: "#1a1e2a", border: "1px solid #2a2e3a", borderRadius: "8px" }} labelStyle={{ color: "#fff" }} />
          <Legend />
          <Bar dataKey="probability" name="PMF" fill="#f0b90b" />
          <Line type="monotone" dataKey="cdf" name="CDF" stroke="#3b82f6" strokeWidth={2} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function HypergeometricChart() {
  const [N, setN] = useState(47);
  const [K, setK] = useState(9);
  const [n, setn] = useState(2);
  const data = hypergeometricDistribution(N, K, n);

  return (
    <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-1">Hypergeometric Distribution</h2>
      <p className="text-gray-400 text-xs mb-4">Drawing {n} cards from {N} with {K} successes</p>
      <div className="flex gap-4 mb-4">
        <div>
          <label className="text-xs text-gray-400 block mb-1">N = {N}</label>
          <input type="range" min={10} max={52} value={N} onChange={e => setN(Math.max(Number(e.target.value), K + n))} className="w-24" />
        </div>
        <div>
          <label className="text-xs text-gray-400 block mb-1">K = {K}</label>
          <input type="range" min={1} max={13} value={K} onChange={e => setK(Math.min(Number(e.target.value), N - n))} className="w-24" />
        </div>
        <div>
          <label className="text-xs text-gray-400 block mb-1">n = {n}</label>
          <input type="range" min={1} max={10} value={n} onChange={e => setn(Math.min(Math.max(Number(e.target.value), 1), Math.min(K, N - K)))} className="w-24" />
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e222d" />
          <XAxis dataKey="k" stroke="#666" fontSize={12} label={{ value: "Successes", position: "insideBottom", offset: -10, fill: "#666" }} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip contentStyle={{ background: "#1a1e2a", border: "1px solid #2a2e3a", borderRadius: "8px" }} labelStyle={{ color: "#fff" }} />
          <Bar dataKey="probability" name="P(X=k)" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function EquityCurve() {
  const [winRate, setWinRate] = useState(5);

  const data = Array.from({ length: 21 }, (_, i) => {
    const hands = i * 1000;
    const profitBB = (winRate / 100) * hands;
    const stdDev = 3.5 * Math.sqrt(hands);
    return {
      hands: `${(hands / 1000).toFixed(0)}k`,
      handsNum: hands,
      profit: Math.round(profitBB),
      upper: Math.round(profitBB + 2 * stdDev),
      lower: Math.round(profitBB - 2 * stdDev),
    };
  });

  return (
    <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-1">Equity Curve</h2>
      <p className="text-gray-400 text-xs mb-4">Expected profit ± 95% confidence band (σ = 3.5bb/100h)</p>
      <div className="flex gap-4 mb-4">
        <div>
          <label className="text-xs text-gray-400 block mb-1">Win rate: {winRate} bb/100h</label>
          <input type="range" min={-10} max={20} value={winRate} onChange={e => setWinRate(Number(e.target.value))} className="w-40" />
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e222d" />
          <XAxis dataKey="hands" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip contentStyle={{ background: "#1a1e2a", border: "1px solid #2a2e3a", borderRadius: "8px" }} />
          <Legend />
          <Area type="monotone" dataKey="upper" name="Upper 95%" fill="#f0b90b20" stroke="#f0b90b80" strokeWidth={1} />
          <Line type="monotone" dataKey="profit" name="Expected Profit" stroke="#f0b90b" strokeWidth={3} />
          <Area type="monotone" dataKey="lower" name="Lower 95%" fill="#1a1e2a" stroke="#f0b90b80" strokeWidth={1} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function VarianceAnalyzer() {
  const sessions = [
    { hands: 1000, profit: 250 },
    { hands: 2000, profit: 150 },
    { hands: 3000, profit: 550 },
    { hands: 4000, profit: 450 },
    { hands: 5000, profit: 700 },
    { hands: 6000, profit: 380 },
    { hands: 7000, profit: 950 },
    { hands: 8000, profit: 850 },
    { hands: 9000, profit: 1100 },
    { hands: 10000, profit: 1200 },
  ];

  const nHands = sessions.map(s => s.hands);
  const profits = sessions.map(s => s.profit);
  const stats = varianceAnalysis(nHands, profits);

  return (
    <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-1">Variance Analysis</h2>
      <p className="text-gray-400 text-xs mb-4">Sample session profits across hand counts</p>
      <div className="grid grid-cols-4 gap-2 mb-4">
        <div className="bg-[#0b0e11] p-2 rounded text-center">
          <div className="text-xs text-gray-500">Mean</div>
          <div className="text-sm font-bold text-[#f0b90b]">{stats.mean.toFixed(0)}bb</div>
        </div>
        <div className="bg-[#0b0e11] p-2 rounded text-center">
          <div className="text-xs text-gray-500">Var</div>
          <div className="text-sm font-bold text-[#f0b90b]">{stats.variance.toFixed(0)}</div>
        </div>
        <div className="bg-[#0b0e11] p-2 rounded text-center">
          <div className="text-xs text-gray-500">Std Dev</div>
          <div className="text-sm font-bold text-[#f0b90b]">{stats.stdDev.toFixed(0)}bb</div>
        </div>
        <div className="bg-[#0b0e11] p-2 rounded text-center">
          <div className="text-xs text-gray-500">CV</div>
          <div className="text-sm font-bold text-[#f0b90b]">{stats.cv.toFixed(3)}</div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={sessions}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e222d" />
          <XAxis dataKey="hands" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip contentStyle={{ background: "#1a1e2a", border: "1px solid #2a2e3a", borderRadius: "8px" }} />
          <Legend />
          <Line type="monotone" dataKey="profit" name="Cumulative Profit" stroke="#10b981" strokeWidth={2} dot={{ fill: "#10b981" }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
