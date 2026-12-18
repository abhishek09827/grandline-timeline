import { Sparkles, Users } from 'lucide-react';
import { useState } from 'react';
import { ALL_CREWS } from '../data/crewsData';
import { SignatureMoveEffect } from './SignatureMoveEffect';

function getCharacterMove(id: string): { animClass: string; moveName: string } {
  switch (id) {
    case 'luffy':
      return { animClass: 'char-anim-rubber', moveName: 'Gomu Gomu no Pistol!' };
    case 'zoro':
      return { animClass: 'char-anim-slash', moveName: 'Santoryu: Onigiri!' };
    case 'mihawk':
      return { animClass: 'char-anim-slash', moveName: 'Yoru: Black Blade Slash!' };
    case 'law':
      return { animClass: 'char-anim-slash', moveName: 'ROOM: Shambles!' };
    case 'sanji':
      return { animClass: 'char-anim-kick', moveName: 'Diable Jambe: Concassé!' };
    case 'ace':
      return { animClass: 'char-anim-kick', moveName: 'Hiken: Fire Fist!' };
    case 'kizaru':
      return { animClass: 'char-anim-kick', moveName: 'Yasakani no Magatama!' };
    case 'chopper':
      return { animClass: 'char-anim-hop', moveName: 'Monster Point Hop!' };
    case 'usopp':
      return { animClass: 'char-anim-hop', moveName: 'Hissatsu: Fire Bird Star!' };
    case 'buggy':
      return { animClass: 'char-anim-hop', moveName: 'Bara Bara Cannon!' };
    case 'bartolomeo':
      return { animClass: 'char-anim-hop', moveName: 'Bari Bari no Pistol!' };
    case 'franky':
      return { animClass: 'char-anim-super', moveName: 'SUUUPER Radical Beam!' };
    case 'garp':
      return { animClass: 'char-anim-super', moveName: 'Galaxy Impact!' };
    case 'kaido':
      return { animClass: 'char-anim-super', moveName: 'Raimei Hakke!' };
    case 'whitebeard':
      return { animClass: 'char-anim-super', moveName: 'Gura Gura Quake!' };
    case 'brook':
      return { animClass: 'char-anim-soul', moveName: 'Soul Solid: Hanauta!' };
    case 'moria':
      return { animClass: 'char-anim-soul', moveName: 'Brick Bat Shadow!' };
    case 'blackbeard':
      return { animClass: 'char-anim-soul', moveName: 'Yami Yami Black Hole!' };
    default:
      return { animClass: 'char-anim-poise', moveName: 'Signature Stance!' };
  }
}

interface CrewShowcaseProps {
  onJumpToEpisode: (epNum: number) => void;
}

export function CrewShowcase({ onJumpToEpisode }: CrewShowcaseProps) {
  const [selectedCrewId, setSelectedCrewId] = useState<string>(ALL_CREWS[0].id);
  const activeCrew =
    ALL_CREWS.find((c) => c.id === selectedCrewId) ?? ALL_CREWS[0];

  const [selectedCharId, setSelectedCharId] = useState<string>(
    activeCrew.characters[0].id
  );
  const [animTriggerCount, setAnimTriggerCount] = useState(0);

  const activeChar =
    activeCrew.characters.find((ch) => ch.id === selectedCharId) ??
    activeCrew.characters[0];

  const move = getCharacterMove(activeChar.id);

  const handleSelectCrew = (crewId: string) => {
    setSelectedCrewId(crewId);
    const crew = ALL_CREWS.find((c) => c.id === crewId);
    if (crew && crew.characters.length > 0) {
      setSelectedCharId(crew.characters[0].id);
      setAnimTriggerCount((n) => n + 1);
    }
  };

  const handleSelectChar = (charId: string) => {
    setSelectedCharId(charId);
    setAnimTriggerCount((n) => n + 1);
  };

  return (
    <section
      id="crews"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-2 space-y-5"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ocean-sky">
            <Users className="w-3.5 h-3.5 text-gold-bright" />
            <span>Crews &amp; Factions of the Grand Line</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
            {activeCrew.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            {activeCrew.subtitle} ·{' '}
            <span className="text-ocean-sky">Anime progression (not manga)</span>
          </p>
        </div>
      </div>

      {/* Crew / Faction Tabs with Real Drive Jolly Rogers */}
      <div className="flex flex-wrap gap-2">
        {ALL_CREWS.map((crew) => {
          const isActive = crew.id === activeCrew.id;
          return (
            <button
              key={crew.id}
              type="button"
              onClick={() => handleSelectCrew(crew.id)}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-ocean-panel border-gold-bright text-parchment gold-glow'
                  : 'bg-ocean-navy/85 border-ocean-border text-slate-300 hover:border-ocean-sky/60'
              }`}
            >
              <img
                src={crew.jollyRoger}
                alt={crew.name}
                className="w-5 h-5 object-contain"
                loading="lazy"
              />
              <span>{crew.name}</span>
              <span className="text-[10px] text-slate-400">
                ({crew.characters.length})
              </span>
            </button>
          );
        })}
      </div>

      {/* Prominent Animated Character Spotlight Stage */}
      <div className="rounded-2xl bg-gradient-to-r from-ocean-panel/95 via-ocean-navy/95 to-ocean-panel/95 border border-gold/40 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center shadow-xl overflow-hidden relative">
        <div className="md:col-span-4 flex items-center justify-center relative min-h-[170px] bg-ocean-deep/60 rounded-xl border border-ocean-border/80 overflow-hidden">
          <img
            src={activeCrew.jollyRoger}
            alt=""
            className="absolute w-28 h-28 object-contain opacity-15 pointer-events-none"
          />
          <img
            key={`${activeChar.id}-${animTriggerCount}`}
            src={activeChar.driveRender}
            alt={activeChar.name}
            className={`relative z-10 h-40 w-36 object-contain object-bottom drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)] ${move.animClass}`}
          />
          <SignatureMoveEffect
            characterId={activeChar.id}
            triggerKey={animTriggerCount}
          />
        </div>

        <div className="md:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-full bg-gold/20 border border-gold/60 text-xs font-bold text-gold-bright flex items-center gap-1.5 animate-stamp-slam" key={`move-${activeChar.id}-${animTriggerCount}`}>
              <Sparkles className="w-3.5 h-3.5" />
              {move.moveName}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-ocean-deep border border-ocean-border text-xs text-ocean-sky font-medium">
              {activeChar.role}
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold text-parchment">
            {activeChar.name}
          </h3>

          <p className="text-sm text-slate-200 italic">
            “{activeChar.quote}”
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onJumpToEpisode(activeChar.episode)}
              className="px-3.5 py-2 rounded-lg bg-ocean-deep hover:bg-ocean-border border border-ocean-sky/50 text-ocean-sky font-semibold text-xs cursor-pointer transition-colors"
            >
              Jump to First Appearance (EP {activeChar.episode})
            </button>
          </div>
        </div>
      </div>

      {/* Character Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {activeCrew.characters.map((member) => {
          const isSelected = member.id === activeChar.id;
          return (
            <button
              key={member.id}
              type="button"
              onClick={() => handleSelectChar(member.id)}
              className={`group rounded-xl border p-2.5 text-center transition-all duration-200 cursor-pointer flex flex-col items-center gap-2 ${
                isSelected
                  ? 'bg-ocean-panel border-gold-bright -translate-y-1 gold-glow'
                  : 'bg-ocean-navy/85 border-ocean-border hover:border-ocean-sky/60 hover:-translate-y-0.5'
              }`}
            >
              <div className="relative w-16 h-20 rounded-lg bg-gradient-to-b from-ocean-deep to-ocean-navy border border-ocean-border overflow-hidden flex items-end justify-center pt-1">
                <img
                  src={member.driveRender}
                  alt={member.name}
                  className="w-full h-full object-contain object-top group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="space-y-0.5 min-w-0 w-full">
                <div className="font-display text-xs font-bold text-parchment truncate">
                  {member.name}
                </div>
                <div className="text-[10px] text-ocean-sky truncate">
                  {member.role}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
