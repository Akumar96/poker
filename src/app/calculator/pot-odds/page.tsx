"use client";

import { useState } from "react";
import Link from "next/link";
import { potOdds, impliedOdds, expectedValue } from "@/lib/poker-math";

export default function PotOddsPage() {
  const [potSize, setPotSize] = useState(100);
  const [callAmount, setCallAmount] = useState(30);
  const [winChance, setWinChance] = useState(40);
  const [futureBetting, setFutureBetting] = useState(50);

  const odds = potOdds(callAmount, potSize);
  const implied = impliedOdds(callAmount, potSize, futureBetting);
  const ev = expectedValue(winChance / 100, potSize + futureBetting, callAmount);
  const breakEven = odds * 100;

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
        <h1 className="text-3xl font-bold mb-6">💰 Pot Odds & Expected Value</h1>

        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6 mb-6">
          <h2 className="font-semibold mb-4 text-[#f0b90b]">Inputs</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 block mb-1">Current Pot Size ($)</label>
              <input type="number" value={potSize} onChange={e => setPotSize(Number(e.target.value))} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Call Amount ($)</label>
              <input type="number" value={callAmount} onChange={e => setCallAmount(Number(e.target.value))} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Your Win Chance (%)</label>
              <input type="number" value={winChance} onChange={e => setWinChance(Number(e.target.value))} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Expected Future Betting ($)</label>
              <input type="number" value={futureBetting} onChange={e => setFutureBetting(Number(e.target.value))} className="w-full px-3 py-2 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-white" />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-5">
            <div className="text-xs text-gray-500 mb-1">Pot Odds</div>
            <div className="text-3xl font-bold text-[#f0b90b]">{(odds * 100).toFixed(1)}%</div>
            <div className="text-xs text-gray-400 mt-1">You need at least this % equity to call</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-5">
            <div className="text-xs text-gray-500 mb-1">Implied Odds</div>
            <div className="text-3xl font-bold text-[#f0b90b]">{(implied * 100).toFixed(1)}%</div>
            <div className="text-xs text-gray-400 mt-1">Required equity including future money</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-5">
            <div className="text-xs text-gray-500 mb-1">Expected Value</div>
            <div className={`text-3xl font-bold ${ev >= 0 ? "text-green-400" : "text-red-400"}`}>
              {ev >= 0 ? "+" : ""}${ev.toFixed(2)}
            </div>
            <div className="text-xs text-gray-400 mt-1">{ev >= 0 ? "Positive EV — Call" : "Negative EV — Fold"}</div>
          </div>
          <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-5">
            <div className="text-xs text-gray-500 mb-1">Break-Even Equity</div>
            <div className="text-3xl font-bold text-[#f0b90b]">{breakEven.toFixed(1)}%</div>
            <div className="text-xs text-gray-400 mt-1">Your equity ({winChance}%) is {winChance >= breakEven ? "✅" : "❌"} break-even</div>
          </div>
        </div>

        <div className="mt-6 bg-[#141722] border border-[#1e222d] rounded-xl p-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Formula Reference</h2>
          <div className="text-xs font-mono space-y-2 text-gray-300">
            <div>Pot Odds = Call / (Pot + Call) = {callAmount} / ({potSize} + {callAmount}) = {(odds).toFixed(4)}</div>
            <div>Implied Odds = Call / (Pot + Call + Future) = {callAmount} / ({potSize} + {callAmount} + {futureBetting}) = {(implied).toFixed(4)}</div>
            <div>EV = p × Win − (1−p) × Lose = {(winChance/100).toFixed(2)} × ${potSize + futureBetting} − {(1 - winChance/100).toFixed(2)} × ${callAmount} = ${ev.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
