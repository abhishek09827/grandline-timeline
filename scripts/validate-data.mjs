import { SAGAS } from '../src/data/sagas.ts';
import { ARCS } from '../src/data/arcs.ts';
import { EPISODES } from '../src/data/episodes.ts';
import { MOVIES_AND_SPECIALS } from '../src/data/movies.ts';

let errors = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('VALIDATION ERROR:', msg);
    errors++;
  }
}

// 1. Validate Sagas
const sagaMap = new Map();
let expectedSagaStart = 1;
for (const saga of SAGAS) {
  assert(!sagaMap.has(saga.id), `Duplicate saga id: ${saga.id}`);
  sagaMap.set(saga.id, saga);
  assert(
    saga.startEpisode === expectedSagaStart,
    `Saga ${saga.id} starts at ${saga.startEpisode}, expected ${expectedSagaStart}`
  );
  assert(
    saga.endEpisode >= saga.startEpisode,
    `Saga ${saga.id} has invalid range ${saga.startEpisode}-${saga.endEpisode}`
  );
  expectedSagaStart = saga.endEpisode + 1;
}

// 2. Validate Arcs
const arcMap = new Map();
let expectedArcStart = 1;
for (const arc of ARCS) {
  assert(!arcMap.has(arc.id), `Duplicate arc id: ${arc.id}`);
  arcMap.set(arc.id, arc);
  const saga = sagaMap.get(arc.sagaId);
  assert(Boolean(saga), `Arc ${arc.id} references unknown sagaId: ${arc.sagaId}`);
  if (saga) {
    assert(
      arc.startEpisode >= saga.startEpisode && arc.endEpisode <= saga.endEpisode,
      `Arc ${arc.id} (${arc.startEpisode}-${arc.endEpisode}) outside saga ${saga.id} (${saga.startEpisode}-${saga.endEpisode})`
    );
  }
  assert(
    arc.startEpisode === expectedArcStart,
    `Arc ${arc.id} starts at ${arc.startEpisode}, expected ${expectedArcStart}`
  );
  assert(
    arc.endEpisode >= arc.startEpisode,
    `Arc ${arc.id} has invalid range ${arc.startEpisode}-${arc.endEpisode}`
  );
  expectedArcStart = arc.endEpisode + 1;
}

// 3. Validate Episodes
const maxEp = SAGAS[SAGAS.length - 1].endEpisode;
assert(
  EPISODES.length === maxEp,
  `Expected ${maxEp} episodes, found ${EPISODES.length}`
);
for (let i = 0; i < EPISODES.length; i++) {
  const ep = EPISODES[i];
  assert(
    ep.number === i + 1,
    `Episode at index ${i} has number ${ep.number}, expected ${i + 1}`
  );
  assert(arcMap.has(ep.arcId), `Episode ${ep.number} has unknown arcId ${ep.arcId}`);
  assert(sagaMap.has(ep.sagaId), `Episode ${ep.number} has unknown sagaId ${ep.sagaId}`);
}

// 4. Validate Movies & Specials
for (const item of MOVIES_AND_SPECIALS) {
  assert(sagaMap.has(item.sagaId), `Movie/Special ${item.id} has unknown sagaId ${item.sagaId}`);
  assert(arcMap.has(item.arcId), `Movie/Special ${item.id} has unknown arcId ${item.arcId}`);
  assert(
    item.watchAfterEpisode >= 1 && item.watchAfterEpisode <= maxEp,
    `Movie/Special ${item.id} has out-of-range watchAfterEpisode ${item.watchAfterEpisode}`
  );
}

if (errors > 0) {
  console.error(`\nFailed with ${errors} error(s).`);
  process.exit(1);
}

const canonCount = EPISODES.filter((e) => e.type === 'canon').length;
const fillerCount = EPISODES.filter((e) => e.type === 'filler').length;
const mixedCount = EPISODES.filter((e) => e.type === 'mixed').length;
const recapCount = EPISODES.filter((e) => e.type === 'recap').length;

console.log('GrandLine Timeline Dataset Validated Successfully!');
console.log(`- Sagas: ${SAGAS.length}`);
console.log(`- Arcs: ${ARCS.length}`);
console.log(`- Episodes: ${EPISODES.length} (Canon: ${canonCount}, Filler: ${fillerCount}, Mixed: ${mixedCount}, Recap: ${recapCount})`);
console.log(`- Movies & Specials: ${MOVIES_AND_SPECIALS.length}`);
