import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Lightbulb, Users, Copy, LogOut, RefreshCw, Crown, Check, X as XIcon, Trophy } from 'lucide-react';
import { supabase } from './supabaseClient';

// ---------------------------------------------------------------------------
// Word bank: [WORD, clue]
// ---------------------------------------------------------------------------
const WORD_BANK = [
  // 4-letter
  ['ECHO', 'Canyon reply'], ['IRIS', "Eye's colored ring"],
  ['OMEN', 'Portent'], ['YOGA', "Downward Dog discipline"],
  ['HAZE', "Can't-quite-see-clearly state"], ['NOVA', "Star's sudden flare-up"],
  ['ONYX', 'Banded black gem'], ['ECRU', 'Unbleached linen shade'],
  ['OGRE', 'Fee-fi-fo-fum figure'], ['ZEST', "Citrus peel's flavor bit"],
  ['YURT', "Nomad's portable round home"], ['GIST', 'The nub of it'],
  ['GAWK', 'Stare rudely'], ['MYTH', 'Widely believed falsehood'],
  ['ONUS', 'Burden of proof, say'], ['WISP', 'Thin trace of smoke'],
  ['ZANY', 'Wackily comic'], ['IDLE', 'Not in gear'],
  // 5-letter
  ['LARVA', 'Grub, before it grows up'], ['MIRTH', 'Merriment'],
  ['PROSE', 'Writing that skips the meter'], ['QUAIL', 'Lose one\u2019s nerve'],
  ['RIVET', 'Hold spellbound'], ['SHARD', 'Broken pottery bit'],
  ['TRYST', 'Secret rendezvous'], ['VIXEN', 'Cunning female fox'],
  ['WHISK', 'Zip away, or a kitchen tool'], ['XENON', 'Gas in some headlights'],
  ['ZEBRA', 'Ref, to some athletes'], ['ABYSS', 'Bottomless chasm'],
  ['BRINE', 'Pickling bath'], ['CACHE', 'Hidden stockpile'],
  ['DERBY', 'Hat, or a big race'], ['ELUDE', 'Slip past cleverly'],
  ['FJORD', 'Norway inlet'], ['GORGE', 'Ravine, or overeat'],
  ['HINGE', "Door's swing point"], ['IDIOM', '"Kick the bucket," e.g.'],
  ['JOUST', 'Lance-first duel'], ['KNEAD', 'Work like dough'],
  ['LATCH', 'Grab hold of, with "onto"'], ['MAUVE', 'Pale purple hue'],
  ['NICHE', 'Cozy specialty market'], ['OPINE', 'Voice a view'],
  ['PLUME', 'Rising smoke column'], ['QUIRK', 'Odd little habit'],
  ['ROVER', 'Wandering explorer, or a dog\u2019s name'], ['STOIC', 'Unmoved by pain'],
  ['TAWNY', 'Sandy-brown shade'], ['USURP', 'Seize power unlawfully'],
  ['VENOM', 'Snake\u2019s bite payload'], ['WRATH', 'Fury'],
  ['YOKEL', 'Country bumpkin'], ['ZESTY', 'Full of tang'],
  ['ADAGE', 'Old saying'], ['BLURB', 'Book jacket puff piece'],
  ['CRYPT', 'Underground burial vault'], ['DOGMA', 'Unquestioned doctrine'],
  ['EPOCH', 'Notable stretch of time'], ['FEIGN', 'Fake it'],
  ['GLYPH', 'Carved symbol'], ['HOVEL', 'Squalid little dwelling'],
  ['IMBUE', 'Fill through and through'], ['JADED', 'Worn out by excess'],
  // 6-letter
  ['ABACUS', 'Bead-based counter'], ['BANDIT', 'Stagecoach robber'],
  ['CIPHER', 'Secret code, or a nobody'], ['DOCILE', 'Easily led'],
  ['ENIGMA', 'Head-scratcher'], ['FALTER', 'Lose one\u2019s footing, figuratively'],
  ['GAMBIT', 'Opening chess sac'], ['HERMIT', 'Cave-dwelling recluse'],
  ['IMPISH', 'Mischievously cute'], ['KIMONO', 'Sash-tied Japanese robe'],
  ['LEGACY', 'What one leaves behind'], ['MYSTIC', 'Seeker of hidden truths'],
  ['NOMADS', 'Wanderers with no fixed address'], ['ORACLE', 'Ancient fortune-teller'],
  ['PLACID', 'Undisturbed, like a lake'], ['QUORUM', 'Meeting\u2019s minimum headcount'],
  ['RANSOM', "Kidnapper's demand"], ['SPRUCE', 'Tidy up, with "up"'],
  ['TANGLE', 'Snarled mess'], ['UNRAVEL', 'Come apart at the seams'],
  ['WIDGET', 'Generic gizmo'], ['ZEALOT', 'True believer, and then some'],
  ['ABSURD', 'Laughably illogical'], ['BEACON', 'Guiding light'],
  ['CANOPY', "Forest's leafy ceiling"], ['DECREE', 'Ruler\u2019s edict'],
  ['ELIXIR', 'Cure-all potion'], ['FUMBLE', 'Drop the ball, literally or not'],
  ['GROTTO', 'Scenic little cave'], ['HAGGLE', 'Bargain hard'],
  ['ICICLE', 'Frozen drip'], ['JARGON', 'Insider lingo'],
  ['KIOSK', 'Small vendor\u2019s stand'], ['LAGOON', 'Shallow reef-sheltered water'],
  ['MEAGER', 'Skimpy'], ['NESTLE', 'Cuddle in snugly'],
  ['OBLONG', 'Longer than it is wide'], ['PALTRY', 'Insultingly small'],
  ['QUAINT', 'Charmingly old-fashioned'], ['RECOIL', 'Flinch back'],
  ['SCHEME', 'Devious plan'], ['THRIVE', 'Do more than survive'],
  ['UNWIND', 'Decompress'], ['VOYAGE', 'Long sea journey'],
  ['WHITTLE', 'Carve down, bit by bit'], ['YEARLY', 'Once every 365 days'],
  // 7-letter
  ['BANQUET', 'Lavish spread'], ['DILEMMA', 'Pick-your-poison choice'],
  ['ECLIPSE', 'Sun-blocking spectacle'], ['GALLERY', 'Curated art space'],
  ['IMAGERY', "A poem's mental pictures"], ['JUGGLER', 'Keeps several in the air'],
  ['KINDRED', 'Related in spirit'], ['LULLABY', 'Cradle-side song'],
  ['MIRACLE', 'Wonder beyond explaining'], ['NOURISH', 'Feed and sustain'],
  ['OBLIQUE', 'Slanted, or indirect'], ['PAGEANT', 'Elaborate staged contest'],
  ['RAMPART', 'Fortress wall'], ['SATCHEL', 'Shoulder-slung bag'],
  ['TANGENT', 'Off-topic detour'], ['ABSTAIN', 'Sit one out, on principle'],
  ['BENEFIT', 'Fundraising event, or a perk'], ['CRUCIAL', 'Absolutely essential'],
  ['DECADENT', 'Sinfully indulgent'], ['ENVELOP', 'Wrap all around'],
  ['FICKLE', 'Prone to changing one\u2019s mind'], ['GRANDEUR', 'Sheer magnificence'],
  ['HEXAGON', 'Honeycomb cell shape'], ['IMPULSE', 'Sudden urge'],
  ['JOVIAL', 'Full of good cheer'], ['KINDLE', 'Spark a fire, or a flame of interest'],
  ['LATTICE', 'Crisscrossed lattice-work pattern'], ['MURMUR', 'Barely audible sound'],
  ['NEUTRAL', 'Taking no sides'], ['OUTLAST', 'Outlive the competition'],
  ['PRUDENT', 'Wisely cautious'], ['QUIBBLE', 'Nitpick over trifles'],
  ['RESTORE', 'Bring back to former glory'], ['SEVERAL', 'More than a couple'],
  ['TEXTURE', 'Feel to the touch'], ['UNVEIL', 'Reveal for the first time'],
  ['VERSION', 'One take among many'], ['WAYWARD', 'Willfully off-course'],
  // 8-letter
  ['ABSOLUTE', 'Unconditional, no exceptions'], ['DILIGENT', 'Painstakingly careful'],
  ['ELOQUENT', 'Silver-tongued'], ['GRATUITY', 'Extra left for good service'],
  ['HARMONIC', 'Pleasingly in tune'], ['INCUBATE', 'Keep warm until hatched'],
  ['MAJESTIC', 'Grand and dignified'], ['OBSTACLE', 'What stands in the way'],
  ['PARADIGM', 'Textbook example, or a model'], ['QUIETUDE', 'Untroubled stillness'],
  ['RESONATE', 'Strike a chord, figuratively'], ['TENACITY', 'Bulldog grip on a goal'],
  ['UBIQUITY', 'State of being everywhere at once'], ['VIGOROUS', 'Full of pep'],
  ['ABDICATE', 'Step down from the throne'], ['CANDIDLY', 'Without sugarcoating'],
  ['DECEPTIVE', 'Misleading'], ['EMULATE', 'Model oneself after'],
  ['FORTRESS', 'Heavily defended stronghold'], ['GENEROUS', 'Free with what one has'],
  ['HEIRLOOM', 'Passed-down keepsake'], ['ILLUSION', 'Trick of the eye'],
  ['JUBILANT', 'Bursting with joy'], ['LEGIBLE', 'Easy to make out'],
  ['MERCURIAL', 'Prone to sudden moods'], ['NOVELIST', 'Author of long fiction'],
  ['OVERTURE', "Opera's opening piece"], ['PLAUSIBLE', 'Believable, on its face'],
  // 9-letter
  ['ABUNDANCE', 'No shortage at all'], ['DEXTERITY', 'Nimble-fingered skill'],
  ['ENIGMATIC', 'Cryptically puzzling'], ['GRATITUDE', 'Thanks, deeply felt'],
  ['JUXTAPOSE', 'Set side by side, for contrast'], ['LABYRINTH', 'Maze with a minotaur, maybe'],
  ['MAGNITUDE', 'Sheer scale of it'], ['NOSTALGIA', 'Wistful longing for the past'],
  ['PERSEVERE', 'Push through, no matter what'], ['RESILIENT', 'Quick to bounce back'],
  ['SANCTUARY', 'Safe haven'], ['TRANQUIL', 'Free of disturbance'],
  ['UNDERDOG', 'Unlikely favorite'], ['VANQUISH', 'Defeat decisively'],
  ['WHIMSICAL', 'Playfully fanciful'],
];


// Short, easy, everyday words used only to pack leftover gaps after the
// main puzzle is built. The main WORD_BANK starts at 4 letters, so 3-letter
// gaps — the most common leftover shape in any crossword — could never be
// filled at all before this existed. These are deliberately easy: the goal
// here is coverage (fitting whatever gap shape comes up), not difficulty.
const FILLER_BANK = [
  ['CAT', 'Litter box user'], ['DOG', 'Fetch enthusiast'], ['SUN', 'Sole star of our system'],
  ['RUN', 'Marathon activity, briefly'], ['SEA', 'Seven ___s'], ['TEA', 'British afternoon ritual'],
  ['BUS', 'Yellow ride, for some kids'], ['CAR', 'Garage occupant'], ['HAT', "Magician's rabbit source"],
  ['BAT', "Cave-dweller, or a Louisville Slugger"], ['RAT', 'Lab maze regular'], ['MAP', 'GPS predecessor'],
  ['CUP', 'Trophy, in brief'], ['PEN', 'Mightier than the sword, they say'], ['BOX', 'Ballot ___'],
  ['FOX', 'Henhouse intruder'], ['OWL', 'Wise bird, stereotypically'], ['BEE', 'Hive worker'],
  ['ANT', 'Colony builder'], ['EGG', 'Omelet starter'], ['ICE', 'Rink surface'],
  ['SKY', "Limitless ceiling, so to speak"], ['ZOO', 'Exhibit-filled park'], ['TOY', 'Under the tree, at Christmas'],
  ['JOY', 'Opposite of sorrow'], ['ARM', "Sleeve's contents"], ['LEG', "Table support, or a body part"],
  ['EAR', "Corn's covering"], ['EYE', "Storm's calm center"], ['LIP', 'Balm\u2019s target'],
  ['JAW', "Boxer's target"], ['RIB', "Adam's donation, in Genesis"], ['HIP', 'Where a holster sits'],
  ['TOE', 'Stubbed digit'], ['WEB', "Spider's snare, or an online network"], ['NET', "Basketball hoop's accessory"],
  ['MUD', "Rainy day's puddle base"], ['FOG', "Headlight-piercing haze"], ['RAIN', "Umbrella's reason for being"],
  ['SNOW', "Ski slope's coating"], ['WIND', "Sail's power source"], ['LEAF', "Autumn's falling reminder"],
  ['TREE', "Ring-counting subject"], ['ROOT', "Family tree's base"], ['SEED', 'Future flower, packaged'],
  ['BARN', "Hayloft's home"], ['FARM', "Tractor's turf"], ['GATE', 'Boarding area, at an airport'],
  ['ROAD', "Trip's paved path"], ['LAKE', "Cabin's neighbor, often"], ['HILL', "Sledder's slope"],
  ['ROCK', "Genre, or a garden border material"], ['SAND', "Hourglass filler"], ['WAVE', "Surfer's target"],
  ['MOON', "Tide's puppeteer"], ['STAR', "Constellation piece"], ['CLOUD', "Rain's origin"],
  ['LAMP', "Genie's home, in fiction"], ['DESK', "Homework headquarters"], ['DOOR', 'Knock before entering here'],
  ['WALL', "Picture hanger's target"], ['ROOF', 'Shingled cover'], ['FLOOR', 'Where you drop things'],
  ['BOOK', 'Bedtime companion'], ['PAGE', 'Turn it to keep reading'], ['NOTE', 'Sticky reminder'],
  ['SONG', "Radio's offering"], ['TUNE', 'Whistled melody'], ['DRUM', "Marching band's beat-keeper"],
  ['BELL', 'Recess signal'], ['HORN', "Traffic jam's soundtrack"], ['FLAG', "Finish line's marker, in racing"],
  ['SHIP', 'Titanic, for one'], ['BOAT', "Marina's occupant"], ['DOCK', "Gangplank's destination"],
  ['FISH', "Aquarium's resident"], ['CRAB', 'Sideways walker'], ['SHARK', 'Fin above water, ominously'],
  ['DUCK', "Pond paddler"], ['HEN', "Coop resident"], ['COW', "Dairy's source"],
  ['PIG', 'Mud bath enthusiast'], ['GOAT', 'Petting zoo headbutter'], ['LAMB', 'Springtime farm baby'],
  ['DEER', "Headlights' frequent victim"], ['BEAR', "Cave's winter sleeper"], ['WOLF', "Full moon's howler"],
  ['LION', "Savanna's apex predator"], ['SEAL', 'Circus balancer, often'], ['FROG', "Lily pad's occupant"],
  ['CAKE', 'Candle holder, on a birthday'], ['PIE', "Thanksgiving's sweet finale"], ['JAM', 'Toast topper'],
  ['MILK', "Cereal's companion"], ['RICE', "Sushi's base"], ['SOUP', "Can opener's target"],
  ['CORN', "Cob's coating"], ['BEAN', "Chili's staple"], ['NUT', "Squirrel's stash item"],
  ['SALT', "Pretzel's coating"], ['MEAT', "Butcher's specialty"], ['CHEF', "Kitchen's head honcho"],
  ['COOK', 'Recipe follower'], ['PLAY', "Theater's offering"], ['GAME', 'Board ___ night'],
  ['TEAM', "Locker room's occupants"], ['BALL', "Diamond's centerpiece, in baseball"], ['GOAL', "Net's target"],
  ['RACE', "Checkered flag's finale"], ['WIN', "Trophy's reward"], ['LOSE', 'Underdog\u2019s fate, often'],
  ['CAMP', "S'mores site"], ['TENT', "Backyard sleepover's shelter"], ['HIKE', "Trailhead's activity"],
  ['PATH', "Least resistance's route"], ['GYM', "Treadmill's home"], ['SWIM', "Pool's main activity"],
  ['JUMP', "Hurdle's requirement"], ['WALK', "Dog's daily need"], ['TALK', 'Small ___'],
  ['SING', "Shower's common activity"], ['DANCE', "Wedding reception's staple"], ['SMILE', "Photo's cue"],
  ['LAUGH', "Sitcom's goal"], ['CRY', "Onion's effect"], ['REST', "Doctor's common prescription"],
  ['SLEEP', "Bear's winter activity"], ['WAKE', "Alarm's purpose"], ['DREAM', "REM cycle's production"],
  ['CLOCK', "Grandfather's timepiece"], ['TIME', "Sand's flow, in an hourglass"], ['YEAR', "Calendar's full cycle"],
  ['WEEK', "Payday's usual interval"], ['HOUR', "Traffic's rush period"], ['DAY', "Groundhog's repeated one, in film"],
  ['NIGHT', "Owl's active period"], ['DAWN', "Rooster's cue"], ['DUSK', "Fireflies' cue"],
];

const BOARD_SIZES = {
  small: { label: 'Small', sub: '~10 words', target: 10 },
  medium: { label: 'Medium', sub: '~18 words', target: 18 },
  large: { label: 'Large', sub: '~28 words', target: 28 },
};

// ---------------------------------------------------------------------------
// Crossword generation
// ---------------------------------------------------------------------------
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// `owner[cellKey]` tracks which direction(s) already have a word claiming
// that cell — {A: true} and/or {D: true}. A cell can belong to at most one
// across word and at most one down word; two words sharing a direction at
// the same cell is never valid, even if their letters happen to agree.
function tryPlace(grid, owner, word, row, col, dir) {
  const cells = [];
  for (let i = 0; i < word.length; i++) {
    const r = dir === 'A' ? row : row + i;
    const c = dir === 'A' ? col + i : col;
    const key = `${r},${c}`;
    if (owner[key] && owner[key][dir]) return null;
    const existing = grid[key];
    if (existing) {
      if (existing.letter !== word[i]) return null;
    } else if (dir === 'A') {
      if (grid[`${r - 1},${c}`] || grid[`${r + 1},${c}`]) return null;
    } else {
      if (grid[`${r},${c - 1}`] || grid[`${r},${c + 1}`]) return null;
    }
    cells.push({ r, c, letter: word[i] });
  }
  if (dir === 'A') {
    if (grid[`${row},${col - 1}`] || grid[`${row},${col + word.length}`]) return null;
  } else {
    if (grid[`${row - 1},${col}`] || grid[`${row + word.length},${col}`]) return null;
  }
  return cells;
}

function generateCrossword(bank, target = 12) {
  const pool = shuffle(bank);
  const grid = {};
  const owner = {};
  const words = [];
  const [w0, c0] = pool[0];
  for (let i = 0; i < w0.length; i++) {
    grid[`0,${i}`] = { letter: w0[i] };
    owner[`0,${i}`] = { A: true };
  }
  words.push({ word: w0, clue: c0, row: 0, col: 0, dir: 'A' });
  let minR = 0, maxR = 0, minC = 0, maxC = w0.length - 1;

  const used = new Set([w0]);
  let remaining = pool.slice(1).filter(([w]) => !used.has(w));

  // Pass A: each leftover word crosses one existing word, at whichever spot
  // grows the overall footprint (width + height) the least. This builds the
  // skeleton without letting it sprawl into a long ribbon.
  // Two different words can never legally start at the same cell in the
  // same direction (e.g. a longer word placed as a prefix-extension of a
  // shorter one already there) — real crosswords never allow that, and it
  // breaks clue numbering (two entries would collide on the same number).
  function startsCollide(row, col, dir) {
    return words.some((w) => w.row === row && w.col === col && w.dir === dir);
  }

  function crossingPass() {
    let progress = true;
    let added = false;
    while (words.length < target && remaining.length > 0 && progress) {
      progress = false;
      const stillRemaining = [];
      for (const [word, clue] of remaining) {
        if (words.length >= target || used.has(word)) { continue; }
        let best = null;
        for (const pw of words) {
          for (let i = 0; i < word.length; i++) {
            for (let j = 0; j < pw.word.length; j++) {
              if (word[i] !== pw.word[j]) continue;
              const dir = pw.dir === 'A' ? 'D' : 'A';
              const row = dir === 'D' ? pw.row - i : pw.row + j;
              const col = dir === 'D' ? pw.col + j : pw.col - i;
              if (startsCollide(row, col, dir)) continue;
              const cells = tryPlace(grid, owner, word, row, col, dir);
              if (!cells) continue;
              let nr0 = minR, nr1 = maxR, nc0 = minC, nc1 = maxC;
              cells.forEach((cell) => {
                nr0 = Math.min(nr0, cell.r); nr1 = Math.max(nr1, cell.r);
                nc0 = Math.min(nc0, cell.c); nc1 = Math.max(nc1, cell.c);
              });
              const score = (nr1 - nr0 + 1) + (nc1 - nc0 + 1);
              if (!best || score < best.score) best = { row, col, dir, cells, score, nr0, nr1, nc0, nc1 };
            }
          }
        }
        if (best) {
          best.cells.forEach((cell) => {
            const k = `${cell.r},${cell.c}`;
            grid[k] = { letter: cell.letter };
            owner[k] = { ...owner[k], [best.dir]: true };
          });
          words.push({ word, clue, row: best.row, col: best.col, dir: best.dir });
          used.add(word);
          minR = best.nr0; maxR = best.nr1; minC = best.nc0; maxC = best.nc1;
          progress = true; added = true;
        } else {
          stillRemaining.push([word, clue]);
        }
      }
      remaining = stillRemaining;
    }
    return added;
  }

  // Pass B: densify. Pass A only lets each word touch the grid at one
  // crossing point, which is why it stays sparse — real crossword grids
  // have most letters shared by both an across and a down word. So scan
  // every position inside the current footprint (no growth) and pack in
  // any leftover word that fits and connects to what's already there.
  function fillPass(maxDensity = 1) {
    // Density must be computed from LIVE bounds each time, not a snapshot
    // taken once at the start — see the bounds-tracking note below.
    const density = () => Object.keys(grid).length / ((maxR - minR + 1) * (maxC - minC + 1));
    let progress = true;
    let added = false;
    while (remaining.length > 0 && progress && density() < maxDensity) {
      progress = false;
      const stillRemaining = [];
      for (const [word, clue] of remaining) {
        if (used.has(word) || density() >= maxDensity) continue;
        let best = null;
        for (const dir of ['A', 'D']) {
          for (let r = minR; r <= maxR; r++) {
            for (let c = minC; c <= maxC; c++) {
              if (startsCollide(r, c, dir)) continue;
              const cells = tryPlace(grid, owner, word, r, c, dir);
              if (!cells) continue;
              const overlap = cells.filter((cell) => grid[`${cell.r},${cell.c}`]).length;
              if (overlap === 0) continue; // must connect to the existing puzzle, not float free
              if (!best || overlap > best.overlap) best = { row: r, col: c, dir, cells, overlap };
            }
          }
        }
        if (best) {
          best.cells.forEach((cell) => {
            const k = `${cell.r},${cell.c}`;
            grid[k] = { letter: cell.letter };
            owner[k] = { ...owner[k], [best.dir]: true };
            // BUG FIX: the (r, c) loop above only bounds the word's
            // *starting* cell — a word can still extend past the current
            // edge before hitting the isolation-boundary check in
            // tryPlace. Without updating the tracked bounds here, those
            // extra cells get written into `grid` correctly but the final
            // rows/cols the renderer uses never grow to include them, so
            // part of the word silently never gets drawn on screen.
            minR = Math.min(minR, cell.r); maxR = Math.max(maxR, cell.r);
            minC = Math.min(minC, cell.c); maxC = Math.max(maxC, cell.c);
          });
          words.push({ word, clue, row: best.row, col: best.col, dir: best.dir });
          used.add(word);
          progress = true; added = true;
        } else {
          stillRemaining.push([word, clue]);
        }
      }
      remaining = stillRemaining;
    }
    return added;
  }

  // Alternate: infill can open up letters that let a previously-stuck word
  // finally cross something, and a fresh crossing can open up new gaps to
  // pack. Keep alternating until a full round adds nothing.
  for (let round = 0; round < 4; round++) {
    const a = crossingPass();
    const b = fillPass();
    if (!a && !b) break;
  }

  // Final pass: pack any leftover gaps with short, easy filler words. This
  // is the biggest single lever for density, since the main word bank
  // starts at 4 letters — 3-letter gaps (the most common leftover shape)
  // were literally unfillable until now. Capped so the clue list doesn't
  // balloon past what's reasonable to scroll through on a phone.
  remaining = FILLER_BANK.filter(([w]) => !used.has(w));
  fillPass(0.85);

  const newGrid = {};
  Object.entries(grid).forEach(([k, v]) => {
    const [r, c] = k.split(',').map(Number);
    newGrid[`${r - minR},${c - minC}`] = v;
  });
  words.forEach((w) => { w.row -= minR; w.col -= minC; });

  const starts = new Map();
  words.forEach((w) => starts.set(`${w.row},${w.col}`, null));
  const sortedKeys = [...starts.keys()].sort((a, b) => {
    const [ar, ac] = a.split(',').map(Number);
    const [br, bc] = b.split(',').map(Number);
    return ar - br || ac - bc;
  });
  sortedKeys.forEach((k, i) => starts.set(k, i + 1));
  words.forEach((w) => {
    w.number = starts.get(`${w.row},${w.col}`);
    w.id = `${w.dir}${w.number}`;
  });

  return { grid: newGrid, words, rows: maxR - minR + 1, cols: maxC - minC + 1 };
}

// Runs the generator a few times and keeps the most compact result, since
// a single random attempt can occasionally land in a lopsided local optimum.
function generateBestCrossword(bank, target = 12, attempts = 6) {
  let best = null;
  for (let i = 0; i < attempts; i++) {
    const puzzle = generateCrossword(bank, target);
    const letters = puzzle.words.reduce((sum, w) => sum + w.word.length, 0);
    const density = letters / (puzzle.rows * puzzle.cols);
    const worstDim = Math.max(puzzle.rows, puzzle.cols);
    if (!best || density > best.density || (density === best.density && worstDim < best.worstDim)) {
      best = { puzzle, density, worstDim };
    }
  }
  return best.puzzle;
}

function wordCellKeys(word) {
  const keys = [];
  for (let i = 0; i < word.word.length; i++) {
    const r = word.dir === 'A' ? word.row : word.row + i;
    const c = word.dir === 'A' ? word.col + i : word.col;
    keys.push(`${r},${c}`);
  }
  return keys;
}

function drawRack(puzzle, revealed) {
  const emptyKeys = Object.keys(puzzle.grid).filter((k) => !revealed[k]);
  if (emptyKeys.length === 0) return [];
  const shuffledKeys = shuffle(emptyKeys);
  const letters = [];
  for (let i = 0; i < 5; i++) letters.push(puzzle.grid[shuffledKeys[i % shuffledKeys.length]].letter);
  return shuffle(letters);
}

function makeGameId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = '';
  for (let i = 0; i < 5; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

// ---------------------------------------------------------------------------
// Storage helpers (Supabase — see src/supabaseClient.js for setup)
// ---------------------------------------------------------------------------
async function loadGame(id, attempts = 3) {
  for (let i = 0; i < attempts; i++) {
    try {
      const { data, error } = await supabase.from('games').select('state').eq('id', id).maybeSingle();
      if (error) throw error;
      return data ? JSON.parse(data.state) : null;
    } catch {
      if (i < attempts - 1) await new Promise((r) => setTimeout(r, 350));
    }
  }
  return null;
}
async function saveGame(id, state) {
  try {
    const { error } = await supabase.from('games').upsert({ id, state: JSON.stringify(state) });
    if (error) throw error;
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function CrisscrossGame() {
  const [screen, setScreen] = useState('home'); // home | lobby | game
  const [playerName, setPlayerName] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [boardSize, setBoardSize] = useState('medium');
  const [joinCode, setJoinCode] = useState('');
  const [gameId, setGameId] = useState('');
  const [state, setStateData] = useState(null);
  const [error, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [staged, setStaged] = useState({}); // cellKey -> { letter, rackIdx } — placed but not yet scored
  const [flash, setFlash] = useState({}); // cellKey -> true/false, brief post-submit feedback
  const [copied, setCopied] = useState(false);
  const pollRef = useRef(null);

  const refresh = useCallback(async () => {
    if (!gameId) return;
    const g = await loadGame(gameId);
    if (g) {
      setStateData(g);
      if (g.started && screen === 'lobby') setScreen('game');
    }
  }, [gameId, screen]);

  useEffect(() => {
    if (screen === 'home') { clearInterval(pollRef.current); return; }
    refresh();
    pollRef.current = setInterval(refresh, 2500);
    return () => clearInterval(pollRef.current);
  }, [screen, refresh]);

  async function handleCreate() {
    const name = nameInput.trim();
    if (!name) { setErrorMsg('Enter your name first.'); return; }
    setBusy(true);
    setErrorMsg('');
    const id = makeGameId();
    const puzzle = generateBestCrossword(WORD_BANK, BOARD_SIZES[boardSize].target);
    const newState = {
      id, createdAt: Date.now(), started: false,
      players: [name], turnIndex: 0, puzzle,
      revealed: {}, completedWords: [], scores: { [name]: 0 },
      rack: null, rackOwner: null, turnStats: { correct: 0, wrong: 0 },
      gameOver: false,
    };
    const saved = await saveGame(id, newState);
    if (!saved) {
      setErrorMsg("Couldn't save the game — check your connection and try again.");
      setBusy(false);
      return;
    }
    // Verify the write actually landed in shared storage before handing out
    // a room code. Without this, a silent storage failure would still show
    // a working-looking lobby with a code nobody else could ever join —
    // exactly the "no game found" bug this is meant to catch early.
    const verify = await loadGame(id);
    if (!verify || verify.id !== id) {
      setErrorMsg("Created the game, but couldn't confirm it saved. Check that supabaseClient.js has your real Supabase URL/key and that the games table exists (see README). Try again.");
      setBusy(false);
      return;
    }
    setPlayerName(name); setGameId(id); setStateData(newState);
    setErrorMsg(''); setBusy(false); setScreen('lobby');
  }

  async function handleJoin() {
    const name = nameInput.trim();
    const code = joinCode.trim().toUpperCase();
    if (!name || !code) { setErrorMsg('Enter your name and a room code.'); return; }
    setBusy(true);
    const g = await loadGame(code);
    if (!g) { setErrorMsg('No game found with that code.'); setBusy(false); return; }
    if (!g.players.includes(name)) {
      if (g.started) { setErrorMsg('That game has already started.'); setBusy(false); return; }
      g.players.push(name);
      g.scores[name] = 0;
      const saved = await saveGame(code, g);
      if (!saved) {
        setErrorMsg("Couldn't join — the save didn't go through. Check your connection and try again.");
        setBusy(false);
        return;
      }
      // Verify the host (and everyone else) will actually see this join
      const verify = await loadGame(code);
      if (!verify || !verify.players.includes(name)) {
        setErrorMsg("Joined locally, but couldn't confirm it saved. Check the Supabase setup (see README) — the games table and RLS policies need to be in place.");
        setBusy(false);
        return;
      }
    }
    setPlayerName(name); setGameId(code); setStateData(g);
    setErrorMsg(''); setBusy(false); setScreen('lobby');
  }

  async function handleStart() {
    setBusy(true);
    let g = await loadGame(gameId);
    if (!g) g = state; // fall back to local copy if the fetch races the initial save
    if (!g) { setErrorMsg('Could not start the game — check your connection and try again.'); setBusy(false); return; }
    g.started = true;
    const ok = await saveGame(gameId, g);
    setStateData(g); setScreen('game'); setBusy(false);
    if (!ok) setErrorMsg('Started locally — other players may take a moment to sync.');
  }

  function copyCode() {
    try { navigator.clipboard.writeText(gameId); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  }

  const currentPlayer = state && state.players[state.turnIndex % state.players.length];
  const isMyTurn = state && state.started && !state.gameOver && currentPlayer === playerName;

  // Safety net: clear any staged-but-unsubmitted letters if the turn moves
  // on without us (e.g. a stale rack index would otherwise dangle).
  useEffect(() => {
    setStaged({});
    setSelectedIdx(null);
  }, [state?.turnIndex, state?.rackOwner]);

  // Ensure a rack exists for the active player — use local state, don't re-fetch
  useEffect(() => {
    if (!isMyTurn || !state) return;
    if (state.rack && state.rackOwner === playerName) return;
    if (state.players[state.turnIndex % state.players.length] !== playerName) return;
    (async () => {
      const g = { ...state, revealed: { ...state.revealed }, scores: { ...state.scores } };
      const rack = drawRack(g.puzzle, g.revealed);
      if (rack.length === 0) { g.gameOver = true; await saveGame(gameId, g); setStateData(g); return; }
      g.rack = rack; g.rackOwner = playerName; g.turnStats = { correct: 0, wrong: 0 };
      await saveGame(gameId, g);
      setStateData(g);
    })();
  }, [isMyTurn, gameId, playerName, state]);

  async function advanceTurn(g) {
    g.turnIndex += 1; g.rack = null; g.rackOwner = null; g.turnStats = { correct: 0, wrong: 0 };
    await saveGame(gameId, g);
    setStateData(g);
  }

  // Tap a cell: if it already holds a staged (unscored) letter, tapping it
  // again pulls that letter back to the rack. Otherwise, if a rack letter
  // is selected, it gets staged onto this cell — visible on the board but
  // not yet scored, so the player can freely change their mind.
  function handleCellTap(cellKey) {
    if (!isMyTurn || !state || state.revealed[cellKey]) return;
    if (staged[cellKey]) {
      setStaged((prev) => { const next = { ...prev }; delete next[cellKey]; return next; });
      return;
    }
    if (selectedIdx === null) return;
    setStaged((prev) => ({ ...prev, [cellKey]: { letter: state.rack[selectedIdx], rackIdx: selectedIdx } }));
    setSelectedIdx(null);
  }

  // Tap a rack tile: if that letter is already staged on the board, tapping
  // it recalls the letter instead of selecting it again.
  function handleRackTap(i) {
    const stagedEntry = Object.entries(staged).find(([, v]) => v.rackIdx === i);
    if (stagedEntry) {
      setStaged((prev) => { const next = { ...prev }; delete next[stagedEntry[0]]; return next; });
      return;
    }
    setSelectedIdx(i);
  }

  function clearStaged() {
    setStaged({});
    setSelectedIdx(null);
  }

  // Score everything currently staged in one batch, then end the turn.
  // Any rack letters never staged this turn are simply discarded, same as
  // the old "end turn early" behavior.
  async function submitTurn() {
    if (!isMyTurn || !state) return;
    const g = { ...state, revealed: { ...state.revealed }, scores: { ...state.scores } };
    const entries = Object.entries(staged);
    const flashMap = {};
    let wrongCount = 0;

    entries.forEach(([cellKey, { letter }]) => {
      const correct = g.puzzle.grid[cellKey].letter === letter;
      flashMap[cellKey] = correct;
      if (correct) {
        g.revealed[cellKey] = letter;
        g.scores[playerName] = (g.scores[playerName] || 0) + 1;
      } else {
        g.scores[playerName] = (g.scores[playerName] || 0) - 1;
        wrongCount += 1;
      }
    });

    g.puzzle.words.forEach((w) => {
      if (g.completedWords.includes(w.id)) return;
      const keys = wordCellKeys(w);
      if (keys.every((k) => g.revealed[k])) {
        g.completedWords = [...g.completedWords, w.id];
        g.scores[playerName] += w.word.length;
      }
    });

    // Bonus only applies if every rack letter was staged and none were wrong
    if (state.rack.length > 0 && entries.length === state.rack.length && wrongCount === 0) {
      g.scores[playerName] += 5;
    }

    const allRevealed = Object.keys(g.puzzle.grid).every((k) => g.revealed[k]);
    if (allRevealed) g.gameOver = true;

    setFlash(flashMap);
    setTimeout(() => setFlash({}), 600);
    setStaged({});
    setSelectedIdx(null);

    if (!g.gameOver) {
      await advanceTurn(g);
    } else {
      await saveGame(gameId, g);
      setStateData(g);
    }
  }

  function leaveGame() {
    setScreen('home'); setGameId(''); setStateData(null); setSelectedIdx(null);
    setNameInput(playerName); setJoinCode(''); setErrorMsg('');
  }

  // ---- Rendering ----
  if (screen === 'home') {
    return (
      <div className="min-h-screen bg-blue-950 p-6 flex justify-center">
        <div className="w-full max-w-sm pt-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-400 mb-4 shadow-lg">
              <span className="text-blue-950 font-serif font-black text-2xl">CX</span>
            </div>
            <h1 className="font-serif text-3xl font-black text-amber-50 tracking-tight">Crisscross</h1>
            <p className="text-blue-200 mt-1 text-sm">Fill the board. Beat the table.</p>
          </div>

          <div className="bg-white/70 rounded-2xl p-5 shadow-sm border border-amber-200">
            <label className="block text-xs font-semibold text-stone-500 mb-1 uppercase tracking-wide">Your name</label>
            <input
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleCreate(); }}
              placeholder="e.g. Sam"
              className="w-full px-3 py-2 rounded-lg border border-amber-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700 mb-4"
              maxLength={16}
            />

            <label className="block text-xs font-semibold text-stone-500 mb-1 uppercase tracking-wide">Board size</label>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {Object.entries(BOARD_SIZES).map(([key, opt]) => (
                <button
                  key={key}
                  onClick={() => setBoardSize(key)}
                  className={`py-2 rounded-lg border text-center transition ${boardSize === key ? 'bg-teal-700 border-teal-700 text-white' : 'bg-white border-amber-200 text-stone-800'}`}
                >
                  <p className="text-sm font-bold">{opt.label}</p>
                  <p className={`text-[10px] ${boardSize === key ? 'text-teal-100' : 'text-stone-400'}`}>{opt.sub}</p>
                </button>
              ))}
            </div>

            <button
              onClick={handleCreate}
              disabled={busy}
              className="w-full py-3 rounded-xl bg-teal-700 text-white font-bold shadow-sm active:scale-[0.98] transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {busy && <RefreshCw size={16} className="animate-spin" />}
              {busy ? 'Creating…' : 'Create a new game'}
            </button>

            <div className="flex items-center gap-3 my-4">
              <div className="h-px bg-amber-200 flex-1" />
              <span className="text-xs text-stone-400 font-semibold">OR JOIN</span>
              <div className="h-px bg-amber-200 flex-1" />
            </div>

            <input
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => { if (e.key === 'Enter') handleJoin(); }}
              placeholder="Room code"
              className="w-full px-3 py-2 rounded-lg border border-amber-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-600 mb-3 tracking-widest font-mono"
              maxLength={5}
            />
            <button
              onClick={handleJoin}
              disabled={busy}
              className="w-full py-3 rounded-xl bg-orange-600 text-white font-bold shadow-sm active:scale-[0.98] transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {busy && <RefreshCw size={16} className="animate-spin" />}
              {busy ? 'Joining…' : 'Join with code'}
            </button>

            {error && <p className="text-red-700 text-sm mt-3 text-center">{error}</p>}
          </div>
          <p className="text-center text-xs text-stone-400 mt-6">2–4 players &middot; auto-generated puzzle &middot; scores sync live</p>
        </div>
      </div>
    );
  }

  if (screen === 'lobby') {
    if (!state) return <div className="min-h-screen bg-blue-950 flex items-center justify-center text-blue-300">Loading…</div>;
    const isHost = state.players[0] === playerName;
    return (
      <div className="min-h-screen bg-blue-950 flex items-center justify-center p-6">
        <div className="w-full max-w-sm bg-white/70 rounded-2xl p-6 shadow-sm border border-amber-200">
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Room code</p>
          <div className="flex items-center gap-2 mb-6">
            <span className="font-mono text-3xl font-black text-stone-800 tracking-widest">{gameId}</span>
            <button onClick={copyCode} className="p-2 rounded-lg bg-amber-200 active:scale-95 transition">
              {copied ? <Check size={16} className="text-teal-700" /> : <Copy size={16} className="text-stone-800" />}
            </button>
          </div>

          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Players ({state.players.length})</p>
          <ul className="mb-6 space-y-2">
            {state.players.map((p, i) => (
              <li key={p} className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-amber-200">
                {i === 0 && <Crown size={14} className="text-amber-500" />}
                <span className="font-semibold text-stone-800">{p}</span>
                {p === playerName && <span className="text-xs text-stone-500">(you)</span>}
              </li>
            ))}
          </ul>

          {isHost ? (
            <button
              onClick={handleStart}
              disabled={busy}
              className="w-full py-3 rounded-xl bg-teal-700 text-white font-bold shadow-sm active:scale-[0.98] transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {busy && <RefreshCw size={16} className="animate-spin" />}
              {busy ? 'Starting…' : 'Start game'}
            </button>
          ) : (
            <p className="text-center text-sm text-stone-500 flex items-center justify-center gap-2">
              <RefreshCw size={14} className="animate-spin" /> Waiting for host to start…
            </p>
          )}
          {error && <p className="text-red-700 text-sm mt-3 text-center">{error}</p>}
          <button onClick={leaveGame} className="w-full py-2 mt-3 text-sm text-red-700 font-semibold">Leave</button>
        </div>
      </div>
    );
  }

  // ---- Game screen ----
  if (!state) return <div className="min-h-screen bg-blue-950 flex items-center justify-center text-blue-300">Loading…</div>;

  const { puzzle, revealed, completedWords, scores, players, turnIndex, rack, rackOwner, gameOver } = state;
  const cellPx = puzzle.cols > 20 ? 22 : puzzle.cols > 16 ? 26 : puzzle.cols > 12 ? 30 : puzzle.cols > 9 ? 34 : 38;
  const myRack = isMyTurn && rackOwner === playerName ? rack : null;
  const ranked = [...players].sort((a, b) => (scores[b] || 0) - (scores[a] || 0));

  return (
    <div className="min-h-screen bg-blue-950 pb-8">
      <div className="sticky top-0 z-10 bg-blue-950/95 backdrop-blur border-b border-blue-800 px-4 py-3 flex items-center justify-between">
        <button onClick={leaveGame} className="p-2 -ml-2 text-amber-50"><LogOut size={18} /></button>
        <span className="font-mono text-sm text-blue-200 tracking-widest">{gameId}</span>
        <button onClick={refresh} className="p-2 -mr-2 text-amber-50"><RefreshCw size={16} /></button>
      </div>

      {/* Scoreboard */}
      <div className="px-4 pt-3 flex gap-2 overflow-x-auto">
        {players.map((p) => (
          <div
            key={p}
            className={`shrink-0 px-3 py-2 rounded-xl border ${p === currentPlayer ? 'bg-teal-700 text-white border-teal-700' : 'bg-white/70 border-amber-200 text-stone-800'}`}
          >
            <p className="text-xs font-semibold opacity-80">{p}{p === playerName ? ' (you)' : ''}</p>
            <p className="font-serif font-black text-lg leading-none">{scores[p] || 0}</p>
          </div>
        ))}
      </div>

      <p className="text-center text-sm font-semibold text-blue-200 mt-3">
        {gameOver ? 'Puzzle complete!' : isMyTurn ? "Your turn — place a letter" : `${currentPlayer}'s turn`}
      </p>

      {/* Grid */}
      <div className="flex justify-center mt-3 px-2 overflow-x-auto">
        <div
          className="grid gap-[2px] bg-stone-800 p-[2px] rounded-lg shadow-md"
          style={{ gridTemplateColumns: `repeat(${puzzle.cols}, ${cellPx}px)` }}
        >
          {Array.from({ length: puzzle.rows }).map((_, r) =>
            Array.from({ length: puzzle.cols }).map((_, c) => {
              const key = `${r},${c}`;
              const cell = puzzle.grid[key];
              if (!cell) return <div key={key} style={{ width: cellPx, height: cellPx }} className="bg-blue-950" />;
              const startWord = puzzle.words.find((w) => w.row === r && w.col === c);
              const isRevealed = !!revealed[key];
              const stagedHere = staged[key];
              const flashState = flash[key]; // true / false / undefined
              return (
                <button
                  key={key}
                  onClick={() => handleCellTap(key)}
                  disabled={!isMyTurn || isRevealed}
                  style={{ width: cellPx, height: cellPx }}
                  className={`relative flex items-center justify-center font-serif font-black text-sm transition
                    ${isRevealed ? 'bg-amber-500 text-stone-800'
                      : stagedHere ? 'bg-teal-50 text-teal-800 border-2 border-dashed border-teal-600'
                      : 'bg-white text-transparent'}
                    ${flashState !== undefined ? (flashState ? 'ring-2 ring-teal-700' : 'ring-2 ring-orange-600') : ''}
                    ${isMyTurn && !isRevealed ? 'active:scale-95' : ''}`}
                >
                  {startWord && <span className="absolute top-0 left-0.5 text-[8px] font-sans font-bold text-stone-500">{startWord.number}</span>}
                  {isRevealed ? cell.letter : stagedHere ? stagedHere.letter : ''}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Rack */}
      {isMyTurn && !gameOver && (
        <div className="flex flex-col items-center mt-5 gap-2">
          <p className="text-xs text-blue-300">Tap a letter, then a cell to place it. Tap it again to undo.</p>
          <div className="flex gap-2">
            {(myRack || []).map((letter, i) => {
              const isPlaced = Object.values(staged).some((s) => s.rackIdx === i);
              return (
                <button
                  key={i}
                  onClick={() => handleRackTap(i)}
                  className={`w-11 h-11 rounded-lg font-serif font-black text-lg shadow-sm border-b-4 transition active:translate-y-0.5
                    ${isPlaced ? 'bg-teal-50 text-teal-700 border-teal-400 opacity-50'
                      : selectedIdx === i ? 'bg-teal-700 text-white border-teal-900'
                      : 'bg-amber-400 text-stone-800 border-amber-600'}`}
                >
                  {letter}
                </button>
              );
            })}
            {!myRack && <span className="text-sm text-blue-300">Drawing letters…</span>}
          </div>
          <div className="flex gap-4 mt-1">
            {Object.keys(staged).length > 0 && (
              <button onClick={clearStaged} className="text-xs font-semibold text-blue-300">Clear</button>
            )}
            <button onClick={submitTurn} className="text-xs font-bold text-teal-300">
              {Object.keys(staged).length > 0 ? `Submit (${Object.keys(staged).length})` : 'End turn'}
            </button>
          </div>
        </div>
      )}

      {gameOver && (
        <div className="mx-4 mt-6 bg-white/80 rounded-2xl p-5 border border-amber-200 text-center">
          <Trophy className="mx-auto text-amber-500 mb-2" size={28} />
          <p className="font-serif font-black text-xl text-stone-800 mb-2">
            {ranked[0]} wins with {scores[ranked[0]] || 0} points!
          </p>
          <ul className="text-sm text-stone-500">
            {ranked.map((p, i) => <li key={p}>{i + 1}. {p} — {scores[p] || 0}</li>)}
          </ul>
        </div>
      )}

      {/* Clues */}
      <div className="mx-4 mt-6 bg-white/60 rounded-2xl p-4 border border-amber-200">
        <p className="text-xs font-bold text-stone-500 uppercase tracking-wide mb-2">Clues</p>
        <div className="grid grid-cols-2 gap-x-4 text-sm">
          {['A', 'D'].map((dir) => (
            <div key={dir}>
              <p className="font-semibold text-stone-800 mb-1">{dir === 'A' ? 'Across' : 'Down'}</p>
              <ul className="space-y-1">
                {puzzle.words.filter((w) => w.dir === dir).sort((a, b) => a.number - b.number).map((w) => (
                  <li key={w.id} className={completedWords.includes(w.id) ? 'line-through text-stone-400' : 'text-stone-800'}>
                    {w.number}. {w.clue}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
