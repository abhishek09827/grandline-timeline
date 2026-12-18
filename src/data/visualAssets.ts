export interface CrewMember {
  id: string;
  name: string;
  role: string;
  joinEpisode: number;
  joinArcId: string;
  quote: string;
  driveRender: string;
  crestVector: string;
  accentColor: string;
}

export const STRAW_HAT_CREW: CrewMember[] = [
  {
    id: 'luffy',
    name: 'Monkey D. Luffy',
    role: 'Captain',
    joinEpisode: 1,
    joinArcId: 'romance-dawn',
    quote: "I'm gonna be King of the Pirates!",
    driveRender: 'assets/drive/characters/luffy.png',
    crestVector: 'assets/vectors/characters/luffy-straw-hat-mark.svg',
    accentColor: '#ef4444',
  },
  {
    id: 'zoro',
    name: 'Roronoa Zoro',
    role: 'Swordsman',
    joinEpisode: 2,
    joinArcId: 'romance-dawn',
    quote: 'Nothing happened.',
    driveRender: 'assets/drive/characters/zoro.png',
    crestVector: 'assets/vectors/characters/zoro-three-swords-crest.svg',
    accentColor: '#22c55e',
  },
  {
    id: 'nami',
    name: 'Nami',
    role: 'Navigator',
    joinEpisode: 44,
    joinArcId: 'arlong-park',
    quote: "Let's chart the whole world!",
    driveRender: 'assets/drive/characters/nami.png',
    crestVector: 'assets/vectors/characters/nami-tangerine-log-crest.svg',
    accentColor: '#f97316',
  },
  {
    id: 'usopp',
    name: 'Usopp',
    role: 'Sniper',
    joinEpisode: 17,
    joinArcId: 'syrup-village',
    quote: 'I have 8,000 followers behind me!',
    driveRender: 'assets/drive/characters/usopp.png',
    crestVector: 'assets/vectors/characters/usopp-slingshot-star.svg',
    accentColor: '#eab308',
  },
  {
    id: 'sanji',
    name: 'Sanji',
    role: 'Cook',
    joinEpisode: 30,
    joinArcId: 'baratie',
    quote: 'All Blue is out there waiting!',
    driveRender: 'assets/drive/characters/sanji.png',
    crestVector: 'assets/vectors/characters/sanji-diable-curl-crest.svg',
    accentColor: '#38bdf8',
  },
  {
    id: 'chopper',
    name: 'Tony Tony Chopper',
    role: 'Doctor',
    joinEpisode: 91,
    joinArcId: 'drum-island',
    quote: "Calling me cute doesn't make me happy, you bastard!",
    driveRender: 'assets/drive/characters/chopper.png',
    crestVector: 'assets/vectors/characters/chopper-antler-sakura.svg',
    accentColor: '#ec4899',
  },
  {
    id: 'robin',
    name: 'Nico Robin',
    role: 'Archaeologist',
    joinEpisode: 130,
    joinArcId: 'alabasta-arc',
    quote: 'I want to live!',
    driveRender: 'assets/drive/characters/robin.png',
    crestVector: 'assets/vectors/characters/robin-poneglyph-eye.svg',
    accentColor: '#a855f7',
  },
  {
    id: 'franky',
    name: 'Franky',
    role: 'Shipwright',
    joinEpisode: 322,
    joinArcId: 'post-enies-lobby',
    quote: 'SUUUPER!!',
    driveRender: 'assets/drive/characters/franky.png',
    crestVector: 'assets/vectors/characters/franky-star-gear.svg',
    accentColor: '#06b6d4',
  },
  {
    id: 'brook',
    name: 'Brook',
    role: 'Musician',
    joinEpisode: 381,
    joinArcId: 'thriller-bark-arc',
    quote: 'Yohohoho! May I see your panties?',
    driveRender: 'assets/drive/characters/brook.png',
    crestVector: 'assets/vectors/characters/brook-soul-clef.svg',
    accentColor: '#cbd5e1',
  },
  {
    id: 'jinbe',
    name: 'Jinbe',
    role: 'Helmsman',
    joinEpisode: 982,
    joinArcId: 'wano-act-3',
    quote: 'Helmsman of the Future Pirate King!',
    driveRender: 'assets/drive/characters/jinbe.png',
    crestVector: 'assets/vectors/characters/jinbe-sun-pirate-crest.svg',
    accentColor: '#0ea5e9',
  },
];

export const SAGA_DRIVE_VISUALS: Record<
  string,
  { cover: string; character: string; characterName: string; jolly: string }
> = {
  'east-blue': {
    cover: 'assets/images/arcs/01-romance-dawn.png',
    character: 'assets/drive/characters/shanks.png',
    characterName: 'Shanks',
    jolly: 'assets/drive/jolly-rogers/straw-hat-pirates.png',
  },
  alabasta: {
    cover: 'assets/images/arcs/07-alabasta.png',
    character: 'assets/drive/characters/crocodile.png',
    characterName: 'Sir Crocodile',
    jolly: 'assets/drive/jolly-rogers/baroque-works.png',
  },
  'sky-island': {
    cover: 'assets/images/arcs/08-skypiea.png',
    character: 'assets/drive/characters/enel.png',
    characterName: 'Enel',
    jolly: 'assets/drive/jolly-rogers/roger-pirates.png',
  },
  'water-7': {
    cover: 'assets/images/arcs/10-enies-lobby.png',
    character: 'assets/drive/characters/lucci.png',
    characterName: 'Rob Lucci',
    jolly: 'assets/drive/jolly-rogers/world-government.png',
  },
  'thriller-bark': {
    cover: 'assets/images/arcs/10-enies-lobby.png',
    character: 'assets/drive/characters/moria.png',
    characterName: 'Gecko Moria',
    jolly: 'assets/drive/jolly-rogers/thriller-bark.png',
  },
  'summit-war': {
    cover: 'assets/images/arcs/12-marineford.png',
    character: 'assets/drive/characters/ace.png',
    characterName: 'Portgas D. Ace',
    jolly: 'assets/drive/jolly-rogers/whitebeard-pirates.png',
  },
  'fish-man-island': {
    cover: 'assets/images/arcs/12-marineford.png',
    character: 'assets/drive/characters/shirahoshi.png',
    characterName: 'Shirahoshi',
    jolly: 'assets/drive/jolly-rogers/sun-pirates.png',
  },
  dressrosa: {
    cover: 'assets/images/arcs/14-dressrosa.png',
    character: 'assets/drive/characters/doflamingo.png',
    characterName: 'Donquixote Doflamingo',
    jolly: 'assets/drive/jolly-rogers/donquixote-family.png',
  },
  'whole-cake-island': {
    cover: 'assets/images/arcs/15-whole-cake-island.png',
    character: 'assets/drive/characters/katakuri.png',
    characterName: 'Charlotte Katakuri',
    jolly: 'assets/drive/jolly-rogers/big-mom-pirates.png',
  },
  'wano-country': {
    cover: 'assets/images/arcs/16-wano-country.png',
    character: 'assets/drive/characters/kaido.png',
    characterName: 'Kaido',
    jolly: 'assets/drive/jolly-rogers/beasts-pirates.png',
  },
  'final-saga': {
    cover: 'assets/images/arcs/17-egghead.png',
    character: 'assets/drive/characters/kuma.png',
    characterName: 'Bartholomew Kuma',
    jolly: 'assets/drive/jolly-rogers/bonney-pirates.png',
  },
};

export const ARC_ARTWORK_IMAGES: Record<string, string> = {
  'romance-dawn': 'assets/images/arcs/01-romance-dawn.png',
  'alabasta-arc': 'assets/images/arcs/07-alabasta.png',
  skypiea: 'assets/images/arcs/08-skypiea.png',
  'water-7-arc': 'assets/images/arcs/10-enies-lobby.png',
  'enies-lobby': 'assets/images/arcs/10-enies-lobby.png',
  marineford: 'assets/images/arcs/12-marineford.png',
  'dressrosa-arc': 'assets/images/arcs/14-dressrosa.png',
  'whole-cake-island-arc': 'assets/images/arcs/15-whole-cake-island.png',
  'wano-act-1': 'assets/images/arcs/16-wano-country.png',
  'wano-act-2': 'assets/images/arcs/16-wano-country.png',
  'wano-act-3': 'assets/images/arcs/16-wano-country.png',
  'egghead-island': 'assets/images/arcs/17-egghead.png',
};

export const ARC_JOLLY_ROGERS: Record<string, { img: string; label: string }> = {
  'romance-dawn': { img: 'assets/drive/jolly-rogers/alvida-pirates.png', label: 'Alvida Pirates' },
  'orange-town': { img: 'assets/drive/jolly-rogers/buggy-pirates.png', label: 'Buggy Pirates' },
  'syrup-village': { img: 'assets/drive/jolly-rogers/black-cat-pirates.png', label: 'Black Cat Pirates' },
  baratie: { img: 'assets/drive/jolly-rogers/don-krieg-armada.png', label: 'Krieg Pirates' },
  'arlong-park': { img: 'assets/drive/jolly-rogers/arlong-pirates.png', label: 'Arlong Pirates' },
  loguetown: { img: 'assets/drive/jolly-rogers/marines.png', label: 'Marines' },
  'whisky-peak': { img: 'assets/drive/jolly-rogers/baroque-works.png', label: 'Baroque Works' },
  'alabasta-arc': { img: 'assets/drive/jolly-rogers/alabasta.png', label: 'Kingdom of Alabasta' },
  jaya: { img: 'assets/drive/jolly-rogers/blackbeard-pirates.png', label: 'Blackbeard Pirates' },
  skypiea: { img: 'assets/drive/jolly-rogers/roger-pirates.png', label: 'Roger Pirates' },
  'g-8': { img: 'assets/drive/jolly-rogers/marines.png', label: 'Marines' },
  'enies-lobby': { img: 'assets/drive/jolly-rogers/world-government.png', label: 'World Government' },
  'post-enies-lobby': { img: 'assets/drive/jolly-rogers/straw-hat-pirates.png', label: 'Straw Hat Pirates' },
  'thriller-bark-arc': { img: 'assets/drive/jolly-rogers/thriller-bark.png', label: 'Thriller Bark' },
  'amazon-lily': { img: 'assets/drive/jolly-rogers/kuja-pirates.png', label: 'Kuja Pirates' },
  marineford: { img: 'assets/drive/jolly-rogers/whitebeard-pirates.png', label: 'Whitebeard Pirates' },
  'fish-man-island-arc': { img: 'assets/drive/jolly-rogers/sun-pirates.png', label: 'Sun Pirates' },
  'punk-hazard': { img: 'assets/drive/jolly-rogers/heart-pirates.png', label: 'Heart Pirates' },
  'dressrosa-arc': { img: 'assets/drive/jolly-rogers/donquixote-family.png', label: 'Donquixote Family' },
  'whole-cake-island-arc': { img: 'assets/drive/jolly-rogers/big-mom-pirates.png', label: 'Big Mom Pirates' },
  'wano-act-3': { img: 'assets/drive/jolly-rogers/beasts-pirates.png', label: 'Beasts Pirates' },
  'egghead-island': { img: 'assets/drive/jolly-rogers/bonney-pirates.png', label: 'Bonney Pirates' },
};

export const ARC_CHARACTER_RENDERS: Record<string, { img: string; name: string }> = {
  'romance-dawn': { img: 'assets/drive/characters/luffy.png', name: 'Monkey D. Luffy' },
  'orange-town': { img: 'assets/drive/characters/buggy.png', name: 'Buggy' },
  'syrup-village': { img: 'assets/drive/characters/usopp.png', name: 'Usopp' },
  baratie: { img: 'assets/drive/characters/sanji.png', name: 'Sanji' },
  'arlong-park': { img: 'assets/drive/characters/arlong.png', name: 'Arlong' },
  'reverse-mountain': { img: 'assets/drive/characters/laboon.png', name: 'Laboon' },
  'whisky-peak': { img: 'assets/drive/characters/vivi.png', name: 'Nefertari Vivi' },
  'drum-island': { img: 'assets/drive/characters/chopper.png', name: 'Tony Tony Chopper' },
  'alabasta-arc': { img: 'assets/drive/characters/crocodile.png', name: 'Sir Crocodile' },
  skypiea: { img: 'assets/drive/characters/enel.png', name: 'Enel' },
  'water-7-arc': { img: 'assets/drive/characters/franky.png', name: 'Franky' },
  'enies-lobby': { img: 'assets/drive/characters/lucci.png', name: 'Rob Lucci' },
  'post-enies-lobby': { img: 'assets/drive/characters/shanks.png', name: 'Shanks' },
  'thriller-bark-arc': { img: 'assets/drive/characters/moria.png', name: 'Gecko Moria' },
  'sabaody-archipelago': { img: 'assets/drive/characters/kuma.png', name: 'Bartholomew Kuma' },
  'impel-down': { img: 'assets/drive/characters/jinbe.png', name: 'Jinbe' },
  marineford: { img: 'assets/drive/characters/whitebeard.png', name: 'Whitebeard' },
  'post-war': { img: 'assets/drive/characters/ace.png', name: 'Portgas D. Ace' },
  'fish-man-island-arc': { img: 'assets/drive/characters/shirahoshi.png', name: 'Shirahoshi' },
  'dressrosa-arc': { img: 'assets/drive/characters/doflamingo.png', name: 'Doflamingo' },
  'whole-cake-island-arc': { img: 'assets/drive/characters/katakuri.png', name: 'Charlotte Katakuri' },
  'wano-act-1': { img: 'assets/drive/characters/hawkins.png', name: 'Basil Hawkins' },
  'wano-act-3': { img: 'assets/drive/characters/kaido.png', name: 'Kaido' },
  'egghead-island': { img: 'assets/drive/characters/kuma.png', name: 'Bartholomew Kuma' },
};

const CHARACTER_KEYWORD_MAP: { match: string; img: string; name: string }[] = [
  { match: 'kaido', img: 'assets/drive/characters/kaido.png', name: 'Kaido' },
  { match: 'yamato', img: 'assets/drive/characters/yamato.png', name: 'Yamato' },
  { match: 'katakuri', img: 'assets/drive/characters/katakuri.png', name: 'Charlotte Katakuri' },
  { match: 'big mom', img: 'assets/drive/characters/big-mom.png', name: 'Big Mom' },
  { match: 'linlin', img: 'assets/drive/characters/big-mom.png', name: 'Big Mom' },
  { match: 'doflamingo', img: 'assets/drive/characters/doflamingo.png', name: 'Doflamingo' },
  { match: 'law', img: 'assets/drive/characters/law.png', name: 'Trafalgar Law' },
  { match: 'shirahoshi', img: 'assets/drive/characters/shirahoshi.png', name: 'Shirahoshi' },
  { match: '/ace', img: 'assets/drive/characters/ace.png', name: 'Portgas D. Ace' },
  { match: 'ace', img: 'assets/drive/characters/ace.png', name: 'Portgas D. Ace' },
  { match: 'whitebeard', img: 'assets/drive/characters/whitebeard.png', name: 'Whitebeard' },
  { match: 'newgate', img: 'assets/drive/characters/whitebeard.png', name: 'Whitebeard' },
  { match: 'blackbeard', img: 'assets/drive/characters/blackbeard.png', name: 'Blackbeard' },
  { match: 'teach', img: 'assets/drive/characters/blackbeard.png', name: 'Blackbeard' },
  { match: 'shanks', img: 'assets/drive/characters/shanks.png', name: 'Shanks' },
  { match: 'roger', img: 'assets/drive/characters/roger.png', name: 'Gol D. Roger' },
  { match: 'rayleigh', img: 'assets/drive/characters/rayleigh.png', name: 'Silvers Rayleigh' },
  { match: 'hancock', img: 'assets/drive/characters/hancock.png', name: 'Boa Hancock' },
  { match: 'kuma', img: 'assets/drive/characters/kuma.png', name: 'Bartholomew Kuma' },
  { match: 'kizaru', img: 'assets/drive/characters/kizaru.png', name: 'Admiral Kizaru' },
  { match: 'garp', img: 'assets/drive/characters/garp.png', name: 'Monkey D. Garp' },
  { match: 'smoker', img: 'assets/drive/characters/smoker.png', name: 'Smoker' },
  { match: 'koby', img: 'assets/drive/characters/koby.png', name: 'Koby' },
  { match: 'lucci', img: 'assets/drive/characters/lucci.png', name: 'Rob Lucci' },
  { match: 'moria', img: 'assets/drive/characters/moria.png', name: 'Gecko Moria' },
  { match: 'enel', img: 'assets/drive/characters/enel.png', name: 'Enel' },
  { match: 'crocodile', img: 'assets/drive/characters/crocodile.png', name: 'Sir Crocodile' },
  { match: 'vivi', img: 'assets/drive/characters/vivi.png', name: 'Nefertari Vivi' },
  { match: 'mihawk', img: 'assets/drive/characters/mihawk.png', name: 'Dracule Mihawk' },
  { match: 'arlong', img: 'assets/drive/characters/arlong.png', name: 'Arlong' },
  { match: 'buggy', img: 'assets/drive/characters/buggy.png', name: 'Buggy' },
  { match: 'alvida', img: 'assets/drive/characters/alvida.png', name: 'Alvida' },
  { match: 'bartolomeo', img: 'assets/drive/characters/bartolomeo.png', name: 'Bartolomeo' },
  { match: 'hawkins', img: 'assets/drive/characters/hawkins.png', name: 'Basil Hawkins' },
  { match: 'laboon', img: 'assets/drive/characters/laboon.png', name: 'Laboon' },
  { match: 'jinbe', img: 'assets/drive/characters/jinbe.png', name: 'Jinbe' },
  { match: 'brook', img: 'assets/drive/characters/brook.png', name: 'Brook' },
  { match: 'franky', img: 'assets/drive/characters/franky.png', name: 'Franky' },
  { match: 'robin', img: 'assets/drive/characters/robin.png', name: 'Nico Robin' },
  { match: 'chopper', img: 'assets/drive/characters/chopper.png', name: 'Tony Tony Chopper' },
  { match: 'sanji', img: 'assets/drive/characters/sanji.png', name: 'Sanji' },
  { match: 'usopp', img: 'assets/drive/characters/usopp.png', name: 'Usopp' },
  { match: 'nami', img: 'assets/drive/characters/nami.png', name: 'Nami' },
  { match: 'zoro', img: 'assets/drive/characters/zoro.png', name: 'Roronoa Zoro' },
  { match: 'luffy', img: 'assets/drive/characters/luffy.png', name: 'Monkey D. Luffy' },
];

export function resolveCharacterRender(
  names: string[] = [],
  arcId?: string,
  sagaId?: string
): { img: string; name: string } {
  for (const raw of names) {
    const lower = raw.toLowerCase();
    const hit = CHARACTER_KEYWORD_MAP.find((entry) => lower.includes(entry.match));
    if (hit) return { img: hit.img, name: hit.name };
  }
  if (arcId && ARC_CHARACTER_RENDERS[arcId]) {
    return ARC_CHARACTER_RENDERS[arcId];
  }
  if (sagaId && SAGA_DRIVE_VISUALS[sagaId]) {
    return {
      img: SAGA_DRIVE_VISUALS[sagaId].character,
      name: SAGA_DRIVE_VISUALS[sagaId].characterName,
    };
  }
  return { img: 'assets/drive/characters/luffy.png', name: 'Monkey D. Luffy' };
}

export function getBountyRank(watchedCount: number): {
  title: string;
  bounty: string;
  nextMilestone: string;
  tierStart: number;
  tierTarget: number;
  tierLabel: string;
} {
  if (watchedCount >= 1000) {
    return {
      title: 'Emperor of the Sea',
      bounty: '3,000,000,000',
      nextMilestone: 'Laugh Tale Awaits!',
      tierStart: 1000,
      tierTarget: 1122,
      tierLabel: `${watchedCount}/1122 eps`,
    };
  }
  if (watchedCount >= 750) {
    return {
      title: 'Fifth Emperor Candidate',
      bounty: '1,500,000,000',
      nextMilestone: '1,000 eps for Yonko',
      tierStart: 750,
      tierTarget: 1000,
      tierLabel: `${watchedCount}/1000 eps`,
    };
  }
  if (watchedCount >= 500) {
    return {
      title: 'New World Supernova',
      bounty: '500,000,000',
      nextMilestone: '750 eps for Emperor',
      tierStart: 500,
      tierTarget: 750,
      tierLabel: `${watchedCount}/750 eps`,
    };
  }
  if (watchedCount >= 250) {
    return {
      title: 'Worst Generation',
      bounty: '300,000,000',
      nextMilestone: '500 eps for New World',
      tierStart: 250,
      tierTarget: 500,
      tierLabel: `${watchedCount}/500 eps`,
    };
  }
  if (watchedCount >= 100) {
    return {
      title: 'Grand Line Rising Star',
      bounty: '100,000,000',
      nextMilestone: '250 eps for Worst Gen',
      tierStart: 100,
      tierTarget: 250,
      tierLabel: `${watchedCount}/250 eps`,
    };
  }
  if (watchedCount >= 30) {
    return {
      title: 'East Blue Bounty',
      bounty: '30,000,000',
      nextMilestone: '100 eps for Supernova',
      tierStart: 30,
      tierTarget: 100,
      tierLabel: `${watchedCount}/100 eps`,
    };
  }
  return {
    title: 'Foosha Village Rookie',
    bounty: '0',
    nextMilestone: '1st Bounty at 30 eps',
    tierStart: 0,
    tierTarget: 30,
    tierLabel: `${watchedCount}/30 eps`,
  };
}
