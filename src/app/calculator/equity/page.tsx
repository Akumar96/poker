"use client";

import { useState } from "react";
import Link from "next/link";
import { calculateEquity } from "@/lib/poker-math";

const suits = ["s", "h", "d", "c"];
const ranks = ["2", "3", "4", "5", "6", "7", "8", "9", "T", "J", "Q", "K", "A"];

export default function EquityPage() {
  const [card1, setCard1] = useState("As");
  const [card2, setCard2] = useState("Ks");
  const [flop1, setFlop1] = useState("");
  const [flop2, setFlop2] = useState("");
  const [flop3, setFlop3] = useState("");
  const [turn, setTurn] = useState("");
  const [river, setRiver] = useState("");
  const [equity, setEquity] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const availableCards = (excluded: string[]) => {
    return ranks.flatMap(r => suits.map(s => {
      const c = r + s;
      return excluded.includes(c) ? null : c;
    })).filter(Boolean) as string[];
  };

  const heroUsed = [card1, card2].filter(Boolean);
  const boardUsed = [flop1, flop2, flop3, turn, river].filter(Boolean);

  const calculate = () => {
    setError("");
    setLoading(true);
    setTimeout(() => {
      try {
        const flop = [flop1, flop2, flop3].filter(Boolean);
        const result = calculateEquity([card1, card2], flop, turn || undefined, river || undefined);
        setEquity(result);
      } catch (e: any) {
        setError(e.message);
      }
      setLoading(false);
    }, 50);
  };

  const CardSelect = ({ value, onChange, excluded }: { value: string; onChange: (v: string) => void; excluded: string[] }) => (
    <select value={value} onChange={e => onChange(e.target.value)} className="px-2 py-1 bg-[#1a1e2a] border border-[#2a2e3a] rounded text-sm text-white">
      <option value="">--</option>
      {availableCards(excluded).map(c => (
        <option key={c} value={c}>{c[0]}{c[1] === "s" ? "♠" : c[1] === "h" ? "♥" : c[1] === "d" ? "♦" : "♣"}</option>
      ))}
    </select>
  );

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
        <h1 className="text-3xl font-bold mb-6">🃏 Equity Calculator</h1>
        <div className="bg-[#141722] border border-[#1e222d] rounded-xl p-6">
          <h2 className="font-semibold mb-3 text-[#f0b90b]">Hero Cards</h2>
          <div className="flex gap-2 mb-4">
            <CardSelect value={card1} onChange={setCard1} excluded={[card2]} />
            <CardSelect value={card2} onChange={setCard2} excluded={[card1]} />
          </div>

          <h2 className="font-semibold mb-3 text-[#f0b90b]">Board</h2>
          <div className="flex gap-2 mb-4">
            <CardSelect value={flop1} onChange={setFlop1} excluded={[card1, card2, flop2, flop3, turn, river].filter(Boolean)} />
            <CardSelect value={flop2} onChange={setFlop2} excluded={[card1, card2, flop1, flop3, turn, river].filter(Boolean)} />
            <CardSelect value={flop3} onChange={setFlop3} excluded={[card1, card2, flop1, flop2, turn, river].filter(Boolean)} />
            <CardSelect value={turn} onChange={setTurn} excluded={[card1, card2, flop1, flop2, flop3, river].filter(Boolean)} />
            <CardSelect value={river} onChange={setRiver} excluded={[card1, card2, flop1, flop2, flop3, turn].filter(Boolean)} />
          </div>

          <button onClick={calculate} disabled={loading} className="px-6 py-2 bg-[#f0b90b] text-black font-bold rounded-lg hover:bg-[#d1a40a] transition-colors disabled:opacity-50">
            {loading ? "Calculating (10k sim)... " : "Calculate Equity"}
          </button>

          {error && <div className="mt-4 p-3 bg-red-900/30 border border-red-800 rounded text-red-400 text-sm">{error}</div>}

          {equity !== null && !error && (
            <div className="mt-4 p-4 bg-[#f0b90b10] border border-[#f0b90b40] rounded-xl text-center">
              <div className="text-gray-400 text-sm mb-1">Your Equity vs Random</div>
              <div className="text-4xl font-bold text-[#f0b90b]">{(equity * 100).toFixed(1)}%</div>
              <div className="text-gray-500 text-xs mt-1">Based on 10,000 Monte Carlo simulations</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
