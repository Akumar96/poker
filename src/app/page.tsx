"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [statsOpen, setStatsOpen] = useState(false);

  const nav = [
    { href: "/calculator", label: "Calculator", desc: "Equity, pot odds, EV, hand combos, and statistical tools" },
    { href: "/visualize", label: "Visualizations", desc: "Interactive charts: binomial distributions, equity curves, variance analysis" },
    { href: "/strategy", label: "Strategy", desc: "Hand ranges, GTO principles, exploit vs balance, ICM decision trees" },
  ];

  return (
    <div className="min-h-screen bg-[#0b0e11] text-white">
      <nav className="flex items-center justify-between p-4 border-b border-[#1e222d]">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold text-[#f0b90b]">♠ ♥ ♦ ♣</div>
          <span className="text-xl font-semibold">PokerTheory</span>
        </div>
        <div className="flex gap-6">
          {nav.map(n => (
            <Link key={n.href} href={n.href} className="text-gray-400 hover:text-[#f0b90b] transition-colors">
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

      <section className="px-6 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-4">
          The<span className="text-[#f0b90b]"> Science</span> of Poker
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Master poker through rigorous mathematics: probability theory, binomial distribution, combinatorics, expected value, game theory optimal play, and real-time statistical modeling.
        </p>
        <p className="text-sm text-gray-500 mb-8">
          Every decision, quantified. Every edge, calculated.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/calculator" className="px-6 py-3 bg-[#f0b90b] text-black font-bold rounded-lg hover:bg-[#d1a40a] transition-colors">
            Open Calculator
          </Link>
          <Link href="/strategy" className="px-6 py-3 border border-[#f0b90b] text-[#f0b90b] font-bold rounded-lg hover:bg-[#f0b90b20] transition-colors">
            Learn Strategy
          </Link>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Core Concepts</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Probability Theory", icon: "🎲", body: "Binomial distribution, hypergeometric probability, expected value, standard deviation, confidence intervals. Know exactly how likely every outcome is." },
            { title: "Combinatorics & Equity", icon: "🃏", body: "Hand combinations, range construction, Monte Carlo equity calculations, blocker effects. See the full combinatorial landscape." },
            { title: "GTO & Exploitation", icon: "🧠", body: "Nash equilibria, pot odds, implied odds, fold equity, ICM modeling. Play unexploitable poker while capitalizing on opponent mistakes." },
          ].map((c, i) => (
            <div key={i} className="p-6 bg-[#141722] rounded-xl border border-[#1e222d] hover:border-[#f0b90b40] transition-colors">
              <div className="text-3xl mb-3">{c.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{c.title}</h3>
              <p className="text-gray-400 text-sm">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Fundamental Mathematics</h2>
        <div className="bg-[#141722] rounded-xl border border-[#1e222d] p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-[#f0b90b] font-semibold mb-3">Binomial Distribution in Poker</h3>
              <p className="text-gray-400 text-sm mb-3">
                When you have a 30% chance to win a hand and play 1000 hands, the expected wins are 300 ± 45.8 (≈1 SD).
              </p>
              <div className="text-xs font-mono p-3 rounded bg-[#0b0e11] text-gray-300">
                P(X=k) = C(n,k) · p^k · (1-p)^(n-k)<br />
                μ = np = 300<br />
                σ = √(np(1-p)) = 45.8
              </div>
            </div>
            <div>
              <h3 className="text-[#f0b90b] font-semibold mb-3">Expected Value Framework</h3>
              <p className="text-gray-400 text-sm mb-3">
                Every action has an EV. Positive EV decisions compound over time, while variance creates the noise.
              </p>
              <div className="text-xs font-mono p-3 rounded bg-[#0b0e11] text-gray-300">
                EV = p·W − (1−p)·L<br />
                Pot Odds = Call / (Pot + Call)<br />
                Implied Odds = Call / (Pot + Call + Future)
              </div>
            </div>
          </div>
          {statsOpen && (
            <div className="mt-6 grid md:grid-cols-4 gap-4">
              {[
                { label: "Total 2-card combos", value: "1,326" },
                { label: "Pocket pairs", value: "78" },
                { label: "Suited connectors", value: "54" },
                { label: "Total 5-card hands (52C5)", value: "2,598,960" },
              ].map((s, i) => (
                <div key={i} className="text-center p-3 rounded bg-[#0b0e11]">
                  <div className="text-xs text-gray-500">{s.label}</div>
                  <div className="text-xl font-bold text-[#f0b90b]">{s.value}</div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 text-center">
            <button onClick={() => setStatsOpen(v => !v)} className="text-[#f0b90b] text-sm hover:underline">
              {statsOpen ? "Hide" : "Show"} Quick Stats →
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Tools</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {nav.map(n => (
            <Link key={n.href} href={n.href} className="p-5 bg-[#141722] rounded-xl border border-[#1e222d] hover:border-[#f0b90b40] transition-all hover:-translate-y-1 block">
              <h3 className="font-semibold mb-2">{n.label}</h3>
              <p className="text-gray-400 text-sm">{n.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="text-center py-8 text-gray-600 text-xs border-t border-[#1e222d]">
        Built on probability theory · Binomial distribution · Combinatorics · Game Theory Optimal
      </footer>
    </div>
  );
}
