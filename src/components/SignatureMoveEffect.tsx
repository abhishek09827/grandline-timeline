interface SignatureMoveEffectProps {
  characterId: string;
  triggerKey: number;
}

export function SignatureMoveEffect({
  characterId,
  triggerKey,
}: SignatureMoveEffectProps) {
  if (triggerKey === 0) return null;

  // 1. Sword / Slash Characters
  if (characterId === 'zoro' || characterId === 'mihawk' || characterId === 'law') {
    const color =
      characterId === 'law'
        ? 'var(--info)'
        : characterId === 'mihawk'
          ? 'var(--primary)'
          : 'var(--success)';
    return (
      <svg
        key={`vfx-${characterId}-${triggerKey}`}
        viewBox="0 0 240 180"
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        fill="none"
      >
        <path
          d="M20 140 Q120 75 225 25"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          className="vfx-slash-path"
        />
        <path
          d="M15 95 Q120 85 228 68"
          stroke="#ffffff"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="vfx-slash-path"
          style={{ animationDelay: '70ms' }}
        />
        <path
          d="M30 45 Q125 95 215 150"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          className="vfx-slash-path"
          style={{ animationDelay: '130ms' }}
        />
      </svg>
    );
  }

  // 2. Rubber Punch / Shockwave Characters
  if (characterId === 'luffy' || characterId === 'garp' || characterId === 'whitebeard') {
    return (
      <div
        key={`vfx-${characterId}-${triggerKey}`}
        className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center overflow-hidden"
      >
        <div className="w-24 h-24 rounded-full border-4 border-gold-bright/90 animate-shockwave" />
        <svg viewBox="0 0 240 180" className="absolute inset-0 w-full h-full" fill="none">
          <g className="vfx-punch">
            <rect x="60" y="82" width="110" height="16" rx="8" fill="#fbbf24" opacity="0.85" />
            <circle cx="176" cy="90" r="18" fill="#ef4444" stroke="#ffd15c" strokeWidth="4" />
          </g>
        </svg>
      </div>
    );
  }

  // 3. Beam / Lightning Characters
  if (characterId === 'franky' || characterId === 'kaido' || characterId === 'enel' || characterId === 'kizaru') {
    const beamColor =
      characterId === 'kaido'
        ? 'var(--primary)'
        : characterId === 'kizaru' || characterId === 'enel'
          ? 'var(--gold)'
          : 'var(--info)';
    return (
      <div
        key={`vfx-${characterId}-${triggerKey}`}
        className="absolute inset-0 pointer-events-none z-20 flex items-center"
      >
        <div
          className="w-full h-8 vfx-beam blur-[1px]"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${beamColor} 35%, #ffffff 70%, ${beamColor} 100%)`,
          }}
        />
      </div>
    );
  }

  // 4. Fire / Flame Characters
  if (characterId === 'sanji' || characterId === 'ace') {
    return (
      <svg
        key={`vfx-${characterId}-${triggerKey}`}
        viewBox="0 0 240 180"
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        fill="none"
      >
        <path
          d="M90 155 C75 110 115 95 105 55 C135 80 150 115 135 155 Z"
          fill="#f97316"
          opacity="0.75"
          className="vfx-flame"
        />
        <path
          d="M125 160 C115 120 155 100 145 65 C175 90 180 125 160 160 Z"
          fill="#facc15"
          opacity="0.8"
          className="vfx-flame"
          style={{ animationDelay: '90ms' }}
        />
      </svg>
    );
  }

  // 5. Petals / Soul / Ocean Burst for Everyone Else
  const accent =
    characterId === 'brook' || characterId === 'moria' || characterId === 'blackbeard'
      ? 'var(--primary)'
      : characterId === 'chopper' || characterId === 'robin'
        ? 'var(--primary)'
        : 'var(--info)';

  return (
    <svg
      key={`vfx-${characterId}-${triggerKey}`}
      viewBox="0 0 240 180"
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
      fill="none"
    >
      <circle cx="70" cy="120" r="7" fill={accent} className="vfx-petal" />
      <circle cx="120" cy="135" r="9" fill="#ffd15c" className="vfx-petal" style={{ animationDelay: '80ms' }} />
      <circle cx="165" cy="115" r="6" fill={accent} className="vfx-petal" style={{ animationDelay: '150ms' }} />
      <circle cx="95" cy="95" r="5" fill="#ffffff" className="vfx-petal" style={{ animationDelay: '200ms' }} />
    </svg>
  );
}
