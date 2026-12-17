'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

type Point = { score: number; label: 0 | 1; y: number };

// Deterministic data so the server render and the client render match.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makePoints(): Point[] {
  const rand = mulberry32(20270101);
  const gauss = () => {
    const u = Math.max(rand(), 1e-9);
    const v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const clamp = (n: number) => Math.min(0.985, Math.max(0.015, n));
  const points: Point[] = [];
  for (let i = 0; i < 70; i++) {
    points.push({ score: clamp(0.66 + 0.16 * gauss()), label: 1, y: rand() });
  }
  for (let i = 0; i < 130; i++) {
    points.push({ score: clamp(0.32 + 0.16 * gauss()), label: 0, y: rand() });
  }
  return points;
}

const POINTS = makePoints();

const W = 600;
const H = 330;
const PAD_X = 28;
const ROW_H = 92;
const ROW_POS = 64; // top of the positive row
const ROW_NEG = 186; // top of the negative row

const x = (score: number) => PAD_X + score * (W - PAD_X * 2);

export function ThresholdFigure() {
  const [threshold, setThreshold] = useState(0.5);
  const touched = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // Idle drift: the boundary sweeps slowly until someone takes over.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (touched.current) return;
      const t = (now - start) / 1000;
      setThreshold(0.5 + 0.17 * Math.sin(t * 0.55));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const stats = useMemo(() => {
    let tp = 0;
    let fp = 0;
    let fn = 0;
    for (const p of POINTS) {
      const flagged = p.score >= threshold;
      if (flagged && p.label === 1) tp++;
      else if (flagged) fp++;
      else if (p.label === 1) fn++;
    }
    return {
      precision: tp + fp ? tp / (tp + fp) : 1,
      recall: tp + fn ? tp / (tp + fn) : 0,
      flagged: tp + fp,
    };
  }, [threshold]);

  function fromPointer(event: React.PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * W;
    const score = (px - PAD_X) / (W - PAD_X * 2);
    touched.current = true;
    setThreshold(Math.min(0.95, Math.max(0.05, score)));
  }

  const tx = x(threshold);

  return (
    <figure className="threshold-figure">
      <div className="figure-head">
        <span>Fig. 1</span>
        <span>Drag to move the decision threshold</span>
      </div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        aria-labelledby="threshold-figure-title"
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse' || e.buttons) fromPointer(e);
        }}
        onPointerDown={fromPointer}
      >
        <title id="threshold-figure-title">
          {`Classifier score distribution with a decision threshold at ${threshold.toFixed(2)}: precision ${stats.precision.toFixed(2)}, recall ${stats.recall.toFixed(2)}.`}
        </title>
        <rect
          className="tf-flag-zone"
          x={tx}
          y={ROW_POS - 18}
          width={Math.max(0, W - PAD_X - tx)}
          height={ROW_NEG + ROW_H - ROW_POS + 36}
        />
        <text className="tf-row-label" x={PAD_X} y={ROW_POS - 26}>
          y = 1 · positive
        </text>
        <text className="tf-row-label" x={PAD_X} y={ROW_NEG - 26}>
          y = 0 · negative
        </text>
        <line
          className="tf-rule"
          x1={PAD_X}
          x2={W - PAD_X}
          y1={ROW_NEG - 46}
          y2={ROW_NEG - 46}
        />
        {POINTS.map((p, i) => {
          const flagged = p.score >= threshold;
          const top = p.label === 1 ? ROW_POS : ROW_NEG;
          const cls =
            p.label === 1
              ? flagged
                ? 'tf-dot tp'
                : 'tf-dot fn'
              : flagged
                ? 'tf-dot fp'
                : 'tf-dot tn';
          return (
            <circle
              key={i}
              className={cls}
              cx={x(p.score).toFixed(1)}
              cy={(top + 8 + p.y * (ROW_H - 16)).toFixed(1)}
              r={p.label === 1 ? 4.4 : 3.6}
            />
          );
        })}
        <line
          className="tf-axis"
          x1={PAD_X}
          x2={W - PAD_X}
          y1={H - 22}
          y2={H - 22}
        />
        {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
          <g key={tick}>
            <line
              className="tf-axis"
              x1={x(tick)}
              x2={x(tick)}
              y1={H - 22}
              y2={H - 17}
            />
            <text className="tf-tick" x={x(tick)} y={H - 4} textAnchor="middle">
              {tick.toFixed(2)}
            </text>
          </g>
        ))}
        <line
          className="tf-threshold"
          x1={tx}
          x2={tx}
          y1={18}
          y2={H - 22}
        />
        <g transform={`translate(${tx} 18)`}>
          <rect className="tf-handle" x={-26} y={-12} width={52} height={20} />
          <text className="tf-handle-text" y={2} textAnchor="middle">
            {threshold.toFixed(2)}
          </text>
        </g>
      </svg>
      <label className="tf-slider">
        <span className="visually-hidden">Decision threshold</span>
        <input
          type="range"
          min={0.05}
          max={0.95}
          step={0.01}
          value={threshold}
          onChange={(e) => {
            touched.current = true;
            setThreshold(Number(e.target.value));
          }}
        />
      </label>
      <figcaption>
        <dl className="tf-stats">
          <div>
            <dt>Precision</dt>
            <dd>{stats.precision.toFixed(2)}</dd>
          </div>
          <div>
            <dt>Recall</dt>
            <dd>{stats.recall.toFixed(2)}</dd>
          </div>
          <div>
            <dt>Flagged</dt>
            <dd>
              {stats.flagged}
              <small>/{POINTS.length}</small>
            </dd>
          </div>
        </dl>
        <p>
          Synthetic scores from a binary classifier. Moving the threshold trades
          recall for precision — the kind of choice I try to make explicitly,
          not by default.
        </p>
      </figcaption>
    </figure>
  );
}
