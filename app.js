/**
 * GRAND CASINO IMPERIAL - ULTIMATE MULTI-GAME SUITE (7 JEUX)
 * Blackjack, Roulette, Slots, Video Poker, Baccarat, Craps, Roue de la fortune.
 */

// ==========================================================================
// MOTEUR AUDIO PROCÉDURAL (WEB AUDIO API)
// ==========================================================================
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }
  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
  playCardSlide() {
    if (this.muted) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.15);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }
  playChipSound() {
    if (this.muted) return;
    this.init();
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(1800, this.ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(1000, this.ctx.currentTime + 0.08);
    gain1.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);
    osc1.start();
    osc1.stop(this.ctx.currentTime + 0.08);

    setTimeout(() => {
      if (this.muted) return;
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(2200, this.ctx.currentTime);
      gain2.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.start();
      osc2.stop(this.ctx.currentTime + 0.1);
    }, 20);
  }
  playTick() {
    if (this.muted) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.03);
    gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.03);
  }
  playDiceClatter() {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime;
    // Bruit de dés qui s'entrechoquent (court bruit blanc avec filtre)
    const bufferSize = this.ctx.sampleRate * 0.15;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + 0.15);
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  }
  playWin() {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);
      gain.gain.setValueAtTime(0.15, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.4);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.45);
    });
  }
  playLose() {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(110, now + 0.4);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(now + 0.45);
  }
  playPush() {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(392.00, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(440.00, now);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);
    osc1.start();
    osc2.start();
    osc1.stop(now + 0.4);
    osc2.stop(now + 0.4);
  }
}
const audio = new AudioEngine();

// ==========================================================================
// CANVA FX PARTICULES
// ==========================================================================
class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.animationFrame = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  spawnParticles(count = 100) {
    const colors = ['#ffd700', '#ff0055', '#00ffcc', '#ffffff', '#ff9f00'];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: this.canvas.height + 20,
        vx: (Math.random() - 0.5) * 8,
        vy: -Math.random() * 15 - 10,
        radius: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.015 + 0.008
      });
    }
    if (!this.animationFrame) this.tick();
  }
  tick() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.alpha -= p.decay;
      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 10; this.ctx.shadowColor = p.color;
      this.ctx.fill();
      this.ctx.restore();
      if (p.alpha <= 0 || p.y > this.canvas.height + 50) this.particles.splice(i, 1);
    }
    if (this.particles.length > 0) this.animationFrame = requestAnimationFrame(() => this.tick());
    else { this.animationFrame = null; this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height); }
  }
}
let fx;
window.addEventListener('DOMContentLoaded', () => { fx = new ParticleSystem('particles-canvas'); });

// ==========================================================================
// ETAT GLOBAL DU CASINO
// ==========================================================================
const GlobalState = {
  balance: 1000,
  activeChipValue: 5,
  currentView: 'lobby-view',
  stats: { handsPlayed: 0, wins: 0, biggestWin: 0, netProfit: 0 },
  load() {
    const statsSaved = localStorage.getItem('casino_stats');
    if (statsSaved) {
      try { this.stats = { ...this.stats, ...JSON.parse(statsSaved) }; } catch(e) {}
    }
    const balanceSaved = localStorage.getItem('casino_balance');
    if (balanceSaved) this.balance = parseFloat(balanceSaved);
  },
  save() {
    localStorage.setItem('casino_stats', JSON.stringify(this.stats));
    localStorage.setItem('casino_balance', this.balance.toString());
  },
  reset() {
    this.stats = { handsPlayed: 0, wins: 0, biggestWin: 0, netProfit: 0 };
    this.balance = 1000;
    this.save();
  }
};
GlobalState.load();

// ==========================================================================
// 1. MOTEUR BLACKJACK
// ==========================================================================
class Shoe {
  constructor(deckCount = 6) {
    this.deckCount = deckCount; this.cards = []; this.reset();
  }
  reset() {
    const suits = [
      { name: 'spades', symbol: '♠', isRed: false },
      { name: 'hearts', symbol: '♥', isRed: true },
      { name: 'diamonds', symbol: '♦', isRed: true },
      { name: 'clubs', symbol: '♣', isRed: false }
    ];
    const ranks = [
      { value: '2', score: 2 }, { value: '3', score: 3 }, { value: '4', score: 4 },
      { value: '5', score: 5 }, { value: '6', score: 6 }, { value: '7', score: 7 },
      { value: '8', score: 8 }, { value: '9', score: 9 }, { value: '10', score: 10 },
      { value: 'J', score: 10 }, { value: 'Q', score: 10 }, { value: 'K', score: 10 },
      { value: 'A', score: 11 }
    ];
    this.cards = [];
    for (let d = 0; d < this.deckCount; d++) {
      for (const suit of suits) {
        for (const rank of ranks) {
          this.cards.push({ ...rank, suit });
        }
      }
    }
    this.shuffle();
  }
  shuffle() {
    for (let pass = 0; pass < 3; pass++) {
      for (let i = this.cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
      }
    }
  }
  draw() {
    if (this.cards.length < 15) this.reset();
    return this.cards.pop();
  }
  get remaining() { return this.cards.length; }
}

class BlackjackEngine {
  constructor() {
    this.shoe = new Shoe();
    this.currentBet = 0; this.previousBet = 0;
    this.dealerHand = { cards: [], score: 0 };
    this.playerHands = [{ cards: [], score: 0, bet: 0, status: 'playing', doubled: false }];
    this.currentHandIndex = 0;
    this.gameState = 'betting';
    this.insuranceBet = 0;
  }
  addBet(value) {
    if (this.gameState !== 'betting') return false;
    if (GlobalState.balance >= value) {
      GlobalState.balance -= value;
      this.currentBet += value;
      this.playerHands[0].bet = this.currentBet;
      GlobalState.save();
      return true;
    }
    return false;
  }
  clearBet() {
    if (this.gameState !== 'betting') return;
    GlobalState.balance += this.currentBet;
    this.currentBet = 0;
    this.playerHands[0].bet = 0;
    GlobalState.save();
  }
  repeatBet() {
    if (this.gameState !== 'betting') return;
    if (this.previousBet > 0 && GlobalState.balance >= this.previousBet) {
      this.clearBet();
      GlobalState.balance -= this.previousBet;
      this.currentBet = this.previousBet;
      this.playerHands[0].bet = this.currentBet;
      GlobalState.save();
    }
  }
  startRound() {
    if (this.currentBet <= 0 || this.gameState !== 'betting') return;
    this.gameState = 'playing'; this.previousBet = this.currentBet; this.insuranceBet = 0;
    this.dealerHand = { cards: [], score: 0 };
    this.playerHands = [{ cards: [], score: 0, bet: this.currentBet, status: 'playing', doubled: false }];
    this.currentHandIndex = 0;

    this.playerHands[0].cards.push(this.shoe.draw());
    this.dealerHand.cards.push(this.shoe.draw());
    this.playerHands[0].cards.push(this.shoe.draw());
    
    const hidden = this.shoe.draw(); hidden.isHidden = true;
    this.dealerHand.cards.push(hidden);

    this.recalculateScores();
    if (this.playerHands[0].score === 21) this.stand();
  }
  recalculateScores() {
    const calc = (cards) => {
      let s = 0, aces = 0;
      for (const c of cards) {
        if (c.isHidden) continue;
        s += c.score; if (c.value === 'A') aces++;
      }
      while (s > 21 && aces > 0) { s -= 10; aces--; }
      return s;
    };
    this.playerHands.forEach(h => h.score = calc(h.cards));
    this.dealerHand.score = calc(this.dealerHand.cards);
  }
  hit() {
    if (this.gameState !== 'playing') return;
    const hand = this.playerHands[this.currentHandIndex];
    hand.cards.push(this.shoe.draw()); this.recalculateScores();
    if (hand.score >= 21) this.nextHand();
  }
  stand() { if (this.gameState === 'playing') this.nextHand(); }
  nextHand() {
    if (this.currentHandIndex < this.playerHands.length - 1) this.currentHandIndex++;
    else this.playDealerTurn();
  }
  doubleDown() {
    if (this.gameState !== 'playing') return;
    const hand = this.playerHands[this.currentHandIndex];
    if (GlobalState.balance >= hand.bet) {
      GlobalState.balance -= hand.bet;
      hand.bet *= 2; hand.doubled = true;
      hand.cards.push(this.shoe.draw()); this.recalculateScores();
      this.nextHand();
    }
  }
  canSplit() {
    if (this.gameState !== 'playing' || this.playerHands.length > 1) return false;
    const first = this.playerHands[0];
    return (first.cards.length === 2 && first.cards[0].score === first.cards[1].score && GlobalState.balance >= first.bet);
  }
  split() {
    if (!this.canSplit()) return;
    const first = this.playerHands[0]; GlobalState.balance -= first.bet;
    const second = { cards: [first.cards.pop()], score: 0, bet: first.bet, status: 'playing', doubled: false };
    first.cards.push(this.shoe.draw()); second.cards.push(this.shoe.draw());
    this.playerHands.push(second); this.recalculateScores();
  }
  canInsurance() {
    if (this.gameState !== 'playing' || this.playerHands.length > 1) return false;
    return (this.dealerHand.cards[0].value === 'A' && GlobalState.balance >= this.currentBet / 2 && this.insuranceBet === 0);
  }
  buyInsurance() {
    if (!this.canInsurance()) return;
    const amt = this.currentBet / 2; GlobalState.balance -= amt; this.insuranceBet = amt;
    GlobalState.save();
  }
  canSurrender() {
    return (this.gameState === 'playing' && this.playerHands.length === 1 && this.playerHands[0].cards.length === 2);
  }
  surrender() {
    if (!this.canSurrender()) return;
    const hand = this.playerHands[0]; hand.status = 'surrendered';
    GlobalState.balance += hand.bet / 2; this.currentBet = 0; this.gameState = 'completed';
    GlobalState.stats.handsPlayed++; GlobalState.stats.netProfit -= hand.bet / 2; GlobalState.save();
    this.settleRoundUI();
  }
  playDealerTurn() {
    this.gameState = 'dealer_turn'; this.dealerHand.cards.forEach(c => c.isHidden = false); this.recalculateScores();
    const active = this.playerHands.some(h => h.score <= 21 && h.status !== 'surrendered');
    const interval = setInterval(() => {
      if (!active) { clearInterval(interval); this.settleRound(); return; }
      if (this.dealerHand.score < 17) {
        this.dealerHand.cards.push(this.shoe.draw()); this.recalculateScores();
        audio.playCardSlide(); renderBlackjackDOM();
      } else { clearInterval(interval); this.settleRound(); }
    }, 600);
  }
  settleRound() {
    this.gameState = 'completed'; const dScore = this.dealerHand.score;
    const dBJ = (this.dealerHand.cards.length === 2 && dScore === 21);
    if (this.insuranceBet > 0 && dBJ) GlobalState.balance += this.insuranceBet * 3;

    this.playerHands.forEach(hand => {
      if (hand.status === 'surrendered') return;
      const pScore = hand.score;
      const pBJ = (hand.cards.length === 2 && pScore === 21 && this.playerHands.length === 1);

      if (pScore > 21) hand.status = 'lost';
      else if (dScore > 21 || pScore > dScore) hand.status = pBJ ? 'blackjack' : 'won';
      else if (pScore < dScore) hand.status = 'lost';
      else {
        if (pBJ && !dBJ) hand.status = 'blackjack';
        else if (!pBJ && dBJ) hand.status = 'lost';
        else hand.status = 'push';
      }

      let payout = 0;
      if (hand.status === 'won') { payout = hand.bet * 2; GlobalState.stats.wins++; }
      else if (hand.status === 'blackjack') { payout = hand.bet * 2.5; GlobalState.stats.wins++; }
      else if (hand.status === 'push') { payout = hand.bet; }

      if (payout > 0) {
        GlobalState.balance += payout;
        const profit = payout - hand.bet;
        if (profit > GlobalState.stats.biggestWin) GlobalState.stats.biggestWin = profit;
      }
      GlobalState.stats.netProfit += (payout - hand.bet);
    });
    GlobalState.stats.handsPlayed++; GlobalState.save();
    this.settleRoundUI();
  }
  settleRoundUI() {
    renderBlackjackDOM(); updateGlobalHUD();
    let txt = 'ÉGALITÉ', c = 'push';
    if (this.playerHands.length === 1) {
      const s = this.playerHands[0].status;
      if (s === 'blackjack') { txt = 'BLACKJACK !'; c = 'win'; }
      else if (s === 'won') { txt = 'VOUS GAGNEZ !'; c = 'win'; }
      else if (s === 'lost') { txt = 'CROUPIER GAGNE'; c = 'lose'; }
      else if (s === 'surrendered') { txt = 'ABANDON'; c = 'lose'; }
    } else {
      const wins = this.playerHands.filter(h => h.status === 'won' || h.status === 'blackjack').length;
      const losses = this.playerHands.filter(h => h.status === 'lost').length;
      if (wins > losses) { txt = 'VICTOIRE SPLIT !'; c = 'win'; }
      else if (losses > wins) { txt = 'DÉFAITE SPLIT'; c = 'lose'; }
    }

    if (c === 'win') { audio.playWin(); fx.spawnParticles(80); }
    else if (c === 'lose') audio.playLose();
    else audio.playPush();

    showToast(txt, c);

    setTimeout(() => {
      this.gameState = 'betting'; this.currentBet = 0;
      this.playerHands = [{ cards: [], score: 0, bet: 0, status: 'playing', doubled: false }];
      renderBlackjackDOM(); updateGlobalHUD();
    }, 2500);
  }
}
const blackjack = new BlackjackEngine();

// ==========================================================================
// 2. MOTEUR ROULETTE
// ==========================================================================
class RouletteEngine {
  constructor() {
    this.bets = {}; this.isSpinning = false; this.winningNumber = null;
    this.wheelNumbers = [
      0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5,
      24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
    ];
    this.redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  }
  placeBet(spot, amount) {
    if (this.isSpinning) return;
    if (GlobalState.balance >= amount) {
      GlobalState.balance -= amount;
      this.bets[spot] = (this.bets[spot] || 0) + amount;
      audio.playChipSound(); GlobalState.save(); updateGlobalHUD(); renderRouletteDOM();
    }
  }
  clearBets() {
    if (this.isSpinning) return;
    let tot = 0; for (const s in this.bets) tot += this.bets[s];
    GlobalState.balance += tot; this.bets = {};
    audio.playChipSound(); GlobalState.save(); updateGlobalHUD(); renderRouletteDOM();
  }
  get totalBet() {
    let tot = 0; for (const s in this.bets) tot += this.bets[s];
    return tot;
  }
  spin() {
    if (this.isSpinning || this.totalBet === 0) return;
    this.isSpinning = true;
    const landed = this.wheelNumbers[Math.floor(Math.random() * this.wheelNumbers.length)];
    this.winningNumber = landed;
    const winningIdx = this.wheelNumbers.indexOf(landed);
    const spins = 4, base = 360 / this.wheelNumbers.length, deg = 360 * spins - (winningIdx * base);

    const spinner = document.getElementById('roulette-spinner');
    spinner.style.transition = 'transform 6s cubic-bezier(0.1, 0.8, 0.15, 1)';
    spinner.style.transform = `rotate(${deg}deg)`;

    let ticks = 0;
    const ticker = setInterval(() => {
      if (ticks++ < 40) audio.playTick(); else clearInterval(ticker);
    }, 120);

    setTimeout(() => { clearInterval(ticker); this.settleSpin(landed); }, 6000);
  }
  settleSpin(number) {
    this.isSpinning = false;
    const isRed = this.redNumbers.includes(number);
    const isEven = (number !== 0 && number % 2 === 0);
    const isHigh = (number >= 19 && number <= 36);
    let dozen = '';
    if (number >= 1 && number <= 12) dozen = '1st12';
    else if (number >= 13 && number <= 24) dozen = '2nd12';
    else if (number >= 25 && number <= 36) dozen = '3rd12';

    let won = 0;
    for (const spot in this.bets) {
      const amt = this.bets[spot];
      if (parseInt(spot) === number) won += amt * 36;
      else if (spot === 'red' && isRed && number !== 0) won += amt * 2;
      else if (spot === 'black' && !isRed && number !== 0) won += amt * 2;
      else if (spot === 'even' && isEven) won += amt * 2;
      else if (spot === 'odd' && !isEven && number !== 0) won += amt * 2;
      else if (spot === '1to18' && number >= 1 && number <= 18) won += amt * 2;
      else if (spot === '19to36' && isHigh) won += amt * 2;
      else if (spot === dozen) won += amt * 3;
    }

    const profit = won - this.totalBet;
    GlobalState.balance += won; GlobalState.stats.handsPlayed++;
    if (won > 0) {
      GlobalState.stats.wins++;
      if (profit > GlobalState.stats.biggestWin) GlobalState.stats.biggestWin = profit;
    }
    GlobalState.stats.netProfit += profit; GlobalState.save();

    const winDisp = document.getElementById('winning-number');
    winDisp.innerText = number;
    winDisp.style.color = (number === 0) ? '#1a5e3a' : (isRed ? '#ff3b30' : '#ffffff');

    if (won > 0) { audio.playWin(); fx.spawnParticles(70); showToast(`VOUS GAGNEZ ${won} € !`, 'win'); }
    else { audio.playLose(); showToast(`PERDU (N° ${number})`, 'lose'); }

    this.bets = {};
    setTimeout(() => {
      const spinner = document.getElementById('roulette-spinner');
      spinner.style.transition = 'none'; spinner.style.transform = 'rotate(0deg)';
      winDisp.innerText = '-'; winDisp.style.color = 'var(--gold-primary)';
      renderRouletteDOM(); updateGlobalHUD();
    }, 2800);
  }
}
const roulette = new RouletteEngine();

// ==========================================================================
// 3. MOTEUR MACHINES A SOUS
// ==========================================================================
class SlotsEngine {
  constructor() {
    this.symbols = ['🍒', '🍋', '🍀', '🔔', '💎', '7️⃣'];
    this.activeBet = 5; this.isSpinning = false;
  }
  spin() {
    if (this.isSpinning || GlobalState.balance < this.activeBet) return;
    this.isSpinning = true; GlobalState.balance -= this.activeBet; GlobalState.save(); updateGlobalHUD();

    const r0 = this.symbols[Math.floor(Math.random() * this.symbols.length)];
    const r1 = this.symbols[Math.floor(Math.random() * this.symbols.length)];
    const r2 = this.symbols[Math.floor(Math.random() * this.symbols.length)];

    this.animateReel(0, r0);
    setTimeout(() => this.animateReel(1, r1), 300);
    setTimeout(() => {
      this.animateReel(2, r2);
      setTimeout(() => this.settleSlots(r0, r1, r2), 1200);
    }, 600);
  }
  animateReel(idx, sym) {
    const container = document.getElementById(`reel-${idx}`).querySelector('.reel-container');
    container.innerHTML = '';
    const temp = 15;
    for (let i = 0; i < temp; i++) {
      const item = document.createElement('div'); item.className = 'slots-icon';
      item.innerText = (i === temp - 2) ? sym : this.symbols[Math.floor(Math.random() * this.symbols.length)];
      container.appendChild(item);
    }
    container.style.transition = 'none'; container.style.transform = 'translateY(0)';
    container.offsetHeight; // force reflow
    container.style.transition = 'transform 1.5s cubic-bezier(0.1, 0.9, 0.2, 1.01)';
    container.style.transform = `translateY(-${(temp - 2) * 90}px)`;

    let ticks = 0;
    const interval = setInterval(() => {
      if (ticks++ < 6) audio.playTick(); else clearInterval(interval);
    }, 150);
  }
  settleSlots(s0, s1, s2) {
    this.isSpinning = false;
    let mult = 0;
    if (s0 === s1 && s1 === s2) {
      if (s0 === '🍒') mult = 3;
      else if (s0 === '🍋') mult = 5;
      else if (s0 === '🍀') mult = 10;
      else if (s0 === '🔔') mult = 25;
      else if (s0 === '💎') mult = 50;
      else if (s0 === '7️⃣') mult = 100;
    }
    const won = this.activeBet * mult;
    const profit = won - this.activeBet;
    GlobalState.balance += won; GlobalState.stats.handsPlayed++;
    if (won > 0) {
      GlobalState.stats.wins++;
      if (profit > GlobalState.stats.biggestWin) GlobalState.stats.biggestWin = profit;
      audio.playWin(); fx.spawnParticles(100); showToast(`JACKPOT ! ${won} €`, 'win');
    } else {
      audio.playLose(); showToast('PERDU !', 'lose');
    }
    GlobalState.stats.netProfit += profit; GlobalState.save(); updateGlobalHUD();
  }
}
const slots = new SlotsEngine();

// ==========================================================================
// 4. MOTEUR VIDEO POKER
// ==========================================================================
class VideoPokerEngine {
  constructor() {
    this.deck = new Shoe(1);
    this.hand = [];
    this.holds = [false, false, false, false, false];
    this.gameState = 'betting';
    this.activeBet = 5;
  }
  startRound() {
    if (this.gameState !== 'betting' || GlobalState.balance < this.activeBet) return;
    this.gameState = 'dealt';
    GlobalState.balance -= this.activeBet;
    GlobalState.save();
    updateGlobalHUD();

    this.deck.reset();
    this.hand = [];
    this.holds = [false, false, false, false, false];

    for (let i = 0; i < 5; i++) {
      this.hand.push(this.deck.draw());
    }

    audio.playCardSlide();
    renderPokerDOM();
    this.evaluateHand();
  }
  toggleHold(index) {
    if (this.gameState !== 'dealt') return;
    this.holds[index] = !this.holds[index];
    audio.playChipSound();
    renderPokerDOM();
  }
  draw() {
    if (this.gameState !== 'dealt') return;
    this.gameState = 'completed';

    for (let i = 0; i < 5; i++) {
      if (!this.holds[i]) this.hand[i] = this.deck.draw();
    }

    audio.playCardSlide();
    const finalRank = this.evaluateHand();
    this.settleRound(finalRank);
  }
  evaluateHand() {
    const ranks = this.hand.map(c => c.value);
    const suits = this.hand.map(c => c.suit.name);
    const rankValues = {
      '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
      'J': 11, 'Q': 12, 'K': 13, 'A': 14
    };
    const sortedVals = this.hand.map(c => rankValues[c.value]).sort((a,b) => a-b);
    const isFlush = suits.every(s => s === suits[0]);

    let isStraight = false;
    if (new Set(sortedVals).size === 5) {
      if (sortedVals[4] - sortedVals[0] === 4) isStraight = true;
      else if (sortedVals[0] === 2 && sortedVals[1] === 3 && sortedVals[2] === 4 && sortedVals[3] === 5 && sortedVals[4] === 14) {
        isStraight = true;
      }
    }

    const freq = {};
    sortedVals.forEach(v => freq[v] = (freq[v] || 0) + 1);
    const counts = Object.values(freq).sort((a,b) => b-a);

    let evalText = 'PAS DE MAIN';
    let multiplier = 0;
    let paytableIndex = -1;

    if (isFlush && isStraight && sortedVals[0] === 10) {
      evalText = 'QUINTE FLUSH ROYALE !'; multiplier = 250; paytableIndex = 9;
    } else if (isFlush && isStraight) {
      evalText = 'QUINTE FLUSH'; multiplier = 50; paytableIndex = 8;
    } else if (counts[0] === 4) {
      evalText = 'CARRÉ'; multiplier = 25; paytableIndex = 7;
    } else if (counts[0] === 3 && counts[1] === 2) {
      evalText = 'FULL HOUSE'; multiplier = 9; paytableIndex = 6;
    } else if (isFlush) {
      evalText = 'COULEUR (FLUSH)'; multiplier = 6; paytableIndex = 5;
    } else if (isStraight) {
      evalText = 'QUINTE (STRAIGHT)'; multiplier = 4; paytableIndex = 4;
    } else if (counts[0] === 3) {
      evalText = 'BRELAN'; multiplier = 3; paytableIndex = 3;
    } else if (counts[0] === 2 && counts[1] === 2) {
      evalText = 'DOUBLE PAIRE'; multiplier = 2; paytableIndex = 2;
    } else if (counts[0] === 2) {
      const pairVal = parseInt(Object.keys(freq).find(k => freq[k] === 2));
      if (pairVal >= 11) {
        evalText = 'PAIRE DE VALETS OU MIEUX'; multiplier = 1; paytableIndex = 1;
      }
    }

    document.querySelectorAll('.poker-pay-row').forEach(row => row.classList.remove('highlighted'));
    if (paytableIndex !== -1) {
      const matchRow = document.querySelector(`.poker-pay-row[data-rank="${paytableIndex}"]`);
      if (matchRow) matchRow.classList.add('highlighted');
    }

    document.getElementById('poker-hand-evaluation').innerText = evalText;
    return { multiplier, text: evalText };
  }
  settleRound(rank) {
    const payout = this.activeBet * rank.multiplier;
    const profit = payout - this.activeBet;
    GlobalState.balance += payout; GlobalState.stats.handsPlayed++;
    if (payout > 0) {
      GlobalState.stats.wins++;
      if (profit > GlobalState.stats.biggestWin) GlobalState.stats.biggestWin = profit;
      audio.playWin(); fx.spawnParticles(80); showToast(rank.text, 'win');
    } else {
      audio.playLose(); showToast('PERDU !', 'lose');
    }
    GlobalState.stats.netProfit += profit; GlobalState.save();

    setTimeout(() => {
      this.gameState = 'betting';
      document.querySelectorAll('.poker-pay-row').forEach(row => row.classList.remove('highlighted'));
      document.getElementById('poker-hand-evaluation').innerText = '-';
      renderPokerDOM(); updateGlobalHUD();
    }, 2800);
  }
}
const poker = new VideoPokerEngine();

// ==========================================================================
// 5. MOTEUR BACCARAT
// ==========================================================================
class BaccaratEngine {
  constructor() {
    this.deck = new Shoe(8);
    this.playerHand = []; this.bankerHand = [];
    this.bets = { player: 0, banker: 0, tie: 0 };
    this.gameState = 'betting';
  }
  placeBet(spot, amount) {
    if (this.gameState !== 'betting') return;
    if (GlobalState.balance >= amount) {
      GlobalState.balance -= amount;
      this.bets[spot] += amount;
      audio.playChipSound(); GlobalState.save(); updateGlobalHUD(); renderBaccaratDOM();
    }
  }
  clearBets() {
    if (this.gameState !== 'betting') return;
    const total = this.bets.player + this.bets.banker + this.bets.tie;
    GlobalState.balance += total; this.bets = { player: 0, banker: 0, tie: 0 };
    audio.playChipSound(); GlobalState.save(); updateGlobalHUD(); renderBaccaratDOM();
  }
  get totalBet() { return this.bets.player + this.bets.banker + this.bets.tie; }
  calculateScore(hand) {
    let sum = 0;
    hand.forEach(c => { if (c.score !== 10) sum += c.score; });
    return sum % 10;
  }
  deal() {
    if (this.gameState !== 'betting' || this.totalBet === 0) return;
    this.gameState = 'playing';
    this.playerHand = [this.deck.draw()];
    this.bankerHand = [this.deck.draw()];
    this.playerHand.push(this.deck.draw());
    this.bankerHand.push(this.deck.draw());

    audio.playCardSlide(); renderBaccaratDOM();
    setTimeout(() => this.checkBaccaratRules(), 1000);
  }
  checkBaccaratRules() {
    let pScore = this.calculateScore(this.playerHand);
    let bScore = this.calculateScore(this.bankerHand);

    if (pScore >= 8 || bScore >= 8) {
      this.settleBaccarat(pScore, bScore); return;
    }

    let pDrew = false, thirdVal = -1;
    if (pScore <= 5) {
      const c = this.deck.draw(); this.playerHand.push(c);
      pDrew = true; thirdVal = c.score === 11 ? 1 : (c.score === 10 ? 0 : c.score);
      audio.playCardSlide(); renderBaccaratDOM();
    }

    setTimeout(() => {
      let bDrew = false;
      const b3Val = this.calculateScore(this.bankerHand);
      if (!pDrew) {
        if (b3Val <= 5) bDrew = true;
      } else {
        if (b3Val <= 2) bDrew = true;
        else if (b3Val === 3 && thirdVal !== 8) bDrew = true;
        else if (b3Val === 4 && [2,3,4,5,6,7].includes(thirdVal)) bDrew = true;
        else if (b3Val === 5 && [4,5,6,7].includes(thirdVal)) bDrew = true;
        else if (b3Val === 6 && [6,7].includes(thirdVal)) bDrew = true;
      }
      if (bDrew) {
        this.bankerHand.push(this.deck.draw());
        audio.playCardSlide(); renderBaccaratDOM();
      }

      setTimeout(() => {
        pScore = this.calculateScore(this.playerHand);
        bScore = this.calculateScore(this.bankerHand);
        this.settleBaccarat(pScore, bScore);
      }, 1000);
    }, 1000);
  }
  settleBaccarat(pScore, bScore) {
    this.gameState = 'completed';
    let winner = 'tie';
    if (pScore > bScore) winner = 'player';
    else if (bScore > pScore) winner = 'banker';

    let won = 0;
    if (winner === 'player') won += this.bets.player * 2;
    else if (winner === 'banker') won += this.bets.banker * 1.95;
    else won += this.bets.tie * 9;

    const profit = won - this.totalBet;
    GlobalState.balance += won; GlobalState.stats.handsPlayed++;
    if (won > 0) {
      GlobalState.stats.wins++;
      if (profit > GlobalState.stats.biggestWin) GlobalState.stats.biggestWin = profit;
      audio.playWin(); fx.spawnParticles(80); showToast(`${winner.toUpperCase()} GAGNE !`, 'win');
    } else {
      audio.playLose(); showToast(`${winner.toUpperCase()} GAGNE !`, 'lose');
    }
    GlobalState.stats.netProfit += profit; GlobalState.save();
    this.bets = { player: 0, banker: 0, tie: 0 };

    setTimeout(() => {
      this.gameState = 'betting'; this.playerHand = []; this.bankerHand = [];
      renderBaccaratDOM(); updateGlobalHUD();
    }, 2800);
  }
}
const baccarat = new BaccaratEngine();

// ==========================================================================
// 6. MOTEUR CRAPS ROYALE
// ==========================================================================
class CrapsEngine {
  constructor() {
    this.bets = { pass: 0, dontpass: 0 };
    this.point = null;
    this.isRolling = false;
    
    // Rotations 3D cibles pour chaque face du dé
    this.diceRotations = {
      1: { x: 0, y: 0 },
      2: { x: 0, y: -90 },
      3: { x: -90, y: 0 },
      4: { x: 90, y: 0 },
      5: { x: 0, y: 90 },
      6: { x: 180, y: 0 }
    };
  }

  placeBet(spot, amount) {
    if (this.isRolling) return;
    if (GlobalState.balance >= amount) {
      GlobalState.balance -= amount;
      this.bets[spot] += amount;
      audio.playChipSound();
      GlobalState.save();
      updateGlobalHUD();
      renderCrapsDOM();
    }
  }

  clearBets() {
    if (this.isRolling) return;
    const total = this.bets.pass + this.bets.dontpass;
    GlobalState.balance += total;
    this.bets = { pass: 0, dontpass: 0 };
    this.point = null; // Reset Point when bets cleared
    audio.playChipSound();
    GlobalState.save();
    updateGlobalHUD();
    renderCrapsDOM();
  }

  get totalBet() {
    return this.bets.pass + this.bets.dontpass;
  }

  roll() {
    if (this.isRolling || this.totalBet === 0) return;
    this.isRolling = true;
    audio.playDiceClatter();

    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    const sum = d1 + d2;

    // Calculer les angles de rotation physiques des cubes 3D
    const spins = 3; // nombre de tours complets pour l'effet visuel
    const rot1 = this.diceRotations[d1];
    const rot2 = this.diceRotations[d2];

    const targetX1 = rot1.x + 360 * spins;
    const targetY1 = rot1.y + 360 * spins;
    const targetX2 = rot2.x + 360 * spins;
    const targetY2 = rot2.y + 360 * spins;

    const cube1 = document.getElementById('dice-1');
    const cube2 = document.getElementById('dice-2');

    // Déclencher les styles CSS de transition 3D
    cube1.style.transition = 'transform 1.5s cubic-bezier(0.2, 0.8, 0.25, 1.05)';
    cube2.style.transition = 'transform 1.5s cubic-bezier(0.2, 0.8, 0.25, 1.05)';
    cube1.style.transform = `rotateX(${targetX1}deg) rotateY(${targetY1}deg)`;
    cube2.style.transform = `rotateX(${targetX2}deg) rotateY(${targetY2}deg)`;

    document.getElementById('craps-roll-result').innerText = 'Les dés roulent...';

    setTimeout(() => {
      this.settleRoll(sum, d1, d2);
    }, 1500);
  }

  settleRoll(sum, d1, d2) {
    this.isRolling = false;
    document.getElementById('craps-roll-result').innerText = `Dés : ${d1} + ${d2} = ${sum}`;

    let won = 0;
    let roundEnded = false;
    let announcement = '';
    let announcementClass = 'push';

    if (this.point === null) {
      // Come-out roll (premier lancer du tour)
      if (sum === 7 || sum === 11) {
        // Natural wins
        won += this.bets.pass * 2;
        announcement = `NATURAL 7/11 ! WIN`;
        announcementClass = 'win';
        roundEnded = true;
      } else if (sum === 2 || sum === 3 || sum === 12) {
        // Craps losses
        if (sum === 2 || sum === 3) {
          won += this.bets.dontpass * 2;
        } else if (sum === 12) {
          won += this.bets.dontpass; // Push/Bar 12 rule
        }
        announcement = `CRAPS ${sum} ! LOSE`;
        announcementClass = 'lose';
        roundEnded = true;
      } else {
        // Établir le Point
        this.point = sum;
        announcement = `POINT ÉTABLI : ${sum}`;
        announcementClass = 'push';
      }
    } else {
      // Lancer pour marquer le point ou faire 7-out
      if (sum === this.point) {
        won += this.bets.pass * 2;
        announcement = `POINT ATTEINT ! WIN`;
        announcementClass = 'win';
        this.point = null;
        roundEnded = true;
      } else if (sum === 7) {
        won += this.bets.dontpass * 2;
        announcement = `SEVEN OUT ! LOSE`;
        announcementClass = 'lose';
        this.point = null;
        roundEnded = true;
      }
    }

    if (roundEnded) {
      const net = won - this.totalBet;
      GlobalState.balance += won;
      GlobalState.stats.handsPlayed++;
      
      if (won > 0) {
        GlobalState.stats.wins++;
        if (net > GlobalState.stats.biggestWin) GlobalState.stats.biggestWin = net;
        audio.playWin();
        fx.spawnParticles(60);
      } else {
        audio.playLose();
      }
      
      GlobalState.stats.netProfit += net;
      GlobalState.save();
      this.bets = { pass: 0, dontpass: 0 };
      showToast(announcement, announcementClass);
    } else {
      audio.playPush();
    }

    // Réinitialiser les positions des cubes pour le prochain lancer fluide
    setTimeout(() => {
      cube1.style.transition = 'none';
      cube2.style.transition = 'none';
      cube1.style.transform = `rotateX(${this.diceRotations[d1].x}deg) rotateY(${this.diceRotations[d1].y}deg)`;
      cube2.style.transform = `rotateX(${this.diceRotations[d2].x}deg) rotateY(${this.diceRotations[d2].y}deg)`;
      renderCrapsDOM();
      updateGlobalHUD();
    }, 2000);
  }
}
const craps = new CrapsEngine();

// ==========================================================================
// 7. MOTEUR ROUE DE LA FORTUNE
// ==========================================================================
class WheelEngine {
  constructor() {
    this.bets = { '1': 0, '2': 0, '5': 0, '10': 0, '20': 0, '40': 0 };
    this.isSpinning = false;
    
    // Distribution standard des multiplicateurs sur la roue (24 sections)
    this.wheelSectors = [
      1, 2, 5, 1, 10, 2, 1, 20, 5, 2, 1, 40, 
      1, 2, 5, 1, 10, 2, 1, 20, 5, 2, 1, 10
    ];
    this.sectorColors = {
      1: '#34c759', 2: '#007aff', 5: '#5856d6', 
      10: '#ff9500', 20: '#ff2d55', 40: '#af52de'
    };
  }

  placeBet(multiplier, amount) {
    if (this.isSpinning) return;
    if (GlobalState.balance >= amount) {
      GlobalState.balance -= amount;
      this.bets[multiplier] += amount;
      audio.playChipSound();
      GlobalState.save();
      updateGlobalHUD();
      renderWheelDOM();
    }
  }

  clearBets() {
    if (this.isSpinning) return;
    let total = 0;
    for (const mult in this.bets) total += this.bets[mult];
    GlobalState.balance += total;
    this.bets = { '1': 0, '2': 0, '5': 0, '10': 0, '20': 0, '40': 0 };
    audio.playChipSound();
    GlobalState.save();
    updateGlobalHUD();
    renderWheelDOM();
  }

  get totalBet() {
    let total = 0;
    for (const mult in this.bets) total += this.bets[mult];
    return total;
  }

  spin() {
    if (this.isSpinning || this.totalBet === 0) return;
    this.isSpinning = true;

    const winningIndex = Math.floor(Math.random() * this.wheelSectors.length);
    const winValue = this.wheelSectors[winningIndex];

    const spins = 5;
    const baseDegrees = 360 / this.wheelSectors.length;
    // Alignement avec le pointeur en haut (offset de 0 degré)
    const targetDegrees = 360 * spins - (winningIndex * baseDegrees);

    const spinner = document.getElementById('fortune-wheel-spinner');
    spinner.style.transition = 'transform 6s cubic-bezier(0.1, 0.8, 0.15, 1)';
    spinner.style.transform = `rotate(${targetDegrees}deg)`;

    // Audio click effect
    let ticks = 0;
    const interval = setInterval(() => {
      if (ticks++ < 45) audio.playTick();
      else clearInterval(interval);
    }, 110);

    setTimeout(() => {
      clearInterval(interval);
      this.settleSpin(winValue);
    }, 6000);
  }

  settleSpin(value) {
    this.isSpinning = false;
    let won = 0;

    const betAmt = this.bets[value.toString()];
    if (betAmt > 0) {
      won = betAmt * (value + 1); // remboursement mise + gain
    }

    const netResult = won - this.totalBet;
    GlobalState.balance += won;
    GlobalState.stats.handsPlayed++;

    if (won > 0) {
      GlobalState.stats.wins++;
      if (netResult > GlobalState.stats.biggestWin) {
        GlobalState.stats.biggestWin = netResult;
      }
      audio.playWin();
      fx.spawnParticles(100);
      showToast(`ROUE SUR x${value} ! GAGNÉ !`, 'win');
    } else {
      audio.playLose();
      showToast(`ROUE SUR x${value} ! PERDU`, 'lose');
    }

    GlobalState.stats.netProfit += netResult;
    GlobalState.save();
    this.bets = { '1': 0, '2': 0, '5': 0, '10': 0, '20': 0, '40': 0 };

    setTimeout(() => {
      const spinner = document.getElementById('fortune-wheel-spinner');
      spinner.style.transition = 'none';
      spinner.style.transform = 'rotate(0deg)';
      renderWheelDOM();
      updateGlobalHUD();
    }, 2800);
  }
}
const wheel = new WheelEngine();

// ==========================================================================
// RENDERERS DYNAMIQUES DU DOM (SUITE)
// ==========================================================================

function updateGlobalHUD() {
  balanceEl.innerText = `${GlobalState.balance.toLocaleString()} €`;
  
  if (GlobalState.currentView === 'blackjack-view') {
    totalBetEl.innerText = `${blackjack.currentBet.toLocaleString()} €`;
    btnClear.disabled = (blackjack.gameState !== 'betting' || blackjack.currentBet <= 0);
    btnDeal.disabled = (blackjack.gameState !== 'betting' || blackjack.currentBet <= 0);
    btnRepeat.disabled = (blackjack.gameState !== 'betting' || blackjack.previousBet <= 0 || GlobalState.balance < blackjack.previousBet);
  } else if (GlobalState.currentView === 'roulette-view') {
    totalBetEl.innerText = `${roulette.totalBet.toLocaleString()} €`;
    btnClear.disabled = (roulette.isSpinning || roulette.totalBet === 0);
    btnDeal.disabled = true; btnRepeat.disabled = true;
  } else if (GlobalState.currentView === 'slots-view') {
    totalBetEl.innerText = `${slots.activeBet.toLocaleString()} €`;
    btnClear.disabled = true; btnDeal.disabled = true; btnRepeat.disabled = true;
  } else if (GlobalState.currentView === 'poker-view') {
    totalBetEl.innerText = `${poker.activeBet.toLocaleString()} €`;
    btnClear.disabled = true; btnDeal.disabled = true; btnRepeat.disabled = true;
  } else if (GlobalState.currentView === 'baccarat-view') {
    totalBetEl.innerText = `${baccarat.totalBet.toLocaleString()} €`;
    btnClear.disabled = (baccarat.gameState !== 'betting' || baccarat.totalBet === 0);
    btnDeal.disabled = true; btnRepeat.disabled = true;
  } else if (GlobalState.currentView === 'craps-view') {
    totalBetEl.innerText = `${craps.totalBet.toLocaleString()} €`;
    btnClear.disabled = (craps.isRolling || craps.totalBet === 0);
    btnDeal.disabled = true; btnRepeat.disabled = true;
  } else if (GlobalState.currentView === 'wheel-view') {
    totalBetEl.innerText = `${wheel.totalBet.toLocaleString()} €`;
    btnClear.disabled = (wheel.isSpinning || wheel.totalBet === 0);
    btnDeal.disabled = true; btnRepeat.disabled = true;
  }
}

function showToast(text, className) {
  toastText.innerText = text;
  toastEl.className = `toast-announcement show ${className}`;
  setTimeout(() => { toastEl.classList.remove('show'); }, 2000);
}

// 4. Poker
function renderPokerDOM() {
  const container = document.getElementById('poker-cards-row');
  container.innerHTML = '';
  if (poker.hand.length === 0) {
    for (let i = 0; i < 5; i++) {
      const p = document.createElement('div'); p.className = 'poker-card-slot';
      p.innerHTML = `<div class="card-container"><div class="card-face card-back"><div class="card-back-pattern"></div></div></div><span class="hold-badge">GARDER</span>`;
      container.appendChild(p);
    }
    return;
  }
  poker.hand.forEach((card, idx) => {
    const slot = document.createElement('div'); slot.className = `poker-card-slot ${poker.holds[idx] ? 'hold' : ''}`;
    slot.innerHTML = `
      <div class="card-container flipped">
        <div class="card-face card-front ${card.suit.isRed ? 'red-suit' : ''}">
          <div class="card-corner top"><div>${card.value}</div><div>${card.suit.symbol}</div></div>
          <div class="card-suit-big">${card.suit.symbol}</div>
          <div class="card-corner bottom"><div>${card.value}</div><div>${card.suit.symbol}</div></div>
        </div>
      </div>
      <span class="hold-badge">GARDER</span>
    `;
    slot.addEventListener('click', () => poker.toggleHold(idx));
    container.appendChild(slot);
  });
}

// 5. Baccarat
function renderBaccaratDOM() {
  const pCards = document.getElementById('baccarat-player-cards'), bCards = document.getElementById('baccarat-banker-cards');
  pCards.innerHTML = ''; bCards.innerHTML = '';

  baccarat.playerHand.forEach(card => {
    const cEl = document.createElement('div'); cEl.className = 'card-container flipped';
    cEl.innerHTML = `<div class="card-face card-front ${card.suit.isRed ? 'red-suit' : ''}"><div class="card-corner top"><div>${card.value}</div><div>${card.suit.symbol}</div></div><div class="card-suit-big">${card.suit.symbol}</div></div>`;
    pCards.appendChild(cEl);
  });
  baccarat.bankerHand.forEach(card => {
    const cEl = document.createElement('div'); cEl.className = 'card-container flipped';
    cEl.innerHTML = `<div class="card-face card-front ${card.suit.isRed ? 'red-suit' : ''}"><div class="card-corner top"><div>${card.value}</div><div>${card.suit.symbol}</div></div><div class="card-suit-big">${card.suit.symbol}</div></div>`;
    bCards.appendChild(cEl);
  });
  document.getElementById('baccarat-player-score').innerText = baccarat.calculateScore(baccarat.playerHand);
  document.getElementById('baccarat-banker-score').innerText = baccarat.calculateScore(baccarat.bankerHand);

  drawChipStackToTarget(baccarat.bets.player, document.getElementById('baccarat-chips-player'));
  drawChipStackToTarget(baccarat.bets.tie, document.getElementById('baccarat-chips-tie'));
  drawChipStackToTarget(baccarat.bets.banker, document.getElementById('baccarat-chips-banker'));

  document.getElementById('baccarat-val-player').innerText = `${baccarat.bets.player.toLocaleString()} €`;
  document.getElementById('baccarat-val-tie').innerText = `${baccarat.bets.tie.toLocaleString()} €`;
  document.getElementById('baccarat-val-banker').innerText = `${baccarat.bets.banker.toLocaleString()} €`;
  document.getElementById('btn-baccarat-deal').disabled = (baccarat.gameState !== 'betting' || baccarat.totalBet === 0);
}

// 6. Craps
function renderCrapsDOM() {
  drawChipStackToTarget(craps.bets.pass, document.getElementById('craps-chips-pass'));
  drawChipStackToTarget(craps.bets.dontpass, document.getElementById('craps-chips-dontpass'));

  document.getElementById('craps-val-pass').innerText = `${craps.bets.pass.toLocaleString()} €`;
  document.getElementById('craps-val-dontpass').innerText = `${craps.bets.dontpass.toLocaleString()} €`;

  const pointIndicator = document.getElementById('craps-point-indicator');
  pointIndicator.innerText = craps.point === null ? 'POINT : -' : `POINT : ${craps.point}`;

  const btnRoll = document.getElementById('btn-craps-roll');
  btnRoll.disabled = (craps.isRolling || craps.totalBet === 0);
}

// 7. Roue de la fortune
function renderWheelDOM() {
  const multipliers = ['1', '2', '5', '10', '20', '40'];
  multipliers.forEach(mult => {
    const stack = document.getElementById(`fortune-chips-${mult}`);
    const val = document.getElementById(`fortune-val-${mult}`);
    drawChipStackToTarget(wheel.bets[mult], stack);
    val.innerText = `${wheel.bets[mult].toLocaleString()} €`;
  });

  const btnSpin = document.getElementById('btn-wheel-spin');
  btnSpin.disabled = (wheel.isSpinning || wheel.totalBet === 0);
}

// SVG Builder de la Roue
function buildFortuneWheelSVG() {
  const svg = document.getElementById('fortune-wheel-svg');
  svg.innerHTML = '';
  
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  bg.setAttribute('cx', '120'); bg.setAttribute('cy', '120'); bg.setAttribute('r', '118');
  bg.setAttribute('fill', '#111'); svg.appendChild(bg);

  const len = wheel.wheelSectors.length;
  const angleStep = 360 / len;

  for (let i = 0; i < len; i++) {
    const val = wheel.wheelSectors[i];
    const angle = i * angleStep;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const rad1 = (angle - angleStep/2 - 90) * Math.PI / 180;
    const rad2 = (angle + angleStep/2 - 90) * Math.PI / 180;
    
    const x1 = 120 + 110 * Math.cos(rad1);
    const y1 = 120 + 110 * Math.sin(rad1);
    const x2 = 120 + 110 * Math.cos(rad2);
    const y2 = 120 + 110 * Math.sin(rad2);
    
    const d = `M 120 120 L ${x1} ${y1} A 110 110 0 0 1 ${x2} ${y2} Z`;
    path.setAttribute('d', d);
    path.setAttribute('fill', wheel.sectorColors[val]);
    path.setAttribute('stroke', '#000');
    path.setAttribute('stroke-width', '1.5');
    svg.appendChild(path);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    const tx = 120 + 90 * Math.cos((angle - 90) * Math.PI / 180);
    const ty = 120 + 90 * Math.sin((angle - 90) * Math.PI / 180);
    
    text.setAttribute('x', tx); text.setAttribute('y', ty);
    text.setAttribute('fill', '#fff'); text.setAttribute('font-size', '10');
    text.setAttribute('font-weight', '900'); text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'central');
    text.setAttribute('transform', `rotate(${angle}, ${tx}, ${ty})`);
    text.textContent = `x${val}`;
    svg.appendChild(text);
  }
}

// Draw a 3D stack of physical chips
function drawChipStackToTarget(value, target) {
  target.innerHTML = '';
  if (value <= 0) return;
  const chipValues = [1000, 500, 100, 25, 5];
  let rem = value;
  let offset = 0;
  for (const val of chipValues) {
    while (rem >= val) {
      const chip = document.createElement('div');
      let c = 'chip-5';
      if (val === 25) c = 'chip-25';
      if (val === 100) c = 'chip-100';
      if (val === 500) c = 'chip-500';
      if (val === 1000) c = 'chip-1000';
      chip.className = `stacked-chip ${c}`;
      chip.innerText = val === 1000 ? '1K' : val;
      chip.style.bottom = `${offset * 3}px`;
      target.appendChild(chip);
      rem -= val;
      offset++;
      if (offset >= 8) break;
    }
    if (offset >= 8) break;
  }
}

// 1. Rendu Blackjack
function renderBlackjackDOM() {
  dealerCardsEl.innerHTML = '';
  blackjack.dealerHand.cards.forEach((card, idx) => {
    const cardEl = document.createElement('div');
    cardEl.className = `card-container ${!card.isHidden ? 'flipped' : ''}`;
    cardEl.innerHTML = `
      <div class="card-face card-front ${card.suit.isRed ? 'red-suit' : ''}">
        <div class="card-corner top"><div>${card.value}</div><div>${card.suit.symbol}</div></div>
        <div class="card-suit-big">${card.suit.symbol}</div>
        <div class="card-corner bottom"><div>${card.value}</div><div>${card.suit.symbol}</div></div>
      </div>
      <div class="card-face card-back"><div class="card-back-pattern"></div></div>
    `;
    dealerCardsEl.appendChild(cardEl);
  });
  dealerScoreEl.innerText = blackjack.gameState === 'betting' ? '-' : blackjack.dealerHand.score;

  handsContainerEl.innerHTML = '';
  blackjack.playerHands.forEach((hand, idx) => {
    const handDiv = document.createElement('div');
    handDiv.className = `player-hand ${idx === blackjack.currentHandIndex && blackjack.gameState === 'playing' ? 'active' : ''}`;
    
    handDiv.innerHTML = `
      <div class="hand-header"><span class="score-badge ${hand.score === 21 && hand.cards.length === 2 ? 'blackjack-glow' : ''}">${hand.score}</span></div>
      <div class="cards-wrapper"></div>
      <div class="bet-spot">
        <div class="bet-chip-stack"></div>
        <div class="bet-value">${hand.bet} €</div>
      </div>
    `;

    const wrap = handDiv.querySelector('.cards-wrapper');
    hand.cards.forEach(card => {
      const cardEl = document.createElement('div');
      cardEl.className = 'card-container flipped';
      cardEl.innerHTML = `
        <div class="card-face card-front ${card.suit.isRed ? 'red-suit' : ''}">
          <div class="card-corner top"><div>${card.value}</div><div>${card.suit.symbol}</div></div>
          <div class="card-suit-big">${card.suit.symbol}</div>
          <div class="card-corner bottom"><div>${card.value}</div><div>${card.suit.symbol}</div></div>
        </div>
        <div class="card-face card-back"><div class="card-back-pattern"></div></div>
      `;
      wrap.appendChild(cardEl);
    });

    const stack = handDiv.querySelector('.bet-chip-stack');
    drawChipStackToTarget(hand.bet, stack);
    handsContainerEl.appendChild(handDiv);
  });

  const activeHand = blackjack.playerHands[blackjack.currentHandIndex];
  const p = blackjack.gameState === 'playing';
  btnHit.disabled = !p;
  btnStand.disabled = !p;
  btnDouble.disabled = (!p || GlobalState.balance < activeHand.bet || activeHand.cards.length > 2);
  btnSplit.disabled = !blackjack.canSplit();
  btnInsurance.disabled = !blackjack.canInsurance();
  btnSurrender.disabled = !blackjack.canSurrender();
}

// 2. Rendu Roulette
function renderRouletteDOM() {
  const container = document.getElementById('grid-numbers-block');
  if (container.children.length === 0) {
    const order = [
      [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36],
      [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35],
      [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34]
    ];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 12; c++) {
        const num = order[r][c];
        const isRed = roulette.redNumbers.includes(num);
        const cell = document.createElement('div');
        cell.className = `grid-num ${isRed ? 'red' : 'black'}`;
        cell.setAttribute('data-number', num);
        cell.innerText = num;
        cell.style.gridRow = r + 1;
        cell.style.gridColumn = c + 1;
        
        cell.addEventListener('click', () => {
          roulette.placeBet(num.toString(), GlobalState.activeChipValue);
        });
        container.appendChild(cell);
      }
    }
  }

  document.querySelectorAll('[data-number]').forEach(cell => {
    const num = cell.getAttribute('data-number');
    const existing = cell.querySelector('.bet-chip-indicator');
    if (existing) existing.remove();
    if (roulette.bets[num]) {
      const chip = document.createElement('div');
      chip.className = 'bet-chip-indicator';
      chip.innerText = roulette.bets[num];
      cell.appendChild(chip);
    }
  });

  document.querySelectorAll('[data-type]').forEach(cell => {
    const t = cell.getAttribute('data-type');
    const existing = cell.querySelector('.bet-chip-indicator');
    if (existing) existing.remove();
    if (roulette.bets[t]) {
      const chip = document.createElement('div');
      chip.className = 'bet-chip-indicator';
      chip.innerText = roulette.bets[t];
      cell.appendChild(chip);
    }
  });

  const btnSpin = document.getElementById('btn-roulette-spin');
  btnSpin.disabled = (roulette.isSpinning || roulette.totalBet === 0);
}

function buildRouletteSVG() {
  const svg = document.getElementById('wheel-svg');
  svg.innerHTML = '';
  
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  bg.setAttribute('cx', '100'); bg.setAttribute('cy', '100'); bg.setAttribute('r', '98');
  bg.setAttribute('fill', '#111'); svg.appendChild(bg);

  const len = roulette.wheelNumbers.length;
  const angleStep = 360 / len;

  for (let i = 0; i < len; i++) {
    const val = roulette.wheelNumbers[i];
    const angle = i * angleStep;
    
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const rad1 = (angle - angleStep/2 - 90) * Math.PI / 180;
    const rad2 = (angle + angleStep/2 - 90) * Math.PI / 180;
    
    const x1 = 100 + 90 * Math.cos(rad1);
    const y1 = 100 + 90 * Math.sin(rad1);
    const x2 = 100 + 90 * Math.cos(rad2);
    const y2 = 100 + 90 * Math.sin(rad2);
    
    const d = `M 100 100 L ${x1} ${y1} A 90 90 0 0 1 ${x2} ${y2} Z`;
    path.setAttribute('d', d);
    
    let color = '#d12e2e';
    if (val === 0) color = '#1a5e3a';
    else if (!roulette.redNumbers.includes(val)) color = '#1c1c1c';
    
    path.setAttribute('fill', color); path.setAttribute('stroke', '#333'); path.setAttribute('stroke-width', '0.5');
    svg.appendChild(path);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    const tx = 100 + 76 * Math.cos((angle - 90) * Math.PI / 180);
    const ty = 100 + 76 * Math.sin((angle - 90) * Math.PI / 180);
    
    text.setAttribute('x', tx); text.setAttribute('y', ty); text.setAttribute('fill', '#fff');
    text.setAttribute('font-size', '7'); text.setAttribute('font-weight', '900');
    text.setAttribute('text-anchor', 'middle'); text.setAttribute('dominant-baseline', 'central');
    text.setAttribute('transform', `rotate(${angle}, ${tx}, ${ty})`);
    text.textContent = val;
    svg.appendChild(text);
  }
}

// 3. Rendu Machine à sous
function renderSlotsDOM() {
  const container = document.getElementById('reel-0').querySelector('.reel-container');
  if (container.children.length === 0) {
    for (let r = 0; r < 3; r++) {
      const c = document.getElementById(`reel-${r}`).querySelector('.reel-container');
      c.innerHTML = '';
      const item = document.createElement('div'); item.className = 'slots-icon';
      item.innerText = '💎';
      c.appendChild(item);
    }
  }
}

// ==========================================================================
// SYSTEME DE NAVIGATION PAR TABS
// ==========================================================================
const navTabs = document.querySelectorAll('.nav-tab');
const gameViews = document.querySelectorAll('.game-view');
const persistentBetboard = document.getElementById('global-betting-board');

function switchView(targetViewId) {
  GlobalState.currentView = targetViewId;
  
  gameViews.forEach(view => {
    view.classList.remove('active');
    if (view.id === targetViewId) view.classList.add('active');
  });

  navTabs.forEach(tab => {
    tab.classList.remove('active');
    if (tab.getAttribute('data-target') === targetViewId) tab.classList.add('active');
  });

  if (['blackjack-view', 'roulette-view', 'baccarat-view', 'craps-view', 'wheel-view'].includes(targetViewId)) {
    persistentBetboard.style.display = 'flex';
  } else {
    persistentBetboard.style.display = 'none';
  }

  const title = document.getElementById('header-title');
  if (targetViewId === 'blackjack-view') title.innerText = 'BLACKJACK IMPERIAL';
  else if (targetViewId === 'roulette-view') title.innerText = 'ROULETTE IMPERIALE';
  else if (targetViewId === 'slots-view') title.innerText = 'SLOTS CASINO';
  else if (targetViewId === 'poker-view') title.innerText = 'VIDEO POKER CONSOLE';
  else if (targetViewId === 'baccarat-view') title.innerText = 'BACCARAT VIP SALON';
  else if (targetViewId === 'craps-view') title.innerText = 'CRAPS ROYALE';
  else if (targetViewId === 'wheel-view') title.innerText = 'ROUE DE LA FORTUNE';
  else title.innerText = 'LOBBY IMPERIAL';

  updateGlobalHUD();

  if (targetViewId === 'blackjack-view') renderBlackjackDOM();
  if (targetViewId === 'roulette-view') renderRouletteDOM();
  if (targetViewId === 'slots-view') renderSlotsDOM();
  if (targetViewId === 'poker-view') renderPokerDOM();
  if (targetViewId === 'baccarat-view') renderBaccaratDOM();
  if (targetViewId === 'craps-view') renderCrapsDOM();
  if (targetViewId === 'wheel-view') renderWheelDOM();
}

navTabs.forEach(tab => {
  tab.addEventListener('click', () => { audio.playChipSound(); switchView(tab.getAttribute('data-target')); });
});

document.querySelectorAll('.game-card').forEach(card => {
  card.addEventListener('click', () => { audio.playChipSound(); switchView(card.getAttribute('data-target')); });
});

document.getElementById('btn-lobby').addEventListener('click', () => { switchView('lobby-view'); });

// ==========================================================================
// ACTIONS DE MISE ET CHIPS GENERALES
// ==========================================================================
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    GlobalState.activeChipValue = parseInt(chip.getAttribute('data-value'));
    audio.playChipSound();
  });
});

btnClear.addEventListener('click', () => {
  if (GlobalState.currentView === 'blackjack-view') {
    blackjack.clearBet(); renderBlackjackDOM();
  } else if (GlobalState.currentView === 'roulette-view') {
    roulette.clearBets();
  } else if (GlobalState.currentView === 'baccarat-view') {
    baccarat.clearBets();
  } else if (GlobalState.currentView === 'craps-view') {
    craps.clearBets();
  } else if (GlobalState.currentView === 'wheel-view') {
    wheel.clearBets();
  }
  updateGlobalHUD();
});

btnRepeat.addEventListener('click', () => {
  if (GlobalState.currentView === 'blackjack-view') {
    blackjack.repeatBet(); renderBlackjackDOM();
  }
  updateGlobalHUD();
});

btnDeal.addEventListener('click', () => {
  if (GlobalState.currentView === 'blackjack-view') {
    blackjack.startRound(); renderBlackjackDOM();
  }
  updateGlobalHUD();
});

// Video Poker Actions
document.getElementById('btn-poker-draw').addEventListener('click', () => {
  if (poker.gameState === 'betting') poker.startRound();
  else if (poker.gameState === 'dealt') poker.draw();
});

document.querySelectorAll('.poker-bet-opt').forEach(opt => {
  opt.addEventListener('click', () => {
    if (poker.gameState !== 'betting') return;
    document.querySelectorAll('.poker-bet-opt').forEach(o => o.classList.remove('active'));
    opt.classList.add('active');
    poker.activeBet = parseInt(opt.getAttribute('data-bet'));
    audio.playChipSound();
    updateGlobalHUD();
  });
});

// Baccarat Actions
document.getElementById('btn-baccarat-deal').addEventListener('click', () => {
  baccarat.deal();
});

document.querySelectorAll('.baccarat-bet-spot-box').forEach(btn => {
  btn.addEventListener('click', () => {
    const spot = btn.getAttribute('data-bbet');
    baccarat.placeBet(spot, GlobalState.activeChipValue);
  });
});

// Craps Actions
document.getElementById('btn-craps-roll').addEventListener('click', () => {
  craps.roll();
});

document.querySelectorAll('.craps-bet-spot').forEach(btn => {
  btn.addEventListener('click', () => {
    const spot = btn.getAttribute('data-cbet');
    craps.placeBet(spot, GlobalState.activeChipValue);
  });
});

// Wheel of Fortune Actions
document.getElementById('btn-wheel-spin').addEventListener('click', () => {
  wheel.spin();
});

document.querySelectorAll('.fortune-bet-box').forEach(btn => {
  btn.addEventListener('click', () => {
    const mult = btn.getAttribute('data-wbet');
    wheel.placeBet(mult, GlobalState.activeChipValue);
  });
});

// ==========================================================================
// MODAL DE STATISTIQUES GLOBALES
// ==========================================================================
const balanceEl = document.getElementById('balance-value');
const totalBetEl = document.getElementById('total-bet-value');
const dealerScoreEl = document.getElementById('dealer-score');
const dealerCardsEl = document.getElementById('dealer-cards');
const handsContainerEl = document.getElementById('hands-container');

const btnStats = document.getElementById('btn-stats');
const btnSound = document.getElementById('btn-sound');
const themeBtn = document.getElementById('theme-btn');
const statsModal = document.getElementById('stats-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const btnResetStats = document.getElementById('btn-reset-stats');

const statHands = document.getElementById('stat-hands');
const statWinrate = document.getElementById('stat-winrate');
const statMaxWin = document.getElementById('stat-max-win');
const statNetProfit = document.getElementById('stat-net-profit');

const toastEl = document.getElementById('game-status-toast');
const toastText = document.getElementById('toast-text');

btnStats.addEventListener('click', () => {
  const wr = GlobalState.stats.handsPlayed > 0 ? Math.round((GlobalState.stats.wins / GlobalState.stats.handsPlayed) * 100) : 0;
  statHands.innerText = GlobalState.stats.handsPlayed;
  statWinrate.innerText = `${wr}%`;
  statMaxWin.innerText = `${GlobalState.stats.biggestWin.toLocaleString()} €`;
  statNetProfit.innerText = `${GlobalState.stats.netProfit >= 0 ? '+' : ''}${GlobalState.stats.netProfit.toLocaleString()} €`;
  statNetProfit.style.color = GlobalState.stats.netProfit >= 0 ? 'var(--gold-primary)' : '#ff3b30';
  statsModal.classList.add('open');
  audio.playChipSound();
});

modalCloseBtn.addEventListener('click', () => { statsModal.classList.remove('open'); audio.playChipSound(); });

btnResetStats.addEventListener('click', () => {
  if (confirm('Voulez-vous vraiment réinitialiser toutes les statistiques et votre solde ?')) {
    GlobalState.reset();
    updateGlobalHUD();
    statsModal.classList.remove('open');
  }
});

btnSound.addEventListener('click', () => {
  const muted = audio.toggleMute();
  btnSound.style.opacity = muted ? '0.4' : '1';
  btnSound.style.background = muted ? 'rgba(209, 46, 46, 0.2)' : 'rgba(255, 255, 255, 0.05)';
});

const themes = ['theme-classic', 'theme-cyberpunk', 'theme-luxury'];
let currentThemeIdx = 0;
themeBtn.addEventListener('click', () => {
  document.body.classList.remove(themes[currentThemeIdx]);
  currentThemeIdx = (currentThemeIdx + 1) % themes.length;
  document.body.classList.add(themes[currentThemeIdx]);
  audio.playChipSound();
});

// INITIALIZATIONS
switchView('lobby-view');
buildRouletteSVG();
buildFortuneWheelSVG();
updateGlobalHUD();
