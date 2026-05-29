export function factorial(n: number): number {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

export function combination(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n / 2) k = n - k;
  let result = 1;
  for (let i = 0; i < k; i++) {
    result = (result * (n - i)) / (i + 1);
  }
  return Math.round(result);
}

export function permutation(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  return factorial(n) / factorial(n - k);
}

export function binomialPMF(k: number, n: number, p: number): number {
  return combination(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
}

export function binomialCDF(k: number, n: number, p: number): number {
  let sum = 0;
  for (let i = 0; i <= k; i++) {
    sum += binomialPMF(i, n, p);
  }
  return sum;
}

export function binomialMean(n: number, p: number): number {
  return n * p;
}

export function binomialVariance(n: number, p: number): number {
  return n * p * (1 - p);
}

export function binomialStdDev(n: number, p: number): number {
  return Math.sqrt(binomialVariance(n, p));
}

export function binomialDistribution(n: number, p: number): { k: number; probability: number; cdf: number }[] {
  const data: { k: number; probability: number; cdf: number }[] = [];
  let cumulative = 0;
  for (let k = 0; k <= n; k++) {
    const pmf = binomialPMF(k, n, p);
    cumulative += pmf;
    data.push({ k, probability: pmf, cdf: cumulative });
  }
  return data;
}

export function normalApproximation(k: number, n: number, p: number): number {
  const mean = binomialMean(n, p);
  const std = binomialStdDev(n, p);
  const z = (k + 0.5 - mean) / std;
  return 0.5 * (1 + erf(z / Math.sqrt(2)));
}

function erf(x: number): number {
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
}

export function hypergeometricPMF(k: number, N: number, K: number, n: number): number {
  return (combination(K, k) * combination(N - K, n - k)) / combination(N, n);
}

export function hypergeometricDistribution(N: number, K: number, n: number): { k: number; probability: number }[] {
  const data: { k: number; probability: number }[] = [];
  const minK = Math.max(0, n - (N - K));
  const maxK = Math.min(K, n);
  for (let k = minK; k <= maxK; k++) {
    data.push({ k, probability: hypergeometricPMF(k, N, K, n) });
  }
  return data;
}

export function potOdds(callAmount: number, potSize: number): number {
  return callAmount / (potSize + callAmount);
}

export function impliedOdds(callAmount: number, currentPot: number, futureBetting: number): number {
  return callAmount / (currentPot + callAmount + futureBetting);
}

export function expectedValue(winProbability: number, winAmount: number, loseAmount: number): number {
  return winProbability * winAmount - (1 - winProbability) * loseAmount;
}

export function handCombinations(hand: string): number {
  const cleaned = hand.trim().toUpperCase();
  if (cleaned.includes("S")) return 1;
  if (cleaned.includes("O")) return 6;
  if (cleaned.includes("X")) return 12;
  const pairPatterns = ["AA", "KK", "QQ", "JJ", "TT", "99", "88", "77", "66", "55", "44", "33", "22"];
  if (pairPatterns.includes(cleaned)) return 6;
  return 16;
}

export function calculateEquity(heroCards: string[], flop: string[], turn?: string, river?: string): number {
  const board: string[] = [...flop];
  if (turn) board.push(turn);
  if (river) board.push(river);
  const unknownCards = 52 - heroCards.length - board.length;
  let winningHands = 0;
  const simulations = 10000;
  for (let s = 0; s < simulations; s++) {
    const remaining = getRemainingCards(heroCards, board);
    shuffleArray(remaining);
    const villainCards = remaining.slice(0, 2);
    const fullBoard = [...board, ...remaining.slice(2, 2 + (5 - board.length))];
    if (evaluateHand(heroCards, fullBoard) > evaluateHand(villainCards, fullBoard)) {
      winningHands++;
    } else if (evaluateHand(heroCards, fullBoard) === evaluateHand(villainCards, fullBoard)) {
      winningHands += 0.5;
    }
  }
  return winningHands / simulations;
}

function getRemainingCards(heroCards: string[], board: string[]): string[] {
  const deck = createDeck();
  const used = new Set([...heroCards, ...board]);
  return deck.filter(card => !used.has(card));
}

function createDeck(): string[] {
  const suits = ["s", "h", "d", "c"];
  const ranks = ["2", "3", "4", "5", "6", "7", "8", "9", "T", "J", "Q", "K", "A"];
  const deck: string[] = [];
  for (const rank of ranks) {
    for (const suit of suits) {
      deck.push(rank + suit);
    }
  }
  return deck;
}

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function cardRank(card: string): number {
  const ranks = "23456789TJQKA";
  return ranks.indexOf(card[0]);
}

function evaluateHand(cards: string[], board: string[]): number {
  const allCards = [...cards, ...board];
  const ranks = allCards.map(c => cardRank(c)).sort((a, b) => b - a);
  const suits = allCards.map(c => c[1]);
  const isFlush = suits.filter(s => s === suits[0]).length >= 5;
  const uniqueRanks = [...new Set(ranks)].sort((a, b) => b - a);
  let isStraight = false;
  let straightHigh = 0;
  for (let i = 0; i <= uniqueRanks.length - 5; i++) {
    if (uniqueRanks[i] - uniqueRanks[i + 4] === 4) {
      isStraight = true;
      straightHigh = uniqueRanks[i];
      break;
    }
  }
  if (uniqueRanks.includes(12) && uniqueRanks.includes(3) && uniqueRanks.includes(2) && uniqueRanks.includes(1) && uniqueRanks.includes(0)) {
    isStraight = true;
    straightHigh = 3;
  }
  const counts: Record<number, number> = {};
  ranks.forEach(r => counts[r] = (counts[r] || 0) + 1);
  const countValues = Object.values(counts).sort((a, b) => b - a);
  let handRank = 0;
  if (isStraight && isFlush) handRank = 8;
  else if (countValues[0] === 4) handRank = 7;
  else if (countValues[0] === 3 && countValues[1] >= 2) handRank = 6;
  else if (isFlush) handRank = 5;
  else if (isStraight) handRank = 4;
  else if (countValues[0] === 3) handRank = 3;
  else if (countValues[0] === 2 && countValues[1] === 2) handRank = 2;
  else if (countValues[0] === 2) handRank = 1;
  else handRank = 0;
  return handRank * 1000000 + ranks[0] * 10000 + ranks[1] * 1000 + ranks[2] * 100 + ranks[3] * 10 + ranks[4];
}

export function varianceAnalysis(nHands: number[], profits: number[]): { mean: number; variance: number; stdDev: number; cv: number } {
  const mean = profits.reduce((a, b) => a + b, 0) / profits.length;
  const variance = profits.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / profits.length;
  const stdDev = Math.sqrt(variance);
  const cv = mean !== 0 ? stdDev / Math.abs(mean) : 0;
  return { mean, variance, stdDev, cv };
}

export function confidenceInterval(profits: number[], confidence: number = 0.95): { lower: number; upper: number } {
  const mean = profits.reduce((a, b) => a + b, 0) / profits.length;
  const stdErr = Math.sqrt(profits.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / profits.length) / Math.sqrt(profits.length);
  const z = confidence === 0.95 ? 1.96 : 1.645;
  return {
    lower: mean - z * stdErr,
    upper: mean + z * stdErr,
  };
}

// ============================================================
// EXPLOITATIVE SOLVER FRAMEWORK
// Based on "Playing the Player: A Heuristic Framework for Adaptive Poker AI"
// arXiv:2512.04714
// ============================================================

export type PlayerArchetype = "Rock" | "Fish" | "CallingStation" | "Whale" | "TAG" | "LAG" | "Mixed";

export function classifyOpponent(vpip: number, pfr: number, af: number): PlayerArchetype {
  const aggressionRatio = pfr / Math.max(vpip, 1);

  if (vpip <= 15 && af >= 2) return "Rock";
  if (vpip <= 20 && aggressionRatio >= 0.7 && af >= 1.5) return "TAG";
  if (vpip >= 40 && af <= 0.8) return "CallingStation";
  if (vpip >= 40 && af > 0.8 && aggressionRatio < 0.5) return "Fish";
  if (vpip >= 50 && af >= 1.5) return "Whale";
  if (vpip >= 35 && aggressionRatio >= 0.5 && af >= 1.2) return "LAG";
  return "Mixed";
}

export function calculateRelativeStrength(heroHandStrength: number, equity: number, boardTexture: string): number {
  let strength = equity * 9;
  if (boardTexture === "dry") strength *= 1.2;
  if (boardTexture === "wet") strength *= 0.8;
  return Math.min(10, Math.max(0, Math.round(strength * 10) / 10));
}

export function calculateChiB(equity: number, opponentsCount: number): number {
  if (opponentsCount <= 0) return 0;
  return Math.pow(1 - equity, 1 / opponentsCount);
}

export function requiredStrengthToCall(potOdds: number): number {
  if (potOdds <= 0) return Infinity;
  return (1 - potOdds) / potOdds;
}

export function requiredStrengthToContinue(
  aggressionLevel: number,
  potSize: number,
  effectiveStack: number
): number {
  const spr = effectiveStack / Math.max(potSize, 1);
  if (aggressionLevel <= 0) return 0;
  return aggressionLevel * (1 / Math.max(spr, 0.5));
}

export type SPRDecision = "commit" | "pot-control" | "fold-easily" | "semi-bluff";

export function getSPRStrategy(spr: number, handStrength: number): SPRDecision {
  if (spr <= 2 && handStrength >= 3) return "commit";
  if (spr <= 4 && handStrength >= 5) return "commit";
  if (spr <= 4 && handStrength >= 2) return "semi-bluff";
  if (spr >= 8 && handStrength < 4) return "fold-easily";
  if (spr >= 5 && handStrength >= 6) return "pot-control";
  if (handStrength >= 4) return "pot-control";
  return "fold-easily";
}

export interface GTOAction {
  action: "fold" | "call" | "raise";
  raiseSize: number;
  frequency: number;
}

export interface ExploitResult {
  gto: GTOAction;
  exploit: GTOAction;
  archetype: PlayerArchetype;
  reasoning: string;
  EVgto: number;
  EVexploit: number;
}

export function getOptimalPlay(
  archetype: PlayerArchetype,
  handStrength: number,
  equity: number,
  potSize: number,
  betToCall: number,
  effectiveStack: number,
  villainFoldEquity: number,
  street: "preflop" | "flop" | "turn" | "river"
): ExploitResult {
  const gto = getGTOBaseline(
    handStrength, equity, potSize, betToCall, effectiveStack, street
  );

  const exploit = getExploitativeAdjustment(
    archetype, gto, handStrength, equity, potSize,
    betToCall, effectiveStack, villainFoldEquity, street
  );

  const EVgto = calcEV(
    gto, equity, potSize, betToCall, villainFoldEquity
  );

  const EVexploit = calcEV(
    exploit, equity, potSize, betToCall, villainFoldEquity
  );

  const reasoning = buildReasoningText(archetype, gto, exploit, handStrength, street);

  return { gto, exploit, archetype, reasoning, EVgto, EVexploit };
}

function getGTOBaseline(
  handStrength: number, equity: number, potSize: number,
  betToCall: number, effectiveStack: number, street: string
): GTOAction {
  if (betToCall <= 0) {
    const raiseSize = getGTOBetSize(handStrength, potSize, equity, street);
    return { action: "raise", raiseSize, frequency: 0.5 + handStrength * 0.05 };
  }

  const odds = potOdds(betToCall, potSize);

  if (handStrength >= 7 || equity >= odds) {
    if (handStrength >= 8 && equity > 0.7) {
      const raiseSize = Math.min(
        getGTOBetSize(handStrength, potSize, equity, street),
        effectiveStack
      );
      return { action: "raise", raiseSize, frequency: 0.8 };
    }
    return { action: "call", raiseSize: 0, frequency: 0.9 };
  }

  if (handStrength >= 4 && equity >= odds * 0.8) {
    return { action: "call", raiseSize: 0, frequency: 0.5 };
  }

  return { action: "fold", raiseSize: 0, frequency: 0.3 };
}

function getGTOBetSize(
  handStrength: number, potSize: number, equity: number, street: string
): number {
  let multiplier = 0.33;
  if (handStrength >= 7) multiplier = 0.75;
  if (handStrength >= 9) multiplier = 1.0;
  if (handStrength >= 4 && handStrength < 7) multiplier = 0.5;
  if (street === "flop") multiplier *= 0.7;
  return Math.round(potSize * multiplier);
}

function getExploitativeAdjustment(
  archetype: PlayerArchetype,
  gto: GTOAction,
  handStrength: number,
  equity: number,
  potSize: number,
  betToCall: number,
  effectiveStack: number,
  villainFoldEquity: number,
  street: string
): GTOAction {
  switch (archetype) {
    case "Rock": {
      // Rock folds too much -> bluff more, raise wider pre-flop to steal
      if (gto.action === "fold" && handStrength >= 3 && street === "flop") {
        return { action: "raise", raiseSize: Math.round(potSize * 0.75), frequency: 0.6 };
      }
      if (gto.action === "call" && handStrength >= 5) {
        return { action: "raise", raiseSize: Math.round(potSize * 0.75), frequency: 0.7 };
      }
      if (street === "preflop" && handStrength >= 4) {
        return { action: "raise", raiseSize: Math.round(potSize * 3), frequency: 0.7 };
      }
      return { action: "raise", raiseSize: Math.round(potSize * 0.75), frequency: 0.5 };
    }

    case "CallingStation": {
      // Calls too much -> no bluffs, thin value bets only
      if (gto.action === "raise" && handStrength < 6) {
        return { action: "call", raiseSize: 0, frequency: 0.8 };
      }
      if (handStrength >= 4 && street !== "preflop") {
        return { action: "raise", raiseSize: Math.min(Math.round(potSize * 0.5), effectiveStack), frequency: 0.8 };
      }
      if (gto.action === "fold" && handStrength >= 3) {
        return { action: "call", raiseSize: 0, frequency: 0.6 };
      }
      return gto;
    }

    case "Fish": {
      // Loose, passive, unskilled -> bet for value wide, no bluffs
      if (gto.action === "call" && handStrength >= 4) {
        return { action: "raise", raiseSize: Math.round(potSize * 0.5), frequency: 0.85 };
      }
      if (gto.action === "fold" && handStrength >= 2) {
        return { action: "call", raiseSize: 0, frequency: 0.7 };
      }
      if (handStrength >= 3 && street !== "preflop") {
        return { action: "raise", raiseSize: Math.min(Math.round(potSize * 0.5), effectiveStack), frequency: 0.85 };
      }
      return gto;
    }

    case "TAG": {
      // Tight-aggressive: respect their raises, bluff when they show weakness
      if (street === "turn" && villainFoldEquity >= 0.75 && handStrength >= 2) {
        return { action: "raise", raiseSize: Math.round(potSize * 0.75), frequency: 0.7 };
      }
      if (gto.action === "raise" && handStrength >= 7) {
        return { action: "raise", raiseSize: Math.round(potSize * 0.75), frequency: 0.5 };
      }
      if (gto.action === "call" && handStrength >= 6) {
        return { action: "raise", raiseSize: Math.round(potSize * 0.5), frequency: 0.6 };
      }
      return gto;
    }

    case "LAG": {
      // Loose-aggressive: tighten up, let them bluff into you
      if (gto.action === "call" && handStrength >= 4) {
        return { action: "raise", raiseSize: Math.min(Math.round(potSize * 1.5), effectiveStack), frequency: 0.7 };
      }
      if (gto.action === "fold" && betToCall <= potSize * 0.5 && handStrength >= 3) {
        return { action: "call", raiseSize: 0, frequency: 0.7 };
      }
      if (gto.action === "raise" && handStrength < 7) {
        return { action: "call", raiseSize: 0, frequency: 0.6 };
      }
      return gto;
    }

    case "Whale": {
      // Very loose and unpredictable -> trap with strong hands, bet big for value
      if (handStrength >= 6) {
        return { action: "raise", raiseSize: Math.min(Math.round(potSize * 0.75), effectiveStack), frequency: 0.5 };
      }
      if (handStrength >= 7 && gto.action === "call") {
        return { action: "raise", raiseSize: Math.min(Math.round(potSize * 1.0), effectiveStack), frequency: 0.4 };
      }
      if (handStrength >= 4 && gto.action === "raise") {
        return { action: "call", raiseSize: 0, frequency: 0.6 };
      }
      return gto;
    }

    default:
      return gto;
  }
}

function calcEV(
  action: GTOAction, equity: number, potSize: number,
  betToCall: number, villainFoldEquity: number
): number {
  if (action.action === "fold") {
    return 0;
  }
  if (action.action === "call") {
    const winAmount = potSize + betToCall;
    return expectedValue(equity, winAmount, betToCall);
  }
  const raiseEV = villainFoldEquity * potSize + (1 - villainFoldEquity) *
    (equity * (potSize + betToCall + action.raiseSize) - (1 - equity) * action.raiseSize);
  return raiseEV;
}

function buildReasoningText(
  archetype: PlayerArchetype, gto: GTOAction,
  exploit: GTOAction, handStrength: number, street: string
): string {
  if (gto.action === exploit.action && Math.abs(gto.raiseSize - exploit.raiseSize) < 1) {
    return `GTO baseline holds against this archetype. rS=${handStrength.toFixed(1)} on ${street}.`;
  }

  const reasons: Record<string, string> = {
    "Rock": "Opponent folds too frequently. Increasing bluff frequency and stealing blinds. Deviation: wider aggression to exploit high fold equity.",
    "CallingStation": "Opponent calls too much. Eliminating bluffs, adding thin value bets. They won't fold so only bet for value.",
    "Fish": "Unskilled, loose-passive player. Bet wide for value, no bluffs needed. They will call with weak hands.",
    "TAG": "Solid tight player. Respect their raises but exploit their tendency to fold to double-barrel bluffs on the turn.",
    "LAG": "Loose-aggressive. Tighten up, trap with strong hands, 3-bet for value. Let them bluff into you.",
    "Whale": "Unpredictable loose player. Slowplay strong hands, bet big when value betting. Avoid complex bluffs.",
    "Mixed": "Insufficient data for targeted exploitation. Playing near GTO baseline."
  };

  return `${reasons[archetype] || "Playing GTO baseline."} Action changed: ${gto.action} → ${exploit.action}.`;
}

export interface RangeAdjustment {
  hand: string;
  gtoAction: "fold" | "call" | "raise";
  exploitAction: "fold" | "call" | "raise";
  change: "wider" | "tighter" | "same";
}

export function adjustRangeForExploit(
  hand: string,
  archetype: PlayerArchetype,
  position: string,
  opponentsLeft: number
): RangeAdjustment {
  const baseStrength = getHandBaseStrength(hand);
  const gtoAction = getGTOActionForHand(baseStrength, position, opponentsLeft);

  let exploitAction: "fold" | "call" | "raise" = gtoAction;

  if (archetype === "Rock") {
    if (baseStrength >= 3 && gtoAction === "fold") exploitAction = "raise";
    if (baseStrength >= 4 && gtoAction === "call") exploitAction = "raise";
  } else if (archetype === "Fish" || archetype === "CallingStation") {
    if (baseStrength >= 3 && gtoAction === "raise") exploitAction = "call";
    if (baseStrength >= 2 && gtoAction === "fold") exploitAction = "call";
  } else if (archetype === "LAG") {
    if (baseStrength >= 7 && gtoAction === "raise") exploitAction = "raise";
    if (baseStrength < 5 && gtoAction === "call") exploitAction = "fold";
  } else if (archetype === "Whale") {
    if (baseStrength >= 6 && gtoAction === "raise") exploitAction = "call";
    if (baseStrength >= 4 && gtoAction === "fold") exploitAction = "call";
  }

  const change = exploitAction === gtoAction ? "same" :
    (exploitAction === "raise" ? "wider" : "tighter");

  return { hand, gtoAction, exploitAction, change };
}

function getHandBaseStrength(hand: string): number {
  const h = hand.toUpperCase().replace(/[scdox]/g, "");
  const ranks: Record<string, number> = { "A": 14, "K": 13, "Q": 12, "J": 11, "T": 10 };
  const r1 = ranks[h[0]] || parseInt(h[0]);
  const r2 = ranks[h[1]] || parseInt(h[1]);

  if (r1 === r2) return 6 + r1 * 0.2;
  if (r1 === 14 && r2 >= 10) return 7 + r2 * 0.15;
  if (r1 === 14) return 4 + r2 * 0.1;
  if (Math.abs(r1 - r2) <= 2) return 3 + Math.min(r1, r2) * 0.15;
  return 2 + Math.min(r1, r2) * 0.1;
}

function getGTOActionForHand(
  strength: number, position: string, opponentsLeft: number
): "fold" | "call" | "raise" {
  const posMultipliers: Record<string, number> = {
    "UTG": 0.7, "MP": 0.85, "CO": 1.0, "BTN": 1.2, "SB": 1.1, "BB": 0.9
  };
  const adjusted = strength * (posMultipliers[position] || 1);
  const oppPenalty = opponentsLeft * 0.5;

  if (adjusted - oppPenalty >= 6) return "raise";
  if (adjusted - oppPenalty >= 3.5) return position === "BB" ? "call" : "raise";
  if (adjusted - oppPenalty >= 2.5 && position === "BB") return "call";
  return "fold";
}
