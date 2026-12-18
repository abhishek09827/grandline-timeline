interface SignatureMoveEffectProps {
  characterId: string;
  triggerKey: number;
}

export function SignatureMoveEffect({
  characterId,
  triggerKey,
}: SignatureMoveEffectProps) {
  if (triggerKey === 0) return null;

  if (characterId === 'zoro' || characterId === 'mihawk' || characterId === 'law') {
    const color = characterId === 'law' ? 'var(--info)' : 'var(--gold)';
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
          strokeWidth="5"
          strokeLinecap="round"
          className="vfx-slash-path"
        />
        <path
          d="M15 95 Q120 85 228 68"
          stroke="var(--text)"
          strokeWidth="3"
          strokeLinecap="round"
          className="vfx-slash-path"
          style={{ animationDelay: '70ms' }}
        />
        <path
          d="M30 45 Q125 95 215 150"
          stroke={color}
          strokeWidth="4.5"
          strokeLinecap="round"
          className="vfx-slash-path"
          style={{ animationDelay: '130ms' }}
        />
      </svg>
    );
  }

  if (characterId === 'luffy' || characterId === 'garp' || characterId === 'whitebeard') {
    return (
      <div
        key={`vfx-${characterId}-${triggerKey}`}
        className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center overflow-hidden"
      >
        <div
          className="w-24 h-24 rounded-full border-4 animate-shockwave"
          style={{ borderColor: 'var(--gold)' }}
        />
        <svg viewBox="0 0 240 180" className="absolute inset-0 w-full h-full" fill="none">
          <g className="vfx-punch">
            <rect x="60" y="82" width="110" height="16" rx="8" fill="var(--gold)" opacity="0.85" />
            <circle cx="176" cy="90" r="18" fill="var(--gold)" stroke="var(--text)" strokeWidth="3" />
          </g>
        </svg>
      </div>
    );
  }

  if (characterId === 'franky' || characterId === 'kaido' || characterId === 'enel' || characterId === 'kizaru') {
    const beamColor =
      characterId === 'kizaru' || characterId === 'enel'
        ? 'var(--gold)'
        : 'var(--info)';
    return (
      <div
        key={`vfx-${characterId}-${triggerKey}`}
        className="absolute inset-0 pointer-events-none z-20 flex items-center"
      >
        <div
          className="w-full h-7 vfx-beam blur-[1px]"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${beamColor} 35%, var(--text) 70%, ${beamColor} 100%)`,
          }}
        />
      </div>
    );
  }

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
          fill="var(--gold)"
          opacity="0.7"
          className="vfx-flame"
        />
        <path
          d="M125 160 C115 120 155 100 145 65 C175 90 180 125 160 160 Z"
          fill="var(--text)"
          opacity="0.6"
          className="vfx-flame"
          style={{ animationDelay: '90ms' }}
        />
      </svg>
    );
  }

  return (
    <svg
      key={`vfx-${characterId}-${triggerKey}`}
      viewBox="0 0 240 180"
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
      fill="none"
    >
      <circle cx="70" cy="120" r="6" fill="var(--info)" className="vfx-petal" />
      <circle cx="120" cy="135" r="8" fill="var(--gold)" className="vfx-petal" style={{ animationDelay: '80ms' }} />
      <circle cx="165" cy="115" r="6" fill="var(--info)" className="vfx-petal" style={{ animationDelay: '150ms' }} />
      <circle cx="95" cy="95" r="5" fill="var(--text)" className="vfx-petal" style={{ animationDelay: '200ms' }} />
    </svg>
  );
}
