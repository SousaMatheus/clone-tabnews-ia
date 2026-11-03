'use client';

import { useState, useEffect } from 'react';

function calculateTime() {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = {};
  for (const p of formatter.formatToParts(now)) {
    parts[p.type] = p.value;
  }

  const brasiliaTime = `${parts.hour}:${parts.minute}:${parts.second}`;
  const targetTime = new Date(`${parts.year}-${parts.month}-${parts.day}T12:10:00-03:00`).getTime();
  const diffMs = targetTime - now.getTime();

  if (diffMs <= 0) {
    return {
      hours: '00',
      minutes: '00',
      seconds: '00',
      brasiliaTime,
      arrived: true,
      topHeight: 0,
      topY: 99,
      bottomHeight: 75,
      bottomY: 101,
      moundCy: 172,
      tempoTexto: '',
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n) => String(n).padStart(2, '0');

  let tempoTexto = `${seconds}s`;
  if (hours > 0) {
    tempoTexto = `${hours}h ${pad(minutes)}m ${pad(seconds)}s`;
  } else if (minutes > 0) {
    tempoTexto = `${minutes}m ${pad(seconds)}s`;
  }

  const maxWindowMs = 30 * 60 * 1000;
  const progress = Math.max(0, Math.min(1, 1 - (diffMs / maxWindowMs)));
  const maxSandHeight = 75;
  const topHeight = Math.max(8, (1 - progress) * maxSandHeight);
  const bottomHeight = Math.max(6, progress * maxSandHeight);

  return {
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    brasiliaTime,
    arrived: false,
    topHeight,
    topY: 24 + (maxSandHeight - topHeight),
    bottomHeight,
    bottomY: 176 - bottomHeight,
    moundCy: 176 - bottomHeight,
    tempoTexto,
  };
}

export default function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(calculateTime());
    const timer = setInterval(() => setData(calculateTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  const current = data || {
    hours: '00',
    minutes: '00',
    seconds: '00',
    brasiliaTime: '--:--:--',
    arrived: false,
    topHeight: 75,
    topY: 24,
    bottomHeight: 0,
    bottomY: 176,
    moundCy: 172,
    tempoTexto: '--',
  };

  return (
    <div className="container">
      <div className={`status-badge ${current.arrived ? 'arrived' : ''}`}>
        <span className="status-dot" />
        <span>{current.arrived ? 'Cheguei! (12h10)' : 'Ampulheta em andamento'}</span>
      </div>

      <div className="hourglass-wrapper">
        <svg className="hourglass-svg" width="140" height="200" viewBox="0 0 140 200">
          <defs>
            <linearGradient id="sandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>

            <linearGradient id="woodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="50%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>

            <clipPath id="topBulbClip">
              <path d="M 33 24 L 107 24 C 107 65 79 92 73 99 L 67 99 C 61 92 33 65 33 24 Z" />
            </clipPath>

            <clipPath id="bottomBulbClip">
              <path d="M 67 101 L 73 101 C 79 108 107 135 107 176 L 33 176 C 33 135 61 108 67 101 Z" />
            </clipPath>
          </defs>

          <rect x="20" y="12" width="100" height="12" rx="6" fill="url(#woodGrad)" stroke="#d97706" strokeWidth="1.5" />
          <rect x="26" y="24" width="88" height="3" fill="#f59e0b" opacity="0.4" />

          <rect x="20" y="176" width="100" height="12" rx="6" fill="url(#woodGrad)" stroke="#d97706" strokeWidth="1.5" />
          <rect x="26" y="173" width="88" height="3" fill="#f59e0b" opacity="0.4" />

          <rect x="24" y="24" width="6" height="152" rx="3" fill="url(#woodGrad)" />
          <rect x="110" y="24" width="6" height="152" rx="3" fill="url(#woodGrad)" />

          <path
            d="M 33 24 L 107 24 C 107 65 79 92 73 99 C 79 106 107 133 107 176 L 33 176 C 33 133 61 106 67 99 C 61 92 33 65 33 24 Z"
            fill="rgba(255, 255, 255, 0.05)"
            stroke="rgba(255, 255, 255, 0.35)"
            strokeWidth="2.5"
          />

          <g clipPath="url(#topBulbClip)">
            <rect x="30" y={current.topY} width="80" height={current.topHeight} fill="url(#sandGrad)" />
          </g>

          {!current.arrived && (
            <line
              className="sand-stream"
              x1="70"
              y1="99"
              x2="70"
              y2="173"
              stroke="#fbbf24"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="4,4"
            />
          )}

          <g clipPath="url(#bottomBulbClip)">
            <rect x="30" y={current.bottomY} width="80" height={current.bottomHeight} fill="url(#sandGrad)" />
            {!current.arrived && (
              <ellipse className="sand-glow" cx="70" cy={current.moundCy} rx="14" ry="4" fill="#fde047" />
            )}
          </g>

          <path d="M 38 32 C 38 60 55 84 63 94" stroke="rgba(255, 255, 255, 0.45)" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 38 168 C 38 140 55 116 63 106" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      <div className="arrival-phrase">
        {current.arrived ? (
          'Cheguei! Contador zerado às 12h10.'
        ) : (
          <>
            Falta <span className="time-highlight">{current.tempoTexto}</span> para eu chegar
          </>
        )}
      </div>

      <div className="timer-units">
        <div className="unit-card">
          <div className="unit-value">{current.hours}</div>
          <div className="unit-label">Horas</div>
        </div>
        <div className="unit-divider">:</div>
        <div className="unit-card">
          <div className="unit-value">{current.minutes}</div>
          <div className="unit-label">Minutos</div>
        </div>
        <div className="unit-divider">:</div>
        <div className="unit-card">
          <div className="unit-value">{current.seconds}</div>
          <div className="unit-label">Segundos</div>
        </div>
      </div>

      <div className="info-box">
        <div className="info-row">
          <span>Chegada prevista:</span>
          <span>12h10 (Horário de Brasília)</span>
        </div>
        <div className="info-row">
          <span>Agora em Brasília:</span>
          <span>{current.brasiliaTime}</span>
        </div>
      </div>
    </div>
  );
}
