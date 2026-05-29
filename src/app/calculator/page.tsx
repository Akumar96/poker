"use client";

import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0b0e11] text-white">
      <nav className="flex items-center justify-between p-4 border-b border-[#1e222d]">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-[#f0b90b]">PokerTheory</span>
        </Link>
        <div className="flex gap-6">
          <Link href="/calculator" className="text-gray-400 hover:text-[#f0b90b] transition-colors font-semibold">Calculator</Link>
          <Link href="/visualize" className="text-gray-400 hover:text-[#f0b90b] transition-colors">Visualizations</Link>
          <Link href="/strategy" className="text-gray-400 hover:text-[#f0b90b] transition-colors">Strategy</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold mb-2">Poker<span className="text-[#f0b90b]"> Calculator</span></h1>
        <p className="text-gray-400 mb-8">Equity, pot odds, expected value, outs, and statistical modeling</p>

    <div className="grid md:grid-cols-2 gap-6">
      <Link href="/calculator/exploitative-solver" className="p-6 bg-[#141722] border border-[#f0b90b] rounded-xl hover:border-[#f0b90b] transition-colors block">
        <h2 className="text-xl font-bold mb-2">🧠 GTO + Exploitative Solver</h2>
        <p className="text-gray-400 text-sm">Enter your hand and board, define opponent tendencies (loose/tight, aggressive/passive). Get both GTO optimal action and exploitative deviation based on arXiv:2512.04714 framework.</p>
      </Link>

      <Link href="/calculator/equity" className="p-6 bg-[#141722] border border-[#1e222d] rounded-xl hover:border-[#f0b90b40] transition-colors block">
        <h2 className="text-xl font-bold mb-2">🃏 Equity Calculator</h2>
        <p className="text-gray-400 text-sm">Monte Carlo equity estimation against random hands. Input your cards and the board to see your winning chances.</p>
      </Link>

      <Link href="/calculator/pot-odds" className="p-6 bg-[#141722] border border-[#1e222d] rounded-xl hover:border-[#f0b90b40] transition-colors block">
            <h2 className="text-xl font-bold mb-2">💰 Pot Odds & EV</h2>
            <p className="text-gray-400 text-sm">Calculate pot odds, implied odds, fold equity, and expected value for any decision.</p>
          </Link>

          <Link href="/calculator/outs" className="p-6 bg-[#141722] border border-[#1e222d] rounded-xl hover:border-[#f0b90b40] transition-colors block">
            <h2 className="text-xl font-bold mb-2">🎯 Outs & Draw Calculator</h2>
            <p className="text-gray-400 text-sm">Count your outs, apply the rule of 4 and 2, and get exact hitting probabilities for turns and rivers.</p>
          </Link>

          <Link href="/calculator/combinatorics" className="p-6 bg-[#141722] border border-[#1e222d] rounded-xl hover:border-[#f0b90b40] transition-colors block">
            <h2 className="text-xl font-bold mb-2">📊 Combinatorics</h2>
            <p className="text-gray-400 text-sm">Hand combination counts, range combinatorics, binomial coefficients, and probability distributions.</p>
          </Link>

          <Link href="/calculator/binomial" className="p-6 bg-[#141722] border border-[#1e222d] rounded-xl hover:border-[#f0b90b40] transition-colors block">
            <h2 className="text-xl font-bold mb-2">📈 Binomial Distribution</h2>
            <p className="text-gray-400 text-sm">Model win rates, ROI confidence intervals, and sample sizes using the binomial distribution.</p>
          </Link>

          <Link href="/calculator/hypergeometric" className="p-6 bg-[#141722] border border-[#1e222d] rounded-xl hover:border-[#f0b90b40] transition-colors block">
            <h2 className="text-xl font-bold mb-2">🎲 Hypergeometric</h2>
            <p className="text-gray-400 text-sm">Exact probabilities for card draws without replacement — flush draws, straight draws, and more.</p>
          </Link>
        </div>
      </div>

      <footer className="text-center py-8 text-gray-600 text-xs">
        All calculations run client-side for performance.
      </footer>
    </div>
  );
}
