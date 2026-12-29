'use strict';
const fs = require('fs');
const path = require('path');
const { Worker } = require('worker_threads');

const args = Object.fromEntries(process.argv.slice(2).map(a => {
  const m = /^--([^=]+)=(.*)$/.exec(a);
  return m ? [m[1], m[2]] : [a.replace(/^--/, ''), '1'];
}));

const ROOT = 'c:/Users/V_Rodzell/OneDrive/Documents/Spellstorm';
const TOTAL = parseInt(args.matches || '100', 10);
const WORKERS = Math.min(TOTAL, parseInt(args.workers || '8', 10));
const MAX_SEC = parseFloat(args.maxSec || '600');
const DT = parseFloat(args.dt || '0.05');
const SEED0 = parseInt(args.seed0 || '9001', 10);
const TAG = args.tag || 'baseline';
const OUT_DIR = 'C:/Users/V_Rodzell/.gemini/antigravity/brain/78f27cb1-549e-4368-9446-77b5d4ec6e12/scratch';
fs.mkdirSync(OUT_DIR, { recursive: true });

const jobs = [];
for (let i = 0; i < TOTAL; i++) jobs.push({ matchId: i + 1, seed: SEED0 + i * 7919 });
const buckets = Array.from({ length: WORKERS }, () => []);
jobs.forEach((j, i) => buckets[i % WORKERS].push(j));

const tStart = Date.now();
const allResults = [];
let doneWorkers = 0, failed = 0, completed = 0;

for (let w = 0; w < WORKERS; w++) {
  const worker = new Worker(path.join(__dirname, 'br_worker99.js'), {
    workerData: { root: ROOT, jobs: buckets[w], maxSec: MAX_SEC, dt: DT },
  });
  worker.on('message', msg => {
    if (msg.type === 'progress') {
      completed++;
      if (msg.err) { failed++; console.error(`[M${msg.matchId}] ERR: ${msg.err}`); }
      else if (TOTAL <= 10 || completed % 10 === 0 || completed === TOTAL) {
        console.log(`[${completed}/${TOTAL}] M${msg.matchId} ${msg.over ? 'WIN' : 'CAP'} ${msg.winnerEl} ${msg.durationSec}s elims=${msg.totalElims} wall=${msg.wallMs}ms`);
      }
    } else if (msg.type === 'done') {
      allResults.push(...msg.results);
      doneWorkers++;
      if (doneWorkers === WORKERS) finalize();
    }
  });
  worker.on('error', err => { console.error(`Worker ${w} error:`, err); failed++; });
}

function finalize() {
  allResults.sort((a, b) => a.matchId - b.matchId);
  const ok = allResults.filter(r => !r.err);
  const els = ok.length ? Object.keys(ok[0].els) : [];

  const agg = {};
  const matrix = {};
  const keyDmg = {};
  let totalDur = 0, totalElims = 0, stormElims = 0, bossElims = 0, finishedCount = 0;

  for (const el of els) {
    agg[el] = {
      matches: ok.length, mages: 0, wins: 0, top5: 0, top10: 0, placeSum: 0,
      kills: 0, deaths: 0, stormDeaths: 0, survivalSum: 0,
      dmgDealt: 0, dmgTaken: 0, healDone: 0, bubbleSoaked: 0, scrollTierSum: 0,
      castsL: 0, castsH: 0, castsR: 0, castsQ: 0,
      dmgSrc: {}, killSrc: {},
    };
    matrix[el] = {};
    for (const v of els) matrix[el][v] = 0;
  }

  for (const r of ok) {
    totalDur += r.durationSec;
    totalElims += r.totalElims;
    stormElims += r.stormElims;
    bossElims += r.bossElims;
    if (r.over) finishedCount++;
    for (const el of els) {
      const s = r.els[el], a = agg[el];
      a.mages += s.count; a.wins += s.wins; a.top5 += s.top5; a.top10 += s.top10;
      a.placeSum += s.placeSum; a.kills += s.kills; a.deaths += s.deaths; a.stormDeaths += s.stormDeaths;
      a.survivalSum += s.survivalSum; a.dmgDealt += s.dmgDealt; a.dmgTaken += s.dmgTaken;
      a.healDone += s.healDone; a.bubbleSoaked += s.bubbleSoaked; a.scrollTierSum += s.scrollTierSum;
      a.castsL += s.castsL; a.castsH += s.castsH; a.castsR += s.castsR; a.castsQ += s.castsQ;
      for (const k in s.dmgSrc) a.dmgSrc[k] = (a.dmgSrc[k] || 0) + s.dmgSrc[k];
      for (const k in s.killSrc) a.killSrc[k] = (a.killSrc[k] || 0) + s.killSrc[k];
      for (const v of els) matrix[el][v] += (r.matchups[el] && r.matchups[el][v]) || 0;
    }
    for (const k in r.keyDmg) keyDmg[k] = (keyDmg[k] || 0) + r.keyDmg[k];
  }

  const summary = els.map(el => {
    const a = agg[el], n = a.mages || 1, minAlive = (a.survivalSum / 60) || 1;
    const totalDmgSrc = Object.values(a.dmgSrc).reduce((x, y) => x + y, 0) || 1;
    const pct = k => +(((a.dmgSrc[k] || 0) / totalDmgSrc) * 100).toFixed(1);
    return {
      el,
      mages: a.mages,
      wins: a.wins,
      winRatePct: +((a.wins / Math.max(1, ok.length)) * 100).toFixed(1),
      top5Pct: +((a.top5 / n) * 100).toFixed(1),
      top10Pct: +((a.top10 / n) * 100).toFixed(1),
      avgPlace: +(a.placeSum / n).toFixed(2),
      kd: +(a.kills / Math.max(1, a.deaths)).toFixed(2),
      killsPerMage: +(a.kills / n).toFixed(2),
      avgSurvivalSec: +(a.survivalSum / n).toFixed(1),
      stormDeathPct: +((a.stormDeaths / Math.max(1, a.deaths)) * 100).toFixed(1),
      dpm: +(a.dmgDealt / minAlive).toFixed(1),
      dmgPerMage: Math.round(a.dmgDealt / n),
      dmgTakenPerMage: Math.round(a.dmgTaken / n),
      healPerMage: Math.round(a.healDone / n),
      bubblePerMage: Math.round(a.bubbleSoaked / n),
      avgScroll: +(a.scrollTierSum / n).toFixed(2),
      castsPerMin: {
        L: +(a.castsL / minAlive).toFixed(1),
        H: +(a.castsH / minAlive).toFixed(1),
        R: +(a.castsR / minAlive).toFixed(1),
        Q: +(a.castsQ / minAlive).toFixed(2),
      },
      dmgSharePct: {
        basic: pct('basic'),
        hold: pct('hold'),
        support: pct('support'),
        ult: pct('ult'),
        dot: pct('dot'),
        passive: pct('passive'),
        summon: pct('summon'),
      },
    };
  }).sort((x, y) => x.avgPlace - y.avgPlace);

  const outJson = path.join(OUT_DIR, `br_meta_${TAG}.json`);
  const outCsv = path.join(OUT_DIR, `br_matches_${TAG}.csv`);
  const payload = {
    tag: TAG,
    totalMatches: TOTAL,
    succeeded: ok.length,
    failed,
    finishedNaturally: finishedCount,
    wallTotalSec: +((Date.now() - tStart) / 1000).toFixed(2),
    dt: DT,
    maxSec: MAX_SEC,
    seed0: SEED0,
    avgDurationSec: ok.length ? +(totalDur / ok.length).toFixed(1) : 0,
    avgElimsPerMatch: ok.length ? +(totalElims / ok.length).toFixed(1) : 0,
    stormElimsTotal: stormElims,
    bossElimsTotal: bossElims,
    summary,
    matrix,
    keyDmg,
    matches: ok.map(r => ({
      matchId: r.matchId, seed: r.seed, durationSec: r.durationSec, over: r.over, aliveEnd: r.aliveEnd,
      stormPhase: r.stormPhase, stormR: r.stormR, winnerEl: r.winnerEl, winnerName: r.winnerName,
      winnerKills: r.winnerKills, winnerDmg: r.winnerDmg, winnerScroll: r.winnerScroll,
      bossesSpawned: r.bossesSpawned, stormElims: r.stormElims, bossElims: r.bossElims, totalElims: r.totalElims,
      elSummary: Object.fromEntries(els.map(el => {
        const s = r.els[el];
        return [el, { w: s.wins, t10: s.top10, p: +(s.placeSum / s.count).toFixed(1), k: s.kills, d: s.deaths, dmg: Math.round(s.dmgDealt), heal: Math.round(s.healDone), sd: s.stormDeaths }];
      })),
    })),
  };
  fs.writeFileSync(outJson, JSON.stringify(payload, null, 2));

  const csvRows = ['matchId,seed,durationSec,over,aliveEnd,stormPhase,stormR,winnerEl,winnerName,winnerKills,winnerDmg,winnerScroll,bossesSpawned,stormElims,bossElims,totalElims'];
  for (const m of payload.matches) {
    csvRows.push([m.matchId, m.seed, m.durationSec, m.over, m.aliveEnd, m.stormPhase, m.stormR, m.winnerEl, `"${String(m.winnerName || '').replace(/"/g, '""')}"`, m.winnerKills, m.winnerDmg, m.winnerScroll, m.bossesSpawned, m.stormElims, m.bossElims, m.totalElims].join(','));
  }
  fs.writeFileSync(outCsv, csvRows.join('\n') + '\n');

  console.log(`\n=== SUMMARY (${TAG}: ${ok.length}/${TOTAL} matches, ${finishedCount} finished, ${payload.wallTotalSec}s wall, avgDur=${payload.avgDurationSec}s, avgElims=${payload.avgElimsPerMatch}) ===`);
  console.log('EL       | Win% | T10% | AvgPl | K/D  | DPM   | Dmg/M | Heal/M | Bub/M | Surv(s) | StmD% | Scr  | B/H/S/U/D/P/Sum%');
  for (const s of summary) {
    const ds = s.dmgSharePct;
    const share = `${ds.basic}/${ds.hold}/${ds.support}/${ds.ult}/${ds.dot}/${ds.passive}/${ds.summon}`;
    console.log(`${s.el.padEnd(8)} | ${String(s.winRatePct).padStart(4)} | ${String(s.top10Pct).padStart(4)} | ${String(s.avgPlace).padStart(5)} | ${String(s.kd).padStart(4)} | ${String(s.dpm).padStart(5)} | ${String(s.dmgPerMage).padStart(5)} | ${String(s.healPerMage).padStart(6)} | ${String(s.bubblePerMage).padStart(5)} | ${String(s.avgSurvivalSec).padStart(7)} | ${String(s.stormDeathPct).padStart(5)} | ${String(s.avgScroll).padStart(4)} | ${share}`);
  }
  console.log(`\nSaved: ${outJson}\nSaved: ${outCsv}`);
  console.log('\n=== 10x10 KILLER -> VICTIM MATRIX ===');
  const hdr = 'KILLER\\V | ' + els.map(e => e.slice(0, 4).padStart(4)).join(' ');
  console.log(hdr);
  for (const k of els) {
    console.log(k.padEnd(8) + ' | ' + els.map(v => String(matrix[k][v] || 0).padStart(4)).join(' '));
  }
}
