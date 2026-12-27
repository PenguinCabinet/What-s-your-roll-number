'use client';

import { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import { calculateRanks } from '../lib/rank.js';

const percent = new Intl.NumberFormat('ja', { style: 'percent', maximumFractionDigits: 2 });

function DistributionChart({ rows, cumulative = false }) {
  const canvas = useRef(null);
  const title = cumulative ? '累積分布：その番号以下になる確率' : '確率質量分布：その番号になる確率';

  useEffect(() => {
    const chart = new Chart(canvas.current, {
      type: cumulative ? 'line' : 'bar',
      data: {
        labels: rows.map(({ rank }) => `${rank}番`),
        datasets: [{
          data: rows.map((row) => cumulative ? row.cumulative : row.mass),
          backgroundColor: cumulative ? '#087f5b' : '#0d6efd',
          borderColor: '#087f5b',
          pointRadius: 0,
          stepped: cumulative,
        }],
      },
      options: {
        maintainAspectRatio: false,
        interaction: { intersect: false, mode: 'index' },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ({ raw }) => percent.format(raw) } },
        },
        scales: {
          x: { ticks: { maxTicksLimit: 12 } },
          y: {
            beginAtZero: true,
            max: cumulative ? 1 : undefined,
            ticks: { callback: (value) => percent.format(value) },
          },
        },
      },
    });
    return () => chart.destroy();
  }, [rows, cumulative]);

  return (
    <section className="card card-body mb-3">
      <h2 className="h5">{title}</h2>
      <div style={{ height: '17rem' }}><canvas ref={canvas} role="img" aria-label={title} /></div>
    </section>
  );
}

export default function Predictor({ lastNames, firstNames }) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  function calculate(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const last = form.get('last').trim().normalize('NFC');
    const first = form.get('first').trim().normalize('NFC');
    const hiragana = /^[ぁ-ゖゝゞー]+$/u;
    try {
      if (!hiragana.test(last) || !hiragana.test(first)) {
        throw new Error('名字と名の読みをひらがなで入力してください。');
      }
      setRows(calculateRanks(last, first, Number(form.get('size')), lastNames, firstNames));
      setError('');
    } catch (failure) {
      setRows(null);
      setError(failure.message);
    }
  }

  const likeliest = rows?.reduce((best, row) => row.mass > best.mass ? row : best);

  return (
    <>
      <form className="card card-body mb-4" onSubmit={calculate} noValidate>
        <div className="row g-3">
          <div className="col-sm">
            <label className="form-label" htmlFor="last">名字（ひらがな）</label>
            <input className="form-control" id="last" name="last" placeholder="さとう" required />
          </div>
          <div className="col-sm">
            <label className="form-label" htmlFor="first">名（ひらがな）</label>
            <input className="form-control" id="first" name="first" placeholder="はなこ" required />
          </div>
          <div className="col-sm">
            <label className="form-label" htmlFor="size">クラス人数（自分を含む）</label>
            <input className="form-control" id="size" name="size" type="number" min="1" max="1000" defaultValue="40" required />
          </div>
        </div>
        <div className="mt-3"><button className="btn btn-primary" type="submit">計算する</button></div>
        {error && <p className="text-danger mt-3 mb-0" role="alert">{error}</p>}
      </form>
      {rows && (
        <>
          <p className="alert alert-primary" role="status">
            最も可能性が高い番号：<strong>{likeliest.rank}番</strong>（{percent.format(likeliest.mass)}）
          </p>
          <DistributionChart rows={rows} />
          <DistributionChart rows={rows} cumulative />
          <details className="card card-body">
            <summary>確率を表で見る</summary>
            <table className="table table-sm mt-2">
              <thead><tr><th scope="col">番号</th><th scope="col">確率</th><th scope="col">累積確率</th></tr></thead>
              <tbody>{rows.map(({ rank, mass, cumulative }) => (
                <tr key={rank}><th scope="row">{rank}番</th><td>{percent.format(mass)}</td><td>{percent.format(cumulative)}</td></tr>
              ))}</tbody>
            </table>
          </details>
        </>
      )}
    </>
  );
}
