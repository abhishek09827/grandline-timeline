export interface FactionCharacter {
  id: string;
  name: string;
  role: string;
  episode: number;
  quote: string;
  driveRender: string;
}

export interface CrewFaction {
  id: string;
  name: string;
  subtitle: string;
  jollyRoger: string;
  accentColor: string;
  characters: FactionCharacter[];
}

export const ALL_CREWS: CrewFaction[] = [
  {
    id: 'straw-hats',
    name: 'Straw Hat Pirates',
    subtitle: 'Emperor Monkey D. Luffy’s Crew · Thousand Sunny',
    jollyRoger: 'assets/drive/jolly-rogers/straw-hat-pirates.png',
    accentColor: '#ef4444',
    characters: [
      { id: 'luffy', name: 'Monkey D. Luffy', role: 'Captain', episode: 1, quote: "I'm gonna be King of the Pirates!", driveRender: 'assets/drive/characters/luffy.png' },
      { id: 'zoro', name: 'Roronoa Zoro', role: 'Swordsman', episode: 2, quote: 'Nothing happened.', driveRender: 'assets/drive/characters/zoro.png' },
      { id: 'nami', name: 'Nami', role: 'Navigator', episode: 44, quote: "Let's chart the whole world!", driveRender: 'assets/drive/characters/nami.png' },
      { id: 'usopp', name: 'Usopp', role: 'Sniper', episode: 17, quote: 'I have 8,000 followers behind me!', driveRender: 'assets/drive/characters/usopp.png' },
      { id: 'sanji', name: 'Sanji', role: 'Cook', episode: 30, quote: 'All Blue is out there waiting!', driveRender: 'assets/drive/characters/sanji.png' },
      { id: 'chopper', name: 'Tony Tony Chopper', role: 'Doctor', episode: 91, quote: "Calling me cute doesn't make me happy!", driveRender: 'assets/drive/characters/chopper.png' },
      { id: 'robin', name: 'Nico Robin', role: 'Archaeologist', episode: 130, quote: 'I want to live!', driveRender: 'assets/drive/characters/robin.png' },
      { id: 'franky', name: 'Franky', role: 'Shipwright', episode: 322, quote: 'SUUUPER!!', driveRender: 'assets/drive/characters/franky.png' },
      { id: 'brook', name: 'Brook', role: 'Musician', episode: 381, quote: 'Yohohoho!', driveRender: 'assets/drive/characters/brook.png' },
      { id: 'jinbe', name: 'Jinbe', role: 'Helmsman', episode: 982, quote: 'Helmsman of the Future Pirate King!', driveRender: 'assets/drive/characters/jinbe.png' },
    ],
  },
  {
    id: 'legends-red-hair',
    name: 'Roger & Red Hair Pirates',
    subtitle: 'Legends Who Started the Great Pirate Era',
    jollyRoger: 'assets/drive/jolly-rogers/red-hair-pirates.png',
    accentColor: '#f59e0b',
    characters: [
      { id: 'roger', name: 'Gol D. Roger', role: 'Pirate King', episode: 1, quote: 'My treasure? If you want it, I’ll let you have it!', driveRender: 'assets/drive/characters/roger.png' },
      { id: 'rayleigh', name: 'Silvers Rayleigh', role: 'Dark King', episode: 396, quote: 'Do not rush, take your time seeing the world.', driveRender: 'assets/drive/characters/rayleigh.png' },
      { id: 'shanks', name: 'Red-Haired Shanks', role: 'Emperor', episode: 4, quote: 'I bet it on the New Era.', driveRender: 'assets/drive/characters/shanks.png' },
    ],
  },
  {
    id: 'whitebeard',
    name: 'Whitebeard Pirates',
    subtitle: 'The Strongest Man in the World & His Sons',
    jollyRoger: 'assets/drive/jolly-rogers/whitebeard-pirates.png',
    accentColor: '#38bdf8',
    characters: [
      { id: 'whitebeard', name: 'Edward Newgate', role: 'Captain (Whitebeard)', episode: 461, quote: 'THE ONE PIECE IS REAL!!', driveRender: 'assets/drive/characters/whitebeard.png' },
      { id: 'ace', name: 'Portgas D. Ace', role: '2nd Division Cmdr', episode: 95, quote: 'Thank you for loving me!', driveRender: 'assets/drive/characters/ace.png' },
    ],
  },
  {
    id: 'emperors-new-world',
    name: 'New World Emperors',
    subtitle: 'Beasts Pirates, Big Mom Pirates & Blackbeard',
    jollyRoger: 'assets/drive/jolly-rogers/beasts-pirates.png',
    accentColor: '#f97316',
    characters: [
      { id: 'kaido', name: 'Kaido', role: 'King of the Beasts', episode: 892, quote: 'Only Haki can transcend all!', driveRender: 'assets/drive/characters/kaido.png' },
      { id: 'yamato', name: 'Yamato', role: 'Guardian of Wano', episode: 990, quote: 'I am Kozuki Oden!', driveRender: 'assets/drive/characters/yamato.png' },
      { id: 'big-mom', name: 'Charlotte Linlin', role: 'Big Mom', episode: 783, quote: 'Mama-mama!! Wedding Cake!', driveRender: 'assets/drive/characters/big-mom.png' },
      { id: 'katakuri', name: 'Charlotte Katakuri', role: 'Sweet Commander', episode: 870, quote: 'I no longer think you are below me.', driveRender: 'assets/drive/characters/katakuri.png' },
      { id: 'blackbeard', name: 'Marshall D. Teach', role: 'Blackbeard', episode: 147, quote: 'A man’s dream will never die!', driveRender: 'assets/drive/characters/blackbeard.png' },
    ],
  },
  {
    id: 'allies-supernovas',
    name: 'Allies & Grand Fleet',
    subtitle: 'Heart Pirates, Kuja, Barto Club & Alabasta',
    jollyRoger: 'assets/drive/jolly-rogers/heart-pirates.png',
    accentColor: '#eab308',
    characters: [
      { id: 'law', name: 'Trafalgar Law', role: 'Heart Pirates Captain', episode: 394, quote: 'The weak don’t get to decide how they die.', driveRender: 'assets/drive/characters/law.png' },
      { id: 'vivi', name: 'Nefertari Vivi', role: 'Princess of Alabasta', episode: 64, quote: 'Will you still call me your friend?', driveRender: 'assets/drive/characters/vivi.png' },
      { id: 'hancock', name: 'Boa Hancock', role: 'Pirate Empress', episode: 410, quote: 'Love is always a hurricane!', driveRender: 'assets/drive/characters/hancock.png' },
      { id: 'bartolomeo', name: 'Bartolomeo', role: 'Grand Fleet 2nd Div', episode: 635, quote: 'Luffy-senpai!!', driveRender: 'assets/drive/characters/bartolomeo.png' },
      { id: 'shirahoshi', name: 'Shirahoshi', role: 'Ancient Weapon Poseidon', episode: 530, quote: 'I promised Luffy-sama not to cry!', driveRender: 'assets/drive/characters/shirahoshi.png' },
      { id: 'hawkins', name: 'Basil Hawkins', role: 'Worst Generation', episode: 392, quote: 'The cards reveal your survival odds.', driveRender: 'assets/drive/characters/hawkins.png' },
      { id: 'laboon', name: 'Laboon', role: 'Island Whale', episode: 62, quote: 'Waiting 50 years at Reverse Mountain.', driveRender: 'assets/drive/characters/laboon.png' },
    ],
  },
  {
    id: 'warlords-rivals',
    name: 'Warlords & Rivals',
    subtitle: 'Cross Guild, Donquixote, Thriller Bark & East Blue',
    jollyRoger: 'assets/drive/jolly-rogers/donquixote-family.png',
    accentColor: '#a855f7',
    characters: [
      { id: 'mihawk', name: 'Dracule Mihawk', role: 'World’s Greatest Swordsman', episode: 24, quote: 'Seek out the truth and surpass my blade.', driveRender: 'assets/drive/characters/mihawk.png' },
      { id: 'crocodile', name: 'Sir Crocodile', role: 'Mr. 0 / Baroque Works', episode: 92, quote: 'Water? Don’t underestimate a Warlord.', driveRender: 'assets/drive/characters/crocodile.png' },
      { id: 'doflamingo', name: 'Donquixote Doflamingo', role: 'Heavenly Demon', episode: 629, quote: 'Whoever wins this war becomes justice!', driveRender: 'assets/drive/characters/doflamingo.png' },
      { id: 'moria', name: 'Gecko Moria', role: 'Thriller Bark Master', episode: 343, quote: 'Kishishishi! Give me your shadows!', driveRender: 'assets/drive/characters/moria.png' },
      { id: 'enel', name: 'Enel', role: 'God of Skypiea', episode: 167, quote: 'I am lightning itself!', driveRender: 'assets/drive/characters/enel.png' },
      { id: 'buggy', name: 'Buggy the Clown', role: 'Emperor / Cross Guild', episode: 5, quote: 'Flashily onward to the One Piece!', driveRender: 'assets/drive/characters/buggy.png' },
      { id: 'arlong', name: 'Arlong', role: 'Arlong Pirates', episode: 31, quote: 'Fish-Men rule the seas!', driveRender: 'assets/drive/characters/arlong.png' },
      { id: 'alvida', name: 'Alvida', role: 'Iron Mace', episode: 1, quote: 'Who is the fairest on these seas?', driveRender: 'assets/drive/characters/alvida.png' },
    ],
  },
  {
    id: 'marines-wg',
    name: 'Marines & World Govt',
    subtitle: 'Admirals, Heroes of the Navy & CP0',
    jollyRoger: 'assets/drive/jolly-rogers/marines.png',
    accentColor: '#0ea5e9',
    characters: [
      { id: 'garp', name: 'Monkey D. Garp', role: 'Hero of the Marines', episode: 68, quote: 'Galaxy Impact!!', driveRender: 'assets/drive/characters/garp.png' },
      { id: 'kizaru', name: 'Borsalino (Kizaru)', role: 'Marine Admiral', episode: 398, quote: 'Have you ever been kicked at the speed of light?', driveRender: 'assets/drive/characters/kizaru.png' },
      { id: 'smoker', name: 'Smoker', role: 'Vice Admiral', episode: 48, quote: 'Straw Hat, you won’t escape me!', driveRender: 'assets/drive/characters/smoker.png' },
      { id: 'koby', name: 'Koby', role: 'Marine Captain (SWORD)', episode: 1, quote: 'I will become a Marine Admiral!', driveRender: 'assets/drive/characters/koby.png' },
      { id: 'lucci', name: 'Rob Lucci', role: 'CP9 / CP0', episode: 230, quote: 'Dark Justice demands no mercy.', driveRender: 'assets/drive/characters/lucci.png' },
      { id: 'kuma', name: 'Bartholomew Kuma', role: 'Pacifista / Revolutionary', episode: 377, quote: 'If you could go on a trip, where would you go?', driveRender: 'assets/drive/characters/kuma.png' },
    ],
  },
];

export interface StoryBuildupStage {
  id: string;
  sagaId: string;
  step: number;
  title: string;
  eraLabel: string;
  episodeRange: string;
  luffyBounty: string;
  summary: string;
  milestoneBeat: string;
  artwork: string;
  jollyRoger: string;
  leadCharacter: string;
  leadName: string;
  rivalCharacter: string;
  rivalName: string;
}

export const STORY_BUILDUP_STAGES: StoryBuildupStage[] = [
  {
    id: 'buildup-1',
    sagaId: 'east-blue',
    step: 1,
    title: 'Dawn of the Straw Hat Crew',
    eraLabel: 'East Blue · EP 1–61',
    episodeRange: 'EP 1 → 61',
    luffyBounty: '฿ 30,000,000',
    summary:
      'Inspired by Red-Haired Shanks, Luffy sets sail from Foosha Village, recruits Zoro, Nami, Usopp, and Sanji aboard the Going Merry, and defeats Arlong to earn his first bounty.',
    milestoneBeat: 'Crew Formed (5 Members) · Entered Grand Line at Reverse Mountain',
    artwork: 'assets/images/arcs/01-romance-dawn.png',
    jollyRoger: 'assets/drive/jolly-rogers/straw-hat-pirates.png',
    leadCharacter: 'assets/drive/characters/luffy.png',
    leadName: 'Monkey D. Luffy',
    rivalCharacter: 'assets/drive/characters/arlong.png',
    rivalName: 'Arlong',
  },
  {
    id: 'buildup-2',
    sagaId: 'alabasta',
    step: 2,
    title: 'Conspiracy in the Desert',
    eraLabel: 'Alabasta · EP 62–135',
    episodeRange: 'EP 62 → 135',
    luffyBounty: '฿ 100,000,000',
    summary:
      'Meeting Laboon and Princess Vivi, the crew recruits Tony Tony Chopper on Drum Island and topples Warlord Sir Crocodile to save Alabasta—before Nico Robin joins.',
    milestoneBeat: 'First Warlord Defeated · Chopper & Nico Robin Join',
    artwork: 'assets/images/arcs/07-alabasta.png',
    jollyRoger: 'assets/drive/jolly-rogers/baroque-works.png',
    leadCharacter: 'assets/drive/characters/vivi.png',
    leadName: 'Nefertari Vivi',
    rivalCharacter: 'assets/drive/characters/crocodile.png',
    rivalName: 'Sir Crocodile',
  },
  {
    id: 'buildup-3',
    sagaId: 'sky-island',
    step: 3,
    title: '10,000 Meters Above the Sea',
    eraLabel: 'Sky Island · EP 136–206',
    episodeRange: 'EP 136 → 206',
    luffyBounty: '฿ 100,000,000',
    summary:
      'After Blackbeard declares “A man’s dream will never die!” in Jaya, the Straw Hats ride the Knock Up Stream to Skypiea, defeat Enel, and ring the Golden Bell of Shandora.',
    milestoneBeat: 'Void Century Clue Discovered · Gol D. Roger’s Poneglyph Note',
    artwork: 'assets/images/arcs/08-skypiea.png',
    jollyRoger: 'assets/drive/jolly-rogers/roger-pirates.png',
    leadCharacter: 'assets/drive/characters/robin.png',
    leadName: 'Nico Robin',
    rivalCharacter: 'assets/drive/characters/enel.png',
    rivalName: 'Enel',
  },
  {
    id: 'buildup-4',
    sagaId: 'water-7',
    step: 4,
    title: 'War Against the World Government',
    eraLabel: 'Water 7 & Enies Lobby · EP 207–325',
    episodeRange: 'EP 207 → 325',
    luffyBounty: '฿ 300,000,000',
    summary:
      'Sogeking shoots down the World Government flag at Enies Lobby to rescue Robin. Luffy unlocks Gear 2 & Gear 3 against Rob Lucci, bids farewell to Merry, and sails the Thousand Sunny with Franky.',
    milestoneBeat: 'Gear 2 & 3 Unlocked · Franky Joins · Thousand Sunny Launched',
    artwork: 'assets/images/arcs/10-enies-lobby.png',
    jollyRoger: 'assets/drive/jolly-rogers/world-government.png',
    leadCharacter: 'assets/drive/characters/franky.png',
    leadName: 'Franky',
    rivalCharacter: 'assets/drive/characters/lucci.png',
    rivalName: 'Rob Lucci',
  },
  {
    id: 'buildup-5',
    sagaId: 'thriller-bark',
    step: 5,
    title: 'Shadows of the Florian Triangle',
    eraLabel: 'Thriller Bark · EP 326–384',
    episodeRange: 'EP 326 → 384',
    luffyBounty: '฿ 300,000,000',
    summary:
      'In the mist-shrouded Florian Triangle, the crew defeats Gecko Moria, Zoro endures Luffy’s pain declaring “Nothing happened,” and Brook joins as musician.',
    milestoneBeat: 'Zoro’s Ultimate Loyalty · Brook Joins the Crew',
    artwork: 'assets/images/arcs/10-enies-lobby.png',
    jollyRoger: 'assets/drive/jolly-rogers/thriller-bark.png',
    leadCharacter: 'assets/drive/characters/brook.png',
    leadName: 'Brook',
    rivalCharacter: 'assets/drive/characters/moria.png',
    rivalName: 'Gecko Moria',
  },
  {
    id: 'buildup-6',
    sagaId: 'summit-war',
    step: 6,
    title: 'The Summit War & 3D2Y Pact',
    eraLabel: 'Summit War · EP 385–516',
    episodeRange: 'EP 385 → 516',
    luffyBounty: '฿ 400,000,000',
    summary:
      'Separated at Sabaody by Kuma, Luffy storms Impel Down and Marineford to save Ace. After Ace and Whitebeard fall, Luffy trains for two years under Dark King Rayleigh.',
    milestoneBeat: 'Battle of Marineford · 2-Year Timeskip Begins',
    artwork: 'assets/images/arcs/12-marineford.png',
    jollyRoger: 'assets/drive/jolly-rogers/whitebeard-pirates.png',
    leadCharacter: 'assets/drive/characters/ace.png',
    leadName: 'Portgas D. Ace',
    rivalCharacter: 'assets/drive/characters/whitebeard.png',
    rivalName: 'Edward Newgate',
  },
  {
    id: 'buildup-7',
    sagaId: 'fish-man-island',
    step: 7,
    title: 'Reunion & Dive to the New World',
    eraLabel: 'Fish-Man Island · EP 517–574',
    episodeRange: 'EP 517 → 574',
    luffyBounty: '฿ 400,000,000',
    summary:
      'Two years stronger, the Straw Hats reunite at Sabaody and dive 10,000 meters to Fish-Man Island—defending Princess Shirahoshi and inheriting Joy Boy’s promise.',
    milestoneBeat: 'Haki Mastery · Ancient Weapon Poseidon Revealed',
    artwork: 'assets/images/arcs/12-marineford.png',
    jollyRoger: 'assets/drive/jolly-rogers/sun-pirates.png',
    leadCharacter: 'assets/drive/characters/shirahoshi.png',
    leadName: 'Shirahoshi',
    rivalCharacter: 'assets/drive/characters/jinbe.png',
    rivalName: 'Jinbe',
  },
  {
    id: 'buildup-8',
    sagaId: 'dressrosa',
    step: 8,
    title: 'The Grand Fleet & Gear 4',
    eraLabel: 'Dressrosa · EP 575–746',
    episodeRange: 'EP 575 → 746',
    luffyBounty: '฿ 500,000,000',
    summary:
      'Allying with Trafalgar Law on Punk Hazard, Luffy reunites with Sabo in Dressrosa, unveils Gear 4: Bounce-Man to defeat Doflamingo, and forms the 5,600-strong Straw Hat Grand Fleet.',
    milestoneBeat: 'Gear 4 Debut · Straw Hat Grand Fleet Formed',
    artwork: 'assets/images/arcs/14-dressrosa.png',
    jollyRoger: 'assets/drive/jolly-rogers/donquixote-family.png',
    leadCharacter: 'assets/drive/characters/law.png',
    leadName: 'Trafalgar Law',
    rivalCharacter: 'assets/drive/characters/doflamingo.png',
    rivalName: 'Doflamingo',
  },
  {
    id: 'buildup-9',
    sagaId: 'whole-cake-island',
    step: 9,
    title: 'Clash in Big Mom’s Totto Land',
    eraLabel: 'Whole Cake Island · EP 747–889',
    episodeRange: 'EP 747 → 889',
    luffyBounty: '฿ 1,500,000,000',
    summary:
      'Learning about the Road Poneglyphs on Zou, Luffy rescues Sanji from Totto Land, defeats Charlotte Katakuri with Gear 4: Snakeman, and is hailed as the “Fifth Emperor.”',
    milestoneBeat: 'Future Sight Unlocked · Road Poneglyphs & Fifth Emperor',
    artwork: 'assets/images/arcs/15-whole-cake-island.png',
    jollyRoger: 'assets/drive/jolly-rogers/big-mom-pirates.png',
    leadCharacter: 'assets/drive/characters/sanji.png',
    leadName: 'Sanji',
    rivalCharacter: 'assets/drive/characters/katakuri.png',
    rivalName: 'Charlotte Katakuri',
  },
  {
    id: 'buildup-10',
    sagaId: 'wano-country',
    step: 10,
    title: 'The Raid on Onigashima & Gear 5',
    eraLabel: 'Wano Country · EP 890–1085',
    episodeRange: 'EP 890 → 1085',
    luffyBounty: '฿ 3,000,000,000',
    summary:
      'Jinbe officially joins as helmsman. On the rooftop of Onigashima, Luffy awakens the Drums of Liberation—Gear 5—and topples Emperor Kaido to open Wano Country’s borders.',
    milestoneBeat: 'Gear 5 Awakening · Kaido Defeated · Emperor of the Sea',
    artwork: 'assets/images/arcs/16-wano-country.png',
    jollyRoger: 'assets/drive/jolly-rogers/beasts-pirates.png',
    leadCharacter: 'assets/drive/characters/yamato.png',
    leadName: 'Yamato',
    rivalCharacter: 'assets/drive/characters/kaido.png',
    rivalName: 'Kaido',
  },
  {
    id: 'buildup-11',
    sagaId: 'final-saga',
    step: 11,
    title: 'Egghead & The Final Race',
    eraLabel: 'Final Saga · EP 1086–1122+',
    episodeRange: 'EP 1086 → 1122+',
    luffyBounty: '฿ 3,000,000,000',
    summary:
      'On Dr. Vegapunk’s futuristic Egghead Island, the Straw Hats face Admiral Kizaru and the Five Elders while Shanks, Blackbeard, and Garp clash across the New World.',
    milestoneBeat: 'Void Century Truths · The Endgame for Laugh Tale',
    artwork: 'assets/images/arcs/17-egghead.png',
    jollyRoger: 'assets/drive/jolly-rogers/bonney-pirates.png',
    leadCharacter: 'assets/drive/characters/garp.png',
    leadName: 'Monkey D. Garp',
    rivalCharacter: 'assets/drive/characters/kizaru.png',
    rivalName: 'Admiral Kizaru',
  },
];
