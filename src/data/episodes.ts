import { ARCS } from './arcs';
import type { ContentType, Episode } from '../types/timeline';

const FILLER_EPISODES = new Set<number>([
  50, 51, 98, 99, 102, 213, 214, 215, 216, 291, 292, 303, 317, 318, 319, 426,
  427, 428, 429, 492, 497, 498, 499, 506, 542, 590, 895, 896, 907, 1029, 1030,
]);

const RECAP_EPISODES = new Set<number>([
  279, 280, 281, 282, 283, 457, 458,
]);

const MIXED_EPISODES = new Set<number>([
  61, 101, 207, 212, 316, 384, 421, 516, 878, 879, 881, 882, 883, 884, 885, 887,
  888, 889,
]);

interface IconicEpisodeMeta {
  title: string;
  synopsis: string;
  milestoneLabel?: string;
  characters?: string[];
}

const ICONIC_EPISODES: Record<number, IconicEpisodeMeta> = {
  1: {
    title: "I'm Luffy! The Man Who's Gonna Be King of the Pirates!",
    synopsis: 'Monkey D. Luffy bursts out of a barrel aboard Alvida’s ship, meets Koby, and declares his dream to find the One Piece.',
    milestoneLabel: 'Series Premiere',
    characters: ['Monkey D. Luffy', 'Koby', 'Alvida'],
  },
  2: {
    title: 'Enter the Great Swordsman! Pirate Hunter Roronoa Zoro!',
    synopsis: 'Luffy arrives at Shells Town and frees Roronoa Zoro from Marine Captain Morgan’s execution yard.',
    milestoneLabel: 'Zoro Joins',
    characters: ['Monkey D. Luffy', 'Roronoa Zoro', 'Koby'],
  },
  4: {
    title: "Luffy's Past! Enter Red-Haired Shanks!",
    synopsis: 'Flashback to Foosha Village where Shanks saves young Luffy and entrusts him with his straw hat.',
    milestoneLabel: 'Straw Hat Origin',
    characters: ['Monkey D. Luffy', 'Shanks', 'Higuma'],
  },
  8: {
    title: 'Who Will Win? Showdown Between the True Powers of the Devil!',
    synopsis: 'Luffy defeats Buggy the Clown with Nami’s help and officially teams up with his future navigator.',
    characters: ['Monkey D. Luffy', 'Nami', 'Buggy'],
  },
  17: {
    title: 'Angry Explosion! Kuro vs. Luffy! How It Ends!',
    synopsis: 'Luffy defeats Captain Kuro on the slope of Syrup Village and earns the Going Merry from Kaya.',
    milestoneLabel: 'Usopp Joins & Going Merry',
    characters: ['Monkey D. Luffy', 'Usopp', 'Kaya', 'Kuro'],
  },
  24: {
    title: 'Hawk-Eye Mihawk! The Great Swordsman Zoro Falls at Sea!',
    synopsis: 'Warlord Dracule Mihawk slices Don Krieg’s galleon and defeats Zoro, who swears never to lose again.',
    milestoneLabel: 'Zoro’s Oath',
    characters: ['Roronoa Zoro', 'Dracule Mihawk', 'Monkey D. Luffy'],
  },
  30: {
    title: 'Set Sail! The Seafaring Cook Sets Off With Luffy!',
    synopsis: 'After defeating Don Krieg, Sanji bids an emotional farewell to Zeff and joins the Straw Hat Pirates.',
    milestoneLabel: 'Sanji Joins',
    characters: ['Sanji', 'Zeff', 'Monkey D. Luffy'],
  },
  37: {
    title: 'Luffy Rises! Result of the Broken Promise!',
    synopsis: 'Betrayed by Arlong and Marine Captain Nezumi, Nami begs Luffy for help—and Luffy places his straw hat on her head.',
    milestoneLabel: 'Help Me, Luffy',
    characters: ['Nami', 'Monkey D. Luffy', 'Roronoa Zoro', 'Sanji', 'Usopp'],
  },
  44: {
    title: 'Setting Out with a Smile! Farewell, My Hometown Cocoyashi Village!',
    synopsis: 'With Arlong defeated, Nami officially sails with the Straw Hats and Luffy receives his first 30,000,000-berry bounty.',
    milestoneLabel: 'First Bounty',
    characters: ['Nami', 'Nojiko', 'Monkey D. Luffy'],
  },
  48: {
    title: 'The Town of the Beginning and the End! Landfall at Loguetown!',
    synopsis: 'The crew arrives at Loguetown, where Gol D. Roger was executed, and Smoker begins his pursuit.',
    characters: ['Monkey D. Luffy', 'Smoker', 'Tashigi'],
  },
  53: {
    title: 'The Legend Has Started! Head for the Grand Line!',
    synopsis: 'Saved by a mysterious storm and Dragon, the crew escapes Loguetown and crosses into the Grand Line.',
    milestoneLabel: 'Enter the Grand Line',
    characters: ['Monkey D. Luffy', 'Monkey D. Dragon', 'Smoker'],
  },
  62: {
    title: 'The First Line of Defense? The Giant Whale Laboon Appears!',
    synopsis: 'Descending Reverse Mountain, the crew meets Laboon and Crocus, learning about Log Poses.',
    characters: ['Laboon', 'Crocus', 'Monkey D. Luffy'],
  },
  77: {
    title: 'Farewell Giant Island! Head for Alabasta!',
    synopsis: 'Dorry and Brogy clear a path through the Island Eater as the Straw Hats sail onward with Vivi.',
    characters: ['Dorry', 'Brogy', 'Nefertari Vivi'],
  },
  86: {
    title: "Hiriluk's Cherry Blossoms and the Will that Gets Carried On!",
    synopsis: 'Dr. Hiriluk’s tragic sacrifice inspires Chopper’s dream to become a doctor who can cure any disease.',
    characters: ['Tony Tony Chopper', 'Dr. Hiriluk', 'Dr. Kureha'],
  },
  91: {
    title: 'Goodbye Drum Island! I’m Going Out to Sea!',
    synopsis: 'Chopper joins the Straw Hat Pirates as pink cherry-blossom snow fills the Drum Kingdom sky.',
    milestoneLabel: 'Chopper Joins',
    characters: ['Tony Tony Chopper', 'Dr. Kureha', 'Monkey D. Luffy'],
  },
  95: {
    title: 'Ace and Luffy! Hot Emotions and Brotherly Bonds!',
    synopsis: 'Luffy reunites with his older brother Portgas D. Ace in Nanohana, Alabasta.',
    characters: ['Portgas D. Ace', 'Monkey D. Luffy', 'Smoker'],
  },
  126: {
    title: 'I Will Surpass You! Rain Falls in Alabasta!',
    synopsis: 'Luffy shatters Crocodile’s bedrock tomb with Gomu Gomu no Storm, bringing rain back to Alabasta.',
    milestoneLabel: 'Crocodile Defeated',
    characters: ['Monkey D. Luffy', 'Crocodile', 'Nefertari Vivi'],
  },
  130: {
    title: 'Scent of Danger! The Seventh Member is Nico Robin!',
    synopsis: 'The crew bids a silent, iconic farewell to Princess Vivi before Nico Robin stows away and joins the crew.',
    milestoneLabel: 'Vivi Farewell & Robin Joins',
    characters: ['Nefertari Vivi', 'Nico Robin', 'Monkey D. Luffy'],
  },
  147: {
    title: 'Distinguished Pirates! A Man Who Talks of Dreams and the King of Salvage!',
    synopsis: 'Blackbeard delivers his unforgettable speech on Mock Town: “A man’s dream will never die!”',
    milestoneLabel: 'Dreams Never Die',
    characters: ['Marshall D. Teach', 'Monkey D. Luffy', 'Bellamy'],
  },
  151: {
    title: '100 Million Man! World’s Greatest Power and Pirate Blackbeard!',
    synopsis: 'Luffy knocks out Bellamy in one punch as his new 100,000,000-berry bounty shakes the world.',
    characters: ['Monkey D. Luffy', 'Bellamy', 'Shanks', 'Whitebeard'],
  },
  152: {
    title: 'Take the Ship into the Sky! Ride the Knock Up Stream!',
    synopsis: 'The Going Merry rides a towering vertical ocean geyser 10,000 meters into the White Sea.',
    milestoneLabel: 'Knock Up Stream',
    characters: ['Monkey D. Luffy', 'Nami', 'Mont Blanc Cricket'],
  },
  192: {
    title: 'Miracle on Skypiea! The Love Song Heard in the Clouds!',
    synopsis: 'Luffy rings the Golden Belfry of Shandora, defeating Enel and fulfilling Noland and Calgara’s 400-year promise.',
    milestoneLabel: 'Golden Bell Rung',
    characters: ['Monkey D. Luffy', 'Enel', 'Wyper'],
  },
  196: {
    title: 'A State of Emergency is Issued! A Notorious Pirate Ship has Infiltrated!',
    synopsis: 'Descending from Skypiea, the Going Merry lands right inside Marine fortress G-8.',
    characters: ['Commander Jonathan', 'Monkey D. Luffy'],
  },
  236: {
    title: 'Luffy vs. Usopp! Collision of Two Men’s Pride!',
    synopsis: 'Over the fate of the Going Merry, Usopp challenges Luffy to a heartbreaking duel at Water 7.',
    milestoneLabel: 'Luffy vs. Usopp',
    characters: ['Monkey D. Luffy', 'Usopp'],
  },
  278: {
    title: 'Say You Want to Live! We Are Your Friends!!',
    synopsis: 'Sogeking shoots down the World Government flag at Enies Lobby as Nico Robin screams that she wants to live.',
    milestoneLabel: 'I Want to Live!',
    characters: ['Nico Robin', 'Monkey D. Luffy', 'Sogeking', 'Spandam'],
  },
  309: {
    title: 'Feelings Put into Fists! Luffy’s Full-Power Gatling!',
    synopsis: 'Pushing Gear 2 to its limit, Luffy unleashes Jet Gatling to defeat CP9’s Rob Lucci.',
    milestoneLabel: 'Lucci Defeated',
    characters: ['Monkey D. Luffy', 'Rob Lucci'],
  },
  312: {
    title: 'Thank You, Merry! Snow Falls over the Parting Sea!',
    synopsis: 'After rescuing the crew one last time, the Going Merry is given a Viking funeral at sea.',
    milestoneLabel: 'Farewell Going Merry',
    characters: ['Going Merry', 'Monkey D. Luffy', 'Usopp'],
  },
  322: {
    title: 'Goodbye My Dear Followers! Franky Departs!',
    synopsis: 'Franky joins the Straw Hat Pirates as shipwright aboard his dream vessel, the Thousand Sunny.',
    milestoneLabel: 'Franky Joins',
    characters: ['Franky', 'Iceburg', 'Monkey D. Luffy'],
  },
  377: {
    title: "My Crew's Pain is My Pain! Zoro's Desperate Fight!",
    synopsis: 'Bartholomew Kuma extracts all of Luffy’s pain; Zoro takes it all and declares “Nothing happened.”',
    milestoneLabel: 'Nothing Happened',
    characters: ['Roronoa Zoro', 'Bartholomew Kuma', 'Sanji'],
  },
  381: {
    title: 'A New Crewmate! The Musician, Humming Brook!',
    synopsis: 'Brook fulfills his promise to Laboon’s memory and officially joins the Straw Hat Pirates.',
    milestoneLabel: 'Brook Joins',
    characters: ['Brook', 'Monkey D. Luffy'],
  },
  396: {
    title: 'The Fist Explodes! Destroy the Auction!',
    synopsis: 'Furious over Hatchan being shot, Luffy punches Celestial Dragon Saint Charlos in the Human Auction House.',
    milestoneLabel: 'Celestial Dragon Punch',
    characters: ['Monkey D. Luffy', 'Saint Charlos', 'Silvers Rayleigh'],
  },
  405: {
    title: 'Eliminated Friends! The Final Day of the Straw Hat Crew!',
    synopsis: 'Overwhelmed by Admiral Kizaru and Pacifistas, Bartholomew Kuma sends every Straw Hat flying across the world.',
    milestoneLabel: 'Crew Scattered',
    characters: ['Monkey D. Luffy', 'Bartholomew Kuma', 'Kizaru'],
  },
  457: {
    title: 'A Special Retrospective Before Marineford! The Vow of the Brotherhood!',
    synopsis: 'Recap of Luffy and Ace’s journey ahead of the Summit War at Marineford.',
  },
  474: {
    title: 'Execution Order Issued! Break Through the Encircling Walls!',
    synopsis: 'Luffy and the Whitebeard Pirates breach the Marineford plaza as the war reaches fever pitch.',
    characters: ['Monkey D. Luffy', 'Edward Newgate', 'Portgas D. Ace'],
  },
  483: {
    title: 'Looking for the Answer! Fire Fist Ace Dies on the Battlefield!',
    synopsis: 'Shielding Luffy from Admiral Akainu’s magma fist, Portgas D. Ace dies thanking everyone for loving him.',
    milestoneLabel: 'Ace’s Sacrifice',
    characters: ['Portgas D. Ace', 'Monkey D. Luffy', 'Akainu'],
  },
  485: {
    title: 'Settling the Score! Whitebeard vs. The Blackbeard Pirates!',
    synopsis: 'Edward Newgate declares “The One Piece is real!” before dying standing tall.',
    milestoneLabel: 'Whitebeard’s Final Words',
    characters: ['Edward Newgate', 'Marshall D. Teach'],
  },
  489: {
    title: 'Shanks Appears! The War of the Best Is Finally Over!',
    synopsis: 'Emperor Red-Haired Shanks arrives at Marineford and brings an end to the Summit War.',
    milestoneLabel: 'End of Summit War',
    characters: ['Shanks', 'Sengoku', 'Koby'],
  },
  516: {
    title: "Luffy's Training Begins! To the Promised Place in 2 Years!",
    synopsis: 'Luffy leaves his straw hat on Rusukaina and begins two years of Haki training with Silvers Rayleigh.',
    milestoneLabel: '3D2Y Timeskip',
    characters: ['Monkey D. Luffy', 'Silvers Rayleigh'],
  },
  517: {
    title: 'The Beginning of The New Chapter! The Straw Hats Reunite!',
    synopsis: 'Two years later, the Straw Hat Pirates return to Sabaody Archipelago stronger than ever.',
    milestoneLabel: 'Timeskip Reunion',
    characters: ['Monkey D. Luffy', 'Roronoa Zoro', 'Nami', 'Sanji'],
  },
  522: {
    title: 'Everyone Together! Luffy Sets Sail for the New World!',
    synopsis: 'Coated in Yarukiman resin, the Thousand Sunny dives 10,000 meters beneath the sea.',
    characters: ['Monkey D. Luffy', 'Silvers Rayleigh'],
  },
  568: {
    title: 'To the Future! The Path to the Sun!',
    synopsis: 'Luffy receives a life-saving blood transfusion from Jinbe, bridging humans and Fish-Men.',
    characters: ['Monkey D. Luffy', 'Jinbe', 'Shirahoshi'],
  },
  579: {
    title: 'Arriving! A Burning Island — Punk Hazard!',
    synopsis: 'Answering a distress call in the New World, the crew lands on the forbidden island Punk Hazard.',
    milestoneLabel: 'Enter the New World',
    characters: ['Monkey D. Luffy', 'Trafalgar Law', 'Smoker'],
  },
  625: {
    title: 'Tense! Aokiji vs. Doflamingo!',
    synopsis: 'Former Admiral Aokiji intervenes on Punk Hazard to save Smoker from Donquixote Doflamingo.',
    characters: ['Aokiji', 'Donquixote Doflamingo', 'Smoker'],
  },
  663: {
    title: 'Luffy Astonished! The Man Who Inherits Ace’s Will!',
    synopsis: 'Luffy discovers that his sworn brother Sabo is alive and serving as Chief of Staff of the Revolutionary Army.',
    milestoneLabel: 'Sabo Returns',
    characters: ['Sabo', 'Monkey D. Luffy'],
  },
  726: {
    title: 'Fourth Gear! The Phenomenal Bounce-Man!',
    synopsis: 'Luffy unveils Gear 4: Bounce-Man to overwhelm Donquixote Doflamingo above Dressrosa.',
    milestoneLabel: 'Gear 4 Debut',
    characters: ['Monkey D. Luffy', 'Donquixote Doflamingo'],
  },
  733: {
    title: 'Attack on a Celestial! Luffy’s King Kong Gun of Anger!',
    synopsis: 'Luffy shatters Doflamingo’s strings and slams him into Dressrosa’s bedrock with King Kong Gun.',
    milestoneLabel: 'Doflamingo Defeated',
    characters: ['Monkey D. Luffy', 'Donquixote Doflamingo'],
  },
  745: {
    title: 'Sons’ Cups! Straw Hat Fleet is Formed!',
    synopsis: 'Seven pirate captains pledge loyalty to Luffy, forming the 5,600-strong Straw Hat Grand Fleet.',
    milestoneLabel: 'Grand Fleet Formed',
    characters: ['Monkey D. Luffy', 'Bartolomeo', 'Cavendish', 'Sai'],
  },
  767: {
    title: 'A Volatile Situation! The Dog and the Cat and the Samurai!',
    synopsis: 'On Zou, Inuarashi and Nekomamushi reveal the Mink Tribe’s century-old bond with the Kozuki Clan.',
    characters: ['Inuarashi', 'Nekomamushi', 'Kin’emon', 'Raizo'],
  },
  808: {
    title: 'A Tragic Duel! Luffy vs. Sanji!',
    synopsis: 'Forced to protect Zeff and the crew, Sanji duels Luffy on Whole Cake Island, while Luffy vows not to move until he returns.',
    milestoneLabel: 'Luffy vs. Sanji',
    characters: ['Monkey D. Luffy', 'Sanji'],
  },
  870: {
    title: 'A Fist of Divine Speed! Another Gear Four Application Activated!',
    synopsis: 'Luffy unveils Gear 4: Snakeman in his climactic Mirror World duel against Charlotte Katakuri.',
    milestoneLabel: 'Gear 4 Snakeman',
    characters: ['Monkey D. Luffy', 'Charlotte Katakuri'],
  },
  877: {
    title: 'The Parting Time! Pudding’s Last Wish!',
    synopsis: 'Jinbe stays behind with the Sun Pirates to ensure the Straw Hats’ escape from Totto Land.',
    characters: ['Jinbe', 'Charlotte Pudding', 'Sanji', 'Monkey D. Luffy'],
  },
  892: {
    title: 'The Land of Wano! To the Samurai Country where Cherry Blossoms Flutter!',
    synopsis: 'The Straw Hats arrive in the closed samurai nation of Wano Country.',
    milestoneLabel: 'Enter Wano Country',
    characters: ['Monkey D. Luffy', 'Tama', 'Roronoa Zoro'],
  },
  957: {
    title: 'Big News! An Incident That Will Affect the Seven Warlords!',
    synopsis: 'After the Levely, Morgan’s newspaper shocks the world as the Seven Warlords system is abolished.',
    characters: ['Dracule Mihawk', 'Boa Hancock', 'Buggy', 'Sabo'],
  },
  968: {
    title: 'The Pirate King is Born! Arriving at the Last Island!',
    synopsis: 'Gol D. Roger and Kozuki Oden reach the final island—and Roger names it Laugh Tale.',
    milestoneLabel: 'Laugh Tale',
    characters: ['Gol D. Roger', 'Kozuki Oden', 'Silvers Rayleigh'],
  },
  982: {
    title: "Kaido's Trump Card! The Tobi Roppo Appear!",
    synopsis: 'Jinbe officially rejoins the Straw Hats at the entrance of Onigashima as the Raid begins.',
    milestoneLabel: 'Jinbe Officially Joins',
    characters: ['Jinbe', 'Monkey D. Luffy', 'Kaido'],
  },
  1000: {
    title: 'Overwhelming Strength! The Straw Hats Come Together!',
    synopsis: 'Celebrating 1,000 episodes, all ten Straw Hat Pirates stand united on the Performance Floor of Onigashima.',
    milestoneLabel: 'Episode 1000 Milestone',
    characters: ['Monkey D. Luffy', 'Roronoa Zoro', 'Nami', 'Sanji', 'Jinbe'],
  },
  1015: {
    title: 'Straw Hat Luffy! The Man Who Will Become the King of the Pirates!',
    synopsis: 'Directed by Megumi Ishitani, Luffy reaches the Onigashima rooftop and strikes Kaido with Red Roc.',
    milestoneLabel: 'Rooftop Red Roc',
    characters: ['Monkey D. Luffy', 'Kaido', 'Big Mom', 'Trafalgar Law'],
  },
  1061: {
    title: 'The Strike of an Ifrit! Sanji vs. Queen!',
    synopsis: 'Awakening his Germa exoskeleton and Ifrit Jambe, Sanji defeats All-Star Queen.',
    characters: ['Sanji', 'Queen'],
  },
  1062: {
    title: 'The Three-Sword Style of the Supreme King! Zoro vs. King!',
    synopsis: 'Unleashing Conqueror’s Haki through Enma, Zoro defeats King the Wildfire.',
    characters: ['Roronoa Zoro', 'King'],
  },
  1071: {
    title: "Luffy's Peak — Attained! Gear Five!",
    synopsis: 'As the Drums of Liberation beat, Luffy awakens his Mythical Zoan power: Gear 5.',
    milestoneLabel: 'Gear 5 Awakening',
    characters: ['Monkey D. Luffy (Gear 5)', 'Kaido'],
  },
  1076: {
    title: 'The World That Luffy Wants!',
    synopsis: 'Luffy’s island-sized Bajrang Gun overwhelms Kaido’s Flame Dragon Torch, freeing Wano Country.',
    milestoneLabel: 'Kaido Defeated',
    characters: ['Monkey D. Luffy (Gear 5)', 'Kaido', 'Momonosuke'],
  },
  1085: {
    title: 'The Last Curtain! Luffy and Momonosuke’s Vow!',
    synopsis: 'The Straw Hats depart Wano Country as new Emperors Luffy and Buggy reshape the New World.',
    milestoneLabel: 'End of Wano',
    characters: ['Monkey D. Luffy', 'Momonosuke', 'Yamato'],
  },
  1086: {
    title: 'A New Emperor! Buggy the Genius Jester!',
    synopsis: 'Entering the Final Saga, Cross Guild forms and the Straw Hats sail toward Egghead Island.',
    milestoneLabel: 'Final Saga Begins',
    characters: ['Buggy', 'Crocodile', 'Dracule Mihawk', 'Monkey D. Luffy'],
  },
  1100: {
    title: 'Powers on a Different Level! Luffy vs. Lucci!',
    synopsis: 'On Egghead Island, Gear 5 Luffy clashes with Awakened CP0 agent Rob Lucci.',
    characters: ['Monkey D. Luffy (Gear 5)', 'Rob Lucci', 'Dr. Vegapunk'],
  },
  1112: {
    title: 'Clash! Shanks vs. Eustass Kid!',
    synopsis: 'Outside Elbaf, Red-Haired Shanks unleashes Divine Departure to decisively defeat the Kid Pirates.',
    milestoneLabel: 'Shanks vs. Kid',
    characters: ['Shanks', 'Eustass Kid', 'Dorry', 'Brogy'],
  },
  1122: {
    title: 'The Last Lesson! Impact Inherited!',
    synopsis: 'At Hachinosu, Monkey D. Garp makes a heroic stand to rescue Koby and the next generation of Marines.',
    milestoneLabel: 'Galaxy Impact',
    characters: ['Monkey D. Garp', 'Koby', 'Kuzan'],
  },
};

function resolveEpisodeType(epNum: number, arcType: ContentType): ContentType {
  if (RECAP_EPISODES.has(epNum)) return 'recap';
  if (FILLER_EPISODES.has(epNum)) return 'filler';
  if (MIXED_EPISODES.has(epNum)) return 'mixed';
  return arcType;
}

export const EPISODES: Episode[] = (() => {
  const list: Episode[] = [];
  for (const arc of ARCS) {
    for (let num = arc.startEpisode; num <= arc.endEpisode; num++) {
      const iconic = ICONIC_EPISODES[num];
      const epType = resolveEpisodeType(num, arc.type);
      const partIndex = num - arc.startEpisode + 1;
      const arcLength = arc.endEpisode - arc.startEpisode + 1;

      list.push({
        number: num,
        title:
          iconic?.title ??
          `${arc.name} — Episode ${num} (${partIndex}/${arcLength})`,
        arcId: arc.id,
        sagaId: arc.sagaId,
        type: epType,
        synopsis:
          iconic?.synopsis ??
          `${arc.description} (Chapter ${partIndex} of ${arcLength} in the ${arc.name} arc.)`,
        characters: iconic?.characters ?? arc.keyCharacters,
        location: arc.location,
        isMilestone: Boolean(iconic?.milestoneLabel),
        milestoneLabel: iconic?.milestoneLabel,
      });
    }
  }
  return list;
})();

export const TOTAL_EPISODES = EPISODES.length;
