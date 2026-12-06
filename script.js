/* ==========================================================================
   DETECTIVE DESK — CORE GAME ENGINE & CASE ARCHIVES
   ========================================================================== */

'use strict';

// ============================================================================
// 1. RANKS, ACHIEVEMENTS, DAILY CHALLENGES & CASE ARCHIVE DATA
// ============================================================================

const RANKS = [
  { name: 'ROOKIE SLEUTH', minXp: 0 },
  { name: 'FIELD DETECTIVE', minXp: 500 },
  { name: 'SENIOR INSPECTOR', minXp: 1300 },
  { name: 'LEAD PROFILER', minXp: 2400 },
  { name: 'MASTER DETECTIVE', minXp: 3800 },
  { name: 'BUREAU LEGEND', minXp: 5500 }
];

const ACHIEVEMENTS = [
  { id: 'first_case', icon: '🔍', title: 'First Closure', desc: 'Solve your very first mystery case.' },
  { id: 'sharp_eye', icon: '👁️', title: 'Sharp Eye', desc: 'Inspect every piece of evidence in any case.' },
  { id: 'no_hints', icon: '🧠', title: 'Pure Deduction', desc: 'Solve a case with 0 hints used.' },
  { id: 'speed_sleuth', icon: '⏱️', title: 'Speed Sleuth', desc: 'Close a case with over 50% time remaining.' },
  { id: 'board_architect', icon: '🕸️', title: 'Board Architect', desc: 'Draw 4+ red threads on an investigation board.' },
  { id: 'perfect_verdict', icon: '⚖️', title: 'Ironclad Case', desc: 'Select the culprit and all key evidence items.' },
  { id: 'daily_operative', icon: '⚡', title: 'Daily Operative', desc: 'Complete a Daily Mystery Challenge.' },
  { id: 'master_desk', icon: '🏆', title: 'Master of the Desk', desc: 'Solve all 5 mystery cases in the archive.' }
];

const DAILY_MYSTERIES = [
  {
    id: 'dm-1',
    title: 'The Cipher at Platform 7',
    story: 'A courier vanished from Central Station at 21:15. His encrypted ticket stub reads: "MEET AT PLATFORM [16-9] AT [2+3] MINUTES PAST MIDNIGHT." Four lockers at Platform 7 were accessed tonight. Which locker holds the courier’s briefcase?',
    options: [
      { id: 'a', text: 'Locker #07 — Accessed at 00:05 by an unmarked keycard', correct: true },
      { id: 'b', text: 'Locker #16 — Accessed at 21:05 by station maintenance', correct: false },
      { id: 'c', text: 'Locker #09 — Accessed at 00:15 by night security', correct: false }
    ],
    explanation: '16 - 9 = Locker #07, and 2 + 3 = 5 minutes past midnight (00:05). Only Locker #07 matches both decoded numbers.'
  },
  {
    id: 'dm-2',
    title: 'The Poisoned Espresso',
    story: 'Baron Keller collapsed after drinking espresso on his terrace. Three people poured drinks: the Butler served iced tea with ice cubes that had already melted; the Chef poured hot espresso at 08:00; the Secretary brought bottled water sealed with wax. The toxin melts only above 60°C. Who delivered the poison?',
    options: [
      { id: 'a', text: 'The Butler (iced tea)', correct: false },
      { id: 'b', text: 'The Chef (hot espresso)', correct: true },
      { id: 'c', text: 'The Secretary (sealed bottled water)', correct: false }
    ],
    explanation: 'Only the hot espresso exceeded 60°C to dissolve the heat-activated toxin.'
  },
  {
    id: 'dm-3',
    title: 'The Reversed Footprints',
    story: 'Snow fell steadily until 02:00 AM. A priceless watch disappeared from the conservatory at 02:30 AM. Suspect A’s footprints lead into the conservatory and are lightly dusted with snow. Suspect B’s footprints lead inside and are sharp and crisp with zero snow inside them. Who entered after 02:00 AM?',
    options: [
      { id: 'a', text: 'Suspect A (snow-dusted tracks)', correct: false },
      { id: 'b', text: 'Suspect B (crisp, snow-free tracks)', correct: true },
      { id: 'c', text: 'Neither — footprints cannot determine timing', correct: false }
    ],
    explanation: 'Because snowfall stopped at 02:00 AM, crisp snow-free prints could only be left afterward—at 02:30 AM.'
  },
  {
    id: 'dm-4',
    title: 'The Silent Alibi',
    story: 'During a power outage at 22:00, a safe was cracked. Suspect X claims: "I was at home watching live television news when the lights went out across the entire district." Why is Suspect X lying?',
    options: [
      { id: 'a', text: 'TV broadcasts do not run at 22:00', correct: false },
      { id: 'b', text: 'A district-wide blackout cuts power to televisions too', correct: true },
      { id: 'c', text: 'Live news never airs during storms', correct: false }
    ],
    explanation: 'If the entire district lost power at 22:00, Suspect X could not have been watching television at home.'
  }
];

const CASES = [
  {
    id: 'case-1',
    number: 'CASE #001',
    title: 'The Missing Diamond',
    category: 'Heist',
    difficulty: 'Easy',
    timeLimitSec: 600,
    basePoints: 1000,
    hintCost: 75,
    coverImage: 'assets/case-diamond.svg',
    shortDesc: 'The 48-carat Crimson Star of Aurelia vanished from a laser-guarded vault during the Sovereign Gala.',
    headline: 'Sovereign Museum Vault Breach — 22:15 Hours',
    story: 'During the annual Sovereign Gala, the museum’s crown jewel—the 48-carat Crimson Star of Aurelia—disappeared from Vault B without triggering the exterior alarms. Security cameras in the main hall experienced a 4-minute thermal loop at 22:12. Four staff and VIP personnel had proximity to Vault B.',
    location: 'Sovereign Museum, East Wing Vault B',
    timeOfCrime: '22:12 – 22:18',
    victimOrTarget: 'Crimson Star Diamond ($18M)',
    culpritId: 's2',
    keyEvidenceIds: ['ev1', 'ev2', 'ev6'],
    reasonChips: [
      'Conservator-level override used at 22:12',
      'Left-handed precision glass cut matches Elena',
      'Platinum signet scratch & mezzanine sighting'
    ],
    hints: [
      'Check the Biometric & Power Log carefully: who held the exact clearance level used to disable Vault B at 22:12?',
      'Notice the glass forensics and witness statement together—the thief was left-handed and hid their right hand while rushing down from the Mezzanine.',
      'All three other suspects have verified alibis confirmed by the Boiler Circuit log, VIP Gate turnstile, or Ballroom waiter.'
    ],
    solutionExplanation: 'Elena Rostova (Museum Conservator) disabled Vault B’s laser grid at 22:12 using her Conservator-level Humidity Override—not a Security master key. Being left-handed, she cut the laminated glass counter-clockwise from the edge using knowledge only the conservator possessed, leaving a scratch from her platinum signet ring on the latch before fleeing past the waiter at 22:18. Victor (VIP Gate), Julian (Ballroom with Mayor Chen), and Marcus (Sub-Basement Circuit 4 trip) all have verified alibis.',
    suspects: [
      {
        id: 's1',
        name: 'Victor Vance',
        age: 52,
        occupation: 'Chief Security Director',
        avatarCfg: { bg: '#1B2233', skin: '#D4A88C', hair: '#4A4E5A', style: 'short', suit: '#1E2430', accent: '#FF303D', glasses: false, beard: true },
        background: 'Former tactical commander who designed the museum’s exterior perimeter.',
        statement: '"I never set foot inside Vault B tonight. I was at the Main Gate turnstiles verifying late VIP arrivals from 22:00 to 22:30."',
        importantInfo: 'Left-handed; holds Master Security Override; wears size 11 tactical boots.'
      },
      {
        id: 's2',
        name: 'Elena Rostova',
        age: 34,
        occupation: 'Museum Conservator',
        avatarCfg: { bg: '#2A1620', skin: '#EBC2AF', hair: '#231618', style: 'bob', suit: '#123328', accent: '#D6B45A', glasses: true, beard: false },
        background: 'Renowned gemologist hired 14 months ago. Recently suffered steep losses in private art speculation.',
        statement: '"I locked the East Wing conservation lab at 21:50 and spent the rest of the gala out on the Rooftop Terrace."',
        importantInfo: 'Left-handed; wears a platinum signet ring on her right hand; holds Conservator Humidity Override.'
      },
      {
        id: 's3',
        name: 'Julian Mercer',
        age: 41,
        occupation: 'Diamond Insurance Broker',
        avatarCfg: { bg: '#1B1F2C', skin: '#C89574', hair: '#1A1A1D', style: 'slick', suit: '#282233', accent: '#FF762E', glasses: false, beard: false },
        background: 'Insured the Crimson Star for $18M; rumored to owe gambling debts.',
        statement: '"I was in the Grand Ballroom the entire evening discussing policy terms with Mayor Chen over champagne."',
        importantInfo: 'Right-handed; dressed in a tailored charcoal tuxedo.'
      },
      {
        id: 's4',
        name: 'Marcus Cole',
        age: 29,
        occupation: 'Night Maintenance Tech',
        avatarCfg: { bg: '#1A2324', skin: '#9F6D52', hair: '#141414', style: 'buzz', suit: '#222A35', accent: '#2CE69B', glasses: false, beard: true },
        background: 'Junior technician responsible for HVAC and backup power generators.',
        statement: '"Circuit 4 tripped down in the Sub-Basement boiler room at 22:10. I was resetting relays until 22:25."',
        importantInfo: 'Right-handed; had industrial glass-cutters stored in his basement locker.'
      }
    ],
    evidence: [
      {
        id: 'ev1',
        code: 'EV-101',
        type: 'Photographic Evidence',
        title: 'Vault Vitrine Close-Up',
        summary: 'High-res forensic photo of the cut display glass and latch.',
        artifactKind: 'photo',
        photoScene: 'vitrine',
        caption: 'FIG 1A: Counter-clockwise bevel cut + platinum metallic transfer on brass latch.',
        analysis: 'Macro photography shows a clean circular cut executed counter-clockwise—characteristic of a left-handed cutter—and fresh platinum residue scratched into the latch.'
      },
      {
        id: 'ev2',
        code: 'EV-102',
        type: 'Time Record',
        title: 'Biometric & Power Log',
        summary: 'Server telemetry from Vault B and Sub-Basement Circuit 4.',
        artifactKind: 'table',
        headers: ['Timestamp', 'System Node', 'Credential / Event'],
        rows: [
          ['22:10:04', 'Sub-Basement Relay #4', 'Breaker Trip — Manual Reset by M. Cole'],
          ['22:12:19', 'Vault B Thermal Grid', 'Disabled via CONSERVATOR-HUMIDITY-OVERRIDE'],
          ['22:16:40', 'Vault B Vitrine', 'Weight Sensor Drop (-9.6g)']
        ],
        analysis: 'Crucial: Master Security Override was NOT used. The laser grid was bypassed using the Conservator’s Humidity Override, while Marcus Cole’s sub-basement reset is independently timestamped.'
      },
      {
        id: 'ev3',
        code: 'EV-103',
        type: 'Witness Statement',
        title: 'Banquet Waiter Testimony',
        summary: 'Statement from Head Waiter Henri Duval.',
        artifactKind: 'doc',
        docText: 'WITNESS: Henri Duval (Head Banquet Waiter)\n\n"I served champagne to Mr. Julian Mercer and Mayor Chen continuously between 22:05 and 22:25 in the Grand Ballroom—Mercer never stepped away. At 22:18, however, I stepped into the corridor and saw a woman in an emerald gown hurrying down from the Vault Mezzanine. She kept her right hand tucked tightly behind her clutch."',
        analysis: 'Confirms Julian Mercer’s ballroom alibi and places a woman in an emerald gown near the Vault Mezzanine at 22:18 concealing her right hand.'
      },
      {
        id: 'ev4',
        code: 'EV-104',
        type: 'Secret Document',
        title: 'VIP Main Gate Ledger',
        summary: 'Automated turnstile scan log from the Main Gate.',
        artifactKind: 'doc',
        docText: 'SOVEREIGN SECURITY LOG — MAIN GATE TURNSTILE\n\n22:02:11 — Badge #001 (V. Vance) — Gate Override Active\n22:14:33 — Badge #001 (V. Vance) — VIP Escort Check-In\n22:21:05 — Badge #001 (V. Vance) — Gate Lock Confirmed',
        analysis: 'Security Director Victor Vance scanned continuously at the Main Gate turnstiles at 22:14—physically impossible for him to be inside Vault B.'
      },
      {
        id: 'ev5',
        code: 'EV-105',
        type: 'Handwritten Letter',
        title: 'Shredded Debt Note',
        summary: 'Reconstructed note recovered from East Wing shredder.',
        artifactKind: 'letter',
        letterText: '"Midnight transfer clears all speculation debts. Remember: only the Star’s conservator knows the exact laminated glass tolerance. Leave no alarms tripped."',
        analysis: 'Links financial desperation directly to someone possessing specialized knowledge of the display case glass tolerance.'
      },
      {
        id: 'ev6',
        code: 'EV-106',
        type: 'Important Note',
        title: 'Forensic Glass & Tool Memo',
        summary: 'Lab assessment of the vitrine thickness and blade pressure.',
        artifactKind: 'doc',
        docText: 'FORENSIC LAB NOTE #44-B:\n\nThe vitrine consists of custom triple-laminated museum glass. Standard maintenance cutters shatter it immediately. The blade angle (38° counter-clockwise) confirms a LEFT-HANDED operator with exact manufacturer specs—specs restricted exclusively to the Museum Conservator.',
        analysis: 'Rules out maintenance tools and confirms a left-handed perpetrator with Conservator clearance.'
      }
    ]
  },

  {
    id: 'case-2',
    number: 'CASE #002',
    title: 'The Secret Letter',
    category: 'Espionage',
    difficulty: 'Easy',
    timeLimitSec: 600,
    basePoints: 1100,
    hintCost: 75,
    coverImage: 'assets/case-letter.svg',
    shortDesc: 'A wax-sealed blackmail letter on Admiral Sterling’s locked desk points to treason inside the embassy.',
    headline: 'Embassy Study Infiltration — 19:00 to 19:45',
    story: 'Between 19:00 and 19:45, an encrypted blackmail letter demanding naval defense codes was placed inside Admiral Sterling’s locked mahogany study. Although the main study door remained bolted from the corridor, the balcony terrace connects directly to the Conservatory.',
    location: 'Embassy West Wing, Admiral’s Study',
    timeOfCrime: '19:00 – 19:45',
    victimOrTarget: 'Naval Defense Coordinates',
    culpritId: 's4',
    keyEvidenceIds: ['ev1', 'ev2', 'ev5', 'ev6'],
    reasonChips: [
      'Balcony hairpin & jasmine wax link Countess Valen',
      'Pelikan Sapphire batch #44 ink in Attaché pouch',
      'Clara, Arthur, and Henrik have verified alibis'
    ],
    hints: [
      'Notice the locked study door wasn’t breached—examine the Balcony Sill photograph to see how the intruder entered.',
      'Compare the ink chromatography batch #44 and the jasmine wax scent against the Diplomatic Guest Dossier.',
      'Gatekeeper logs, cigar-ash absence, and Telegraph timestamps clear Clara, Arthur, and Dr. Lindqvist.'
    ],
    solutionExplanation: 'Countess Nadia Valen (Cultural Attaché) entered Admiral Sterling’s study via the connecting balcony terrace from the Conservatory, snagging her gold hairpin on the balcony latch. She penned the blackmail letter using her vintage Pelikan Sapphire batch #44 ink (matching her diplomatic pouch) and sealed it with crimson wax scented with her signature Nocturne Jasmine oil. Clara left at 18:47, Dr. Lindqvist was continuously transmitting in the Telegraph Room, and Arthur Pendelton’s cigar ash was absent.',
    suspects: [
      {
        id: 's1',
        name: 'Clara Whitmore',
        age: 31,
        occupation: 'Private Secretary',
        avatarCfg: { bg: '#1D2230', skin: '#F0CAB8', hair: '#6A3B28', style: 'updo', suit: '#282E3F', accent: '#D6B45A', glasses: true, beard: false },
        background: 'Handles Admiral Sterling’s correspondence and possesses spare corridor keys.',
        statement: '"I finished typing the Admiral’s itinerary and departed the embassy at 18:45 via the West Stairwell."',
        importantInfo: 'Uses black archival ink exclusively; left-handed.'
      },
      {
        id: 's2',
        name: 'Arthur Pendelton',
        age: 58,
        occupation: 'Deputy Envoy',
        avatarCfg: { bg: '#221C1B', skin: '#D8AD92', hair: '#9A9EA8', style: 'slick', suit: '#2A2220', accent: '#FF762E', glasses: false, beard: true },
        background: 'Passed over for ambassadorial promotion; chain-smokes Turkish cigars.',
        statement: '"I remained in the East Library reading trade treaties from 18:50 until 20:00."',
        importantInfo: 'Constant cigar smoker; heavy tweed coat drops ash wherever he lingers.'
      },
      {
        id: 's3',
        name: 'Dr. Henrik Lindqvist',
        age: 46,
        occupation: 'Cipher Analyst',
        avatarCfg: { bg: '#18222B', skin: '#E5BCA7', hair: '#B89B6A', style: 'short', suit: '#1E2836', accent: '#2CE69B', glasses: true, beard: false },
        background: 'Codebreaker assigned to encrypt diplomatic cables.',
        statement: '"I was stationed at the Telegraph console decoding priority dispatches the entire hour."',
        importantInfo: 'Telegraph transmissions require manual Morse key operation.'
      },
      {
        id: 's4',
        name: 'Countess Nadia Valen',
        age: 39,
        occupation: 'Cultural Attaché',
        avatarCfg: { bg: '#2B141B', skin: '#DFB19B', hair: '#171315', style: 'wave', suit: '#36151E', accent: '#FF303D', glasses: false, beard: false },
        background: 'Aristocratic attaché with rumored ties to foreign intelligence syndicates.',
        statement: '"I stayed inside the Glass Conservatory admiring the orchids all evening. I never approached the West Wing corridor."',
        importantInfo: 'Wears rare Nocturne Jasmine oil; writes with a vintage Pelikan Sapphire nib; wears gold hairpins.'
      }
    ],
    evidence: [
      {
        id: 'ev1',
        code: 'EV-201',
        type: 'Handwritten Letter',
        title: 'The Blackmail Letter',
        summary: 'Wax-sealed crimson envelope discovered on the Admiral’s desk.',
        artifactKind: 'letter',
        letterText: '"Admiral — Deliver Sector 9 naval coordinates by dawn, or your private ledger reaches Whitehall. Written in haste, sealed with certainty."',
        analysis: 'Written in vivid Sapphire blue ink with a left-slant nib; the crimson wax emits a distinct trace of Nocturne Jasmine oil.'
      },
      {
        id: 'ev2',
        code: 'EV-202',
        type: 'Photographic Evidence',
        title: 'Study Balcony Sill',
        summary: 'Close-up of the balcony latch leading toward the Conservatory.',
        artifactKind: 'photo',
        photoScene: 'balcony',
        caption: 'FIG 2A: Bent gold filigree hairpin snagged on the outer balcony latch; carpet spotless.',
        analysis: 'Proves entry occurred from the Conservatory terrace rather than the bolted hall door. Zero cigar ash was detected anywhere in the study.'
      },
      {
        id: 'ev3',
        code: 'EV-203',
        type: 'Time Record',
        title: 'Telegraph Dispatch Log',
        summary: 'Automated Morse relay timestamps from the Cipher Room.',
        artifactKind: 'table',
        headers: ['Time', 'Operator ID', 'Transmission Status'],
        rows: [
          ['19:05:12', 'LINDQVIST-03', 'Verified Cipher Reply #881'],
          ['19:18:44', 'LINDQVIST-03', 'Verified Cipher Reply #882'],
          ['19:31:09', 'LINDQVIST-03', 'Verified Cipher Reply #883'],
          ['19:42:50', 'LINDQVIST-03', 'Verified Cipher Reply #884']
        ],
        analysis: 'Manual Morse keying at 12-minute intervals confirms Dr. Lindqvist never left the Telegraph Room.'
      },
      {
        id: 'ev4',
        code: 'EV-204',
        type: 'Witness Statement',
        title: 'Gatekeeper’s Logbook',
        summary: 'Statement from Courtyard Gatekeeper Thomas Ward.',
        artifactKind: 'doc',
        docText: 'WITNESS: Thomas Ward (Courtyard Gatekeeper)\n\n"Miss Clara Whitmore walked past my booth at 18:47 sharp carrying her briefcase and boarded a black hansom cab heading east. She did not return."',
        analysis: 'Establishes Clara Whitmore left the embassy grounds 13 minutes before the crime window.'
      },
      {
        id: 'ev5',
        code: 'EV-205',
        type: 'Secret Document',
        title: 'Diplomatic Guest Dossier',
        summary: 'Internal embassy security profile on Cultural Attaché.',
        artifactKind: 'doc',
        docText: 'CLASSIFIED PROFILE — COUNTESS NADIA VALEN\n\nNotes: Known preference for custom Nocturne Jasmine perfume oil. Reported a missing ornate gold hairpin earlier this evening while walking through the Glass Conservatory.',
        analysis: 'Directly connects the snagged gold hairpin and jasmine wax scent to Countess Valen.'
      },
      {
        id: 'ev6',
        code: 'EV-206',
        type: 'Important Note',
        title: 'Ink Chromatography Lab Note',
        summary: 'Chemical dye match for the blackmail ink.',
        artifactKind: 'doc',
        docText: 'FORENSIC LAB NOTE #19-C:\n\nSpectrometry confirms the blackmail letter ink is Pelikan Sapphire Batch #44—a discontinued dye recovered inside the Cultural Attaché’s diplomatic travel pouch.',
        analysis: 'Unmistakable chemical link tying Countess Valen’s personal pen to the blackmail letter.'
      }
    ]
  },

  {
    id: 'case-3',
    number: 'CASE #003',
    title: 'The Midnight Mystery',
    category: 'Disappearance',
    difficulty: 'Medium',
    timeLimitSec: 720,
    basePoints: 1350,
    hintCost: 100,
    coverImage: 'assets/case-midnight.svg',
    shortDesc: 'At the twelfth chime of Blackwood Clocktower, a master horologist vanished from a fog-locked alley.',
    headline: 'Blackwood Courtyard Abduction — 23:54 Hours',
    story: 'Renowned clockmaker Gideon Blackwood vanished from the locked Clocktower Courtyard as midnight fog blanketed the district. Although witnesses heard the midnight chimes, Gideon’s shattered pocket watch stopped at 23:54—six minutes earlier. Four people with ties to the estate were nearby.',
    location: 'Blackwood Clocktower Courtyard',
    timeOfCrime: '23:54 (Pocket Watch Impact)',
    victimOrTarget: 'Gideon Blackwood (Missing)',
    culpritId: 's1',
    keyEvidenceIds: ['ev1', 'ev2', 'ev4', 'ev6'],
    reasonChips: [
      'Tavern barkeep disproves Silas Thorne’s alibi (00:08 arrival)',
      'Copper lathe filings & rubber boots match Thorne',
      'Patent lawsuit motive & 11-minute walk timing'
    ],
    hints: [
      'Look closely at the shattered pocket watch—the struggle happened at 23:54, NOT 00:00. Now check when Silas Thorne actually entered the Harbor Tavern.',
      'What did the rubber-soled boot impressions leave behind in the courtyard? Compare it with Silas Thorne’s profession and the barkeep’s coin.',
      'South Gate sensor, Salon phone logs, and the Apothecary receipt verify Doyle, Evelyn, and Dr. Crane.'
    ],
    solutionExplanation: 'Silas Thorne (Rival Clockmaker) ambushed Gideon Blackwood in the courtyard at 23:54 to stop a 9:00 AM patent lawsuit that would bankrupt his workshop. His rubber-soled foundry boots left copper lathe filings beside Gideon’s broken watch. An 11-minute fast walk from the courtyard brought Silas panting into the Harbor Tavern at 00:08 AM—directly contradicting his claim that he was there until 12:15 AM—where he paid with a copper-grease-stained coin.',
    suspects: [
      {
        id: 's1',
        name: 'Silas Thorne',
        age: 44,
        occupation: 'Rival Clockmaker',
        avatarCfg: { bg: '#261718', skin: '#D3A68B', hair: '#2C2623', style: 'messy', suit: '#261E1C', accent: '#FF303D', glasses: true, beard: true },
        background: 'Operates a brass and copper gear foundry two blocks away.',
        statement: '"I had nothing to do with Gideon. I was sitting inside the Harbor Tavern from 23:00 straight through until 12:15 AM."',
        importantInfo: 'Wears rubber-soled foundry boots; works daily with copper lathes and machine grease.'
      },
      {
        id: 's2',
        name: 'Evelyn Blackwood',
        age: 28,
        occupation: 'Niece & Estate Heir',
        avatarCfg: { bg: '#1D1D2C', skin: '#EAC1AE', hair: '#3B201E', style: 'bob', suit: '#262033', accent: '#D6B45A', glasses: false, beard: false },
        background: 'Stands to inherit Blackwood Manor and Gideon’s horology collection.',
        statement: '"I stayed upstairs in the Manor Salon listening to the late BBC broadcast and phoning my solicitor in London."',
        importantInfo: 'Wears heeled indoor slippers; terrified of thick fog.'
      },
      {
        id: 's3',
        name: 'Inspector Doyle (Ret.)',
        age: 63,
        occupation: 'Estate Watchman',
        avatarCfg: { bg: '#182128', skin: '#CFA38A', hair: '#B9BEC7', style: 'short', suit: '#1D2733', accent: '#FF762E', glasses: false, beard: true },
        background: 'Retired precinct veteran hired to guard the outer walls.',
        statement: '"I was checking the padlock at the South Perimeter Gate when the tower bell struck midnight."',
        importantInfo: 'Carries an electronic patrol keycard; wears leather-soled brogues.'
      },
      {
        id: 's4',
        name: 'Dr. Miriam Crane',
        age: 37,
        occupation: 'Family Physician',
        avatarCfg: { bg: '#172421', skin: '#B58268', hair: '#151518', style: 'updo', suit: '#1A2D28', accent: '#2CE69B', glasses: true, beard: false },
        background: 'Treating Gideon for severe insomnia and erratic heart palpitations.',
        statement: '"I drove to the East End Apothecary before midnight to pick up fresh valerian tincture."',
        importantInfo: 'Drives a dark coupe; wears flat clinic shoes.'
      }
    ],
    evidence: [
      {
        id: 'ev1',
        code: 'EV-301',
        type: 'Photographic Evidence',
        title: 'Shattered Watch & Courtyard Print',
        summary: 'Crime-scene macro photo beside the clocktower steps.',
        artifactKind: 'photo',
        photoScene: 'watch',
        caption: 'FIG 3A: Watch crystal cracked at 23:54; waffle rubber tread packed with fresh copper filings.',
        analysis: 'Establishes the abduction occurred at 23:54 (not midnight) by someone wearing rubber-soled foundry boots dusted in copper filings.'
      },
      {
        id: 'ev2',
        code: 'EV-302',
        type: 'Witness Statement',
        title: 'Harbor Tavern Barkeep Statement',
        summary: 'Testimony from bartender Mick Callahan.',
        artifactKind: 'doc',
        docText: 'WITNESS: Mick Callahan (Harbor Tavern)\n\n"Silas Thorne didn’t sit here from 23:00! He burst through my door at 00:08 AM—soaking wet, out of breath—and slapped down a silver florin smeared with fresh copper grease."',
        analysis: 'Shatters Silas Thorne’s alibi completely and reveals he arrived breathless 14 minutes after the 23:54 struggle.'
      },
      {
        id: 'ev3',
        code: 'EV-303',
        type: 'Time Record',
        title: 'Gate Sensor & Manor Phone Log',
        summary: 'Automated security keycard and switchboard timestamps.',
        artifactKind: 'table',
        headers: ['Timestamp', 'Location', 'Verified Record'],
        rows: [
          ['23:53:18', 'South Gate (300m away)', 'Watchman Doyle Keycard Scan'],
          ['23:55:02', 'Manor Salon Landline', 'Evelyn Blackwood — 9m London Call'],
          ['00:01:10', 'South Gate (300m away)', 'Watchman Doyle Keycard Scan']
        ],
        analysis: 'Verifies both Inspector Doyle (at South Gate) and Evelyn Blackwood (on Salon landline) during the 23:54 abduction.'
      },
      {
        id: 'ev4',
        code: 'EV-304',
        type: 'Secret Document',
        title: 'Patent Lawsuit & Promissory Note',
        summary: 'Legal filing found inside Gideon’s safe.',
        artifactKind: 'doc',
        docText: 'COURT FILING — BLACKWOOD HOROLOGY vs. THORNE FOUNDRY\n\nScheduled Hearing: 09:00 AM Tomorrow. Injunction seeks immediate seizure of Thorne Foundry assets for patent infringement and unpaid £4,200 promissory debt.',
        analysis: 'Provides an overwhelming financial motive for Silas Thorne to silence Gideon before 9:00 AM.'
      },
      {
        id: 'ev5',
        code: 'EV-305',
        type: 'Handwritten Letter',
        title: 'Apothecary Counter Receipt',
        summary: 'Timestamped medical receipt from East End Apothecary.',
        artifactKind: 'letter',
        letterText: '"Dispensed: 60ml Valerian Root Extract to Dr. Miriam Crane. Signed & stamped by Night Pharmacist at 23:46 PM."',
        analysis: 'Confirms Dr. Crane was across town at the East End Apothecary just 8 minutes before the courtyard struggle.'
      },
      {
        id: 'ev6',
        code: 'EV-306',
        type: 'Important Note',
        title: 'District Distance & Timing Note',
        summary: 'Detective route timing reconstruction.',
        artifactKind: 'doc',
        docText: 'ROUTE RECONSTRUCTION NOTE:\n\nWalking briskly through the fog from Blackwood Courtyard to Harbor Tavern takes exactly 11–13 minutes. Ambush at 23:54 + hiding evidence = arrival at Harbor Tavern at 00:08 AM.',
        analysis: 'The timeline aligns to the minute with Silas Thorne’s breathless 00:08 arrival.'
      }
    ]
  },

  {
    id: 'case-4',
    number: 'CASE #004',
    title: 'The Missing Painting',
    category: 'Art Crime',
    difficulty: 'Medium',
    timeLimitSec: 720,
    basePoints: 1450,
    hintCost: 100,
    coverImage: 'assets/case-painting.svg',
    shortDesc: 'A priceless Vermeer study was sliced from its gilded frame while four VIP guests were locked in the West Wing.',
    headline: 'Blackout Gallery Heist — 21:30 to 21:50',
    story: 'During a 20-minute electrical blackout in the private West Wing Gallery, Vermeer’s rediscovered oil study "The Lantern Keeper" was cleanly sliced out of its ornate frame. Exterior doors automatically mag-locked during the blackout, trapping four guests inside.',
    location: 'Aurelia Private Gallery, West Wing',
    timeOfCrime: '21:30 – 21:50',
    victimOrTarget: 'Vermeer’s "The Lantern Keeper"',
    culpritId: 's3',
    keyEvidenceIds: ['ev1', 'ev3', 'ev4', 'ev5', 'ev6'],
    reasonChips: [
      'Surgical #11 scalpel & cobalt linseed oil match Restorer',
      'Room 4 motion log & guard torch prove Damien lied',
      'Zurich hollowed frame manifest & D.C. telegram'
    ],
    hints: [
      'Check the Security Guard’s Flashcheck and the UV Light Motion Sensor Note: did Damien Cross actually stay in Room 4?',
      'Examine the sliced frame photo: what kind of blade and paint residue were left on the velvet rope?',
      'UPS reboot pins and cellular tower telemetry confirm Sora Takahashi and Vivienne Laurent’s alibis.'
    ],
    solutionExplanation: 'Damien Cross (Art Restorer) used the blackout to slice Vermeer’s canvas cleanly along the rabbet with a surgical #11 restoration scalpel, leaving cobalt-blue linseed oil smudges from his kit on the stanchion rope. He already arranged a hollowed restoration stretcher crate for a 06:00 AM Zurich flight and signed the buyer telegram "D.C." His alibi of inspecting a Rembrandt in Room 4 was disproven by both the guard’s 21:40 flashcheck and Room 4’s un-triggered motion sensor.',
    suspects: [
      {
        id: 's1',
        name: 'Lord Alistair Finch',
        age: 61,
        occupation: 'Gallery Patron',
        avatarCfg: { bg: '#221D1A', skin: '#DFB69D', hair: '#D0D3DB', style: 'slick', suit: '#29221E', accent: '#D6B45A', glasses: true, beard: true },
        background: 'Wealthy collector who donated the gilded frame housing the Vermeer.',
        statement: '"My knee flared up the moment the lights died. I stayed seated on the central hall bench holding my cane until power returned."',
        importantInfo: 'Walks slowly with a silver-tipped cane; no sharp tools carried.'
      },
      {
        id: 's2',
        name: 'Sora Takahashi',
        age: 33,
        occupation: 'Digital Archivist',
        avatarCfg: { bg: '#16202C', skin: '#E9C5AE', hair: '#151821', style: 'bob', suit: '#1D283A', accent: '#2CE69B', glasses: true, beard: false },
        background: 'Catalogs high-resolution multispectral scans for the gallery.',
        statement: '"I rushed straight into the Server Alcove to manually reboot our backup UPS batteries."',
        importantInfo: 'Requires her biometric PIN at the Server Alcove terminal.'
      },
      {
        id: 's3',
        name: 'Damien Cross',
        age: 47,
        occupation: 'Art Restorer',
        avatarCfg: { bg: '#2B151B', skin: '#CFA28A', hair: '#252226', style: 'short', suit: '#231922', accent: '#FF303D', glasses: false, beard: true },
        background: 'Master conservator hired to stabilize oil paintings prior to auction.',
        statement: '"I spent the entire blackout in Room 4 checking varnish cracks on the Rembrandt using my pocket UV light."',
        importantInfo: 'Carries #11 surgical scalpels and cobalt-blue linseed restoration oil; initials D.C.'
      },
      {
        id: 's4',
        name: 'Vivienne Laurent',
        age: 38,
        occupation: 'Senior Auctioneer',
        avatarCfg: { bg: '#251B28', skin: '#E6BCAA', hair: '#8A4F2B', style: 'wave', suit: '#2A1D2F', accent: '#FF762E', glasses: false, beard: false },
        background: 'Overseeing tomorrow’s private reserve bidding.',
        statement: '"I stepped onto the West Wing balcony at 21:31 to take an urgent encrypted call from our Geneva office."',
        importantInfo: 'Remained outdoors in full view of street CCTV.'
      }
    ],
    evidence: [
      {
        id: 'ev1',
        code: 'EV-401',
        type: 'Photographic Evidence',
        title: 'Sliced Gilded Frame',
        summary: 'Macro shot of the empty frame and velvet stanchion.',
        artifactKind: 'photo',
        photoScene: 'painting',
        caption: 'FIG 4A: 45-degree #11 surgical scalpel bevel + cobalt-blue linseed oil smear.',
        analysis: 'Only a precision #11 restoration scalpel achieves that clean 45-degree rabbet cut without tearing the linen weave; cobalt linseed oil is unique to restoration kits.'
      },
      {
        id: 'ev2',
        code: 'EV-402',
        type: 'Time Record',
        title: 'UPS & Cellular Telemetry',
        summary: 'Server Alcove biometrics and telecom tower logs.',
        artifactKind: 'table',
        headers: ['Window', 'System / Tower', 'Verified Activity'],
        rows: [
          ['21:34 & 21:44', 'Server Alcove UPS', 'Biometric Pin: S. Takahashi (2 manual resets)'],
          ['21:32 – 21:50', 'Balcony Cell Sector', 'V. Laurent — Continuous 18m Geneva Call']
        ],
        analysis: 'Provides airtight electronic alibis for both Sora Takahashi and Vivienne Laurent.'
      },
      {
        id: 'ev3',
        code: 'EV-403',
        type: 'Secret Document',
        title: 'Customs & Crating Manifest',
        summary: 'Air-freight manifest flagged at Terminal Cargo.',
        artifactKind: 'doc',
        docText: 'CARGO WAYBILL #ZRH-904\nShipper: Damien Cross Restoration Studio\nContents: "Hollowed Double-Wall Stretcher Frame — Restoration Supplies"\nPickup: 06:00 AM Direct Flight to Zurich.',
        analysis: 'A hollowed stretcher frame is the classic smuggling vessel for a rolled, unframed Vermeer canvas.'
      },
      {
        id: 'ev4',
        code: 'EV-404',
        type: 'Witness Statement',
        title: 'Security Guard’s Flashcheck',
        summary: 'Log from Night Guard Paul Alvarez.',
        artifactKind: 'doc',
        docText: 'WITNESS: Paul Alvarez (Night Security)\n\n"At 21:40 my emergency torch swept the West Wing. Lord Finch was sitting right on the central bench leaning on his cane—he could barely stand. Then I shined my beam into Room 4 (the Rembrandt room). Nobody was in there!"',
        analysis: 'Confirms Lord Finch’s immobility on the bench and exposes Damien Cross’s claim of being in Room 4 as a lie.'
      },
      {
        id: 'ev5',
        code: 'EV-405',
        type: 'Handwritten Letter',
        title: 'Coded Buyer Telegram',
        summary: 'Draft wire found crumpled in the restorer’s supply apron.',
        artifactKind: 'letter',
        letterText: '"The Lantern moves tonight. Cut clean along the rabbet; leave the frame behind. Cargo leaves at six. — D.C."',
        analysis: 'Initialed "D.C." and explicitly describes slicing the canvas from the rabbet.'
      },
      {
        id: 'ev6',
        code: 'EV-406',
        type: 'Important Note',
        title: 'Room 4 Sensor Forensic Note',
        summary: 'Battery-backed infrared sensor audit.',
        artifactKind: 'doc',
        docText: 'SECURITY SYSTEMS AUDIT:\n\nRoom 4’s battery-backed infrared doorway sensor remained active throughout the blackout and logged ZERO motion triggers between 21:30 and 21:55. Damien Cross never entered Room 4.',
        analysis: 'Definitive technical proof contradicting Damien Cross’s entire alibi.'
      }
    ]
  },

  {
    id: 'case-5',
    number: 'CASE #005',
    title: 'The Hidden Treasure',
    category: 'Cold Case',
    difficulty: 'Hard',
    timeLimitSec: 900,
    basePoints: 1800,
    hintCost: 125,
    coverImage: 'assets/case-treasure.svg',
    shortDesc: 'A 17th-century ciphered vault beneath Pier 9 was raided at high tide while an archivist lay unconscious.',
    headline: 'Harbor Pier 9 Subterranean Vault — 01:40 AM',
    story: 'Chief Archivist Thomas Reed was discovered unconscious outside the flooded 17th-century Stone Vault beneath Harbor Pier 9. The Sovereign Gold Astrolabe and Maritime Ledger were stolen. Opening the vault required BOTH a 3-dial Latin cipher (V-I-X) and the natural high-tide counterweight surge.',
    location: 'Harbor Pier 9 — Subterranean Vault',
    timeOfCrime: '01:35 – 01:55 AM (Peak High Tide)',
    victimOrTarget: 'Sovereign Gold Astrolabe & Ledger',
    culpritId: 's2',
    keyEvidenceIds: ['ev1', 'ev2', 'ev4', 'ev5', 'ev6'],
    reasonChips: [
      'Only Thomas Reed & Dr. Sterling knew V-I-X cipher',
      'Hotel concierge caught Sterling exiting at 00:55 in slippers',
      'Slipper print & Reed’s dying cuff note ("O.S. knew V-I-X")'
    ],
    hints: [
      'Examine the Tidal Physics Note and the Bridge Camera Still together: when was the vault physically able to open, and when did Eleanor Reed arrive?',
      'Look at the Vault Door photo: no lock was forced. Who beside Thomas Reed possessed the V-I-X translation and left a size 9.5 hotel slipper print?',
      'Check the Night Concierge’s statement against Dr. Oliver Sterling’s claim that he never left his hotel suite.'
    ],
    solutionExplanation: 'Dr. Oliver Sterling (Maritime Historian) was the only person besides Archivist Thomas Reed who possessed the Latin cipher solution "V-I-X". Despite claiming he stayed trapped in his hotel suite, the Night Concierge logged Sterling exiting via the side service door at 00:55 AM wearing size 9.5 velvet hotel slippers—matching the coal-dust slipper print beside the astrolabe plinth—and returning soaked at 02:30 AM. The tidal counterweight proves the entry occurred at 01:40 AM high tide (before Eleanor arrived at 02:11), while Mara’s tugboat radar and Jonas’s floodgate crane telemetry clear them both.',
    suspects: [
      {
        id: 's1',
        name: 'Captain Mara Vance',
        age: 45,
        occupation: 'Salvage Diver',
        avatarCfg: { bg: '#162129', skin: '#C79276', hair: '#211B18', style: 'short', suit: '#1A2B36', accent: '#FF762E', glasses: false, beard: false },
        background: 'Discovered the submerged Pier 9 tunnel three years ago.',
        statement: '"I was anchored two miles offshore aboard my salvage tugboat Kestrel riding out the squall until 03:00 AM."',
        importantInfo: 'Wears heavy neoprene diving boots; lacks Latin scholarship.'
      },
      {
        id: 's2',
        name: 'Dr. Oliver Sterling',
        age: 50,
        occupation: 'Maritime Historian',
        avatarCfg: { bg: '#2B161B', skin: '#E8C0AB', hair: '#6D6F78', style: 'slick', suit: '#2D221D', accent: '#FF303D', glasses: true, beard: true },
        background: 'Co-translated the 17th-century vault manuscripts alongside Thomas Reed.',
        statement: '"I was trapped inside my Grand Harbor Hotel suite by the storm all night. Besides, I never cracked the 3-dial vault cipher."',
        importantInfo: 'Wears shoe size 9.5; stayed at Grand Harbor Hotel 400m from Pier 9.'
      },
      {
        id: 's3',
        name: 'Jonas Pike',
        age: 36,
        occupation: 'Harbor Dockmaster',
        avatarCfg: { bg: '#1A2322', skin: '#9B684E', hair: '#151517', style: 'buzz', suit: '#222A2A', accent: '#2CE69B', glasses: false, beard: true },
        background: 'Controls Pier 9’s floodgates and storm cranes during surge warnings.',
        statement: '"I was locked inside the Pier 9 Floodgate Crane cab cycling Gate 3 throughout the 01:30 AM tide surge."',
        importantInfo: 'Crane cab sits 120 yards above the pier; wears steel-toe dock boots.'
      },
      {
        id: 's4',
        name: 'Eleanor Reed',
        age: 29,
        occupation: 'Archivist’s Daughter',
        avatarCfg: { bg: '#1E1D2B', skin: '#EDC5B2', hair: '#4E2A1E', style: 'wave', suit: '#242236', accent: '#D6B45A', glasses: false, beard: false },
        background: 'Found her unconscious father and called emergency services at 02:18 AM.',
        statement: '"My father texted me at 01:58 saying something was wrong. I drove across Harbor Bridge and reached Pier 9 around 02:15 AM."',
        importantInfo: 'Drives a blue sedan; wears size 6 rain boots.'
      }
    ],
    evidence: [
      {
        id: 'ev1',
        code: 'EV-501',
        type: 'Photographic Evidence',
        title: 'Subterranean Vault Door & Print',
        summary: 'Forensic shot of the unlocked cipher dials and coal-dust floor.',
        artifactKind: 'photo',
        photoScene: 'vault',
        caption: 'FIG 5A: Cipher set cleanly to V-I-X; size 9.5 velvet hotel slipper print in coal dust.',
        analysis: 'No forced entry occurred—the thief knew the exact V-I-X combination and stepped through the coal dust wearing size 9.5 hotel slippers.'
      },
      {
        id: 'ev2',
        code: 'EV-502',
        type: 'Secret Document',
        title: 'Cipher Translation Draft',
        summary: 'Archival translation paper recovered from the Pier 9 desk.',
        artifactKind: 'doc',
        docText: 'RESTRICTED ARCHIVE MEMORANDUM:\n\n"Latin Tri-Dial Solution: V - I - X (1642 Charter). Access restricted strictly to Chief Archivist T. Reed and Co-Translator Dr. Oliver Sterling." Margin handwriting confirmed as Dr. Sterling’s.',
        analysis: 'Proves Dr. Sterling lied about never cracking the cipher—his own handwriting is on the V-I-X draft.'
      },
      {
        id: 'ev3',
        code: 'EV-503',
        type: 'Time Record',
        title: 'Harbor AIS Radar & Crane Log',
        summary: 'Coast Guard radar and Pier 9 floodgate telemetry.',
        artifactKind: 'table',
        headers: ['Time Window', 'Asset / Unit', 'Telemetry Verification'],
        rows: [
          ['23:00 – 03:30', 'Tugboat Kestrel (AIS)', 'Anchored 2.1 mi offshore — Zero movement'],
          ['01:30 / 01:42 / 01:55', 'Floodgate Crane #3', 'Manual Gate Cycles by J. Pike']
        ],
        analysis: 'Eliminates both Captain Mara Vance and Dockmaster Jonas Pike completely.'
      },
      {
        id: 'ev4',
        code: 'EV-504',
        type: 'Witness Statement',
        title: 'Hotel Night Concierge Statement',
        summary: 'Statement from Grand Harbor Hotel clerk Arthur Shaw.',
        artifactKind: 'doc',
        docText: 'WITNESS: Arthur Shaw (Grand Harbor Hotel)\n\n"Dr. Sterling’s keycard tripped the side service door at 00:55 AM. I saw him hurry down the alley wearing a rain slicker over his velvet hotel slippers! He came back soaked to the bone at 02:30 AM."',
        analysis: 'Destroys Dr. Sterling’s hotel alibi and explains the velvet hotel slipper print inside the vault.'
      },
      {
        id: 'ev5',
        code: 'EV-505',
        type: 'Handwritten Letter',
        title: 'Thomas Reed’s Cuff Note',
        summary: 'Faint charcoal scrawl inside the archivist’s coat cuff.',
        artifactKind: 'letter',
        letterText: '"O.S. knew V-I-X... waited for high tide... took the astrolabe..."',
        analysis: 'Written by Chief Archivist Thomas Reed before losing consciousness, naming initials "O.S.".'
      },
      {
        id: 'ev6',
        code: 'EV-506',
        type: 'Important Note',
        title: 'Tidal & Counterweight Physics Note',
        summary: 'Engineering report on the 17th-century sea-lock.',
        artifactKind: 'doc',
        docText: 'HYDRO-ENGINEERING REPORT:\n\nThe vault’s stone counterweight physically unlocks ONLY during peak high tide (01:35 – 01:55 AM). Once the tide ebbed at 02:00 AM, the deadbolt re-engaged.',
        analysis: 'Locks the theft strictly between 01:35 and 01:55 AM.'
      },
      {
        id: 'ev7',
        code: 'EV-507',
        type: 'Photographic Evidence',
        title: 'Harbor Bridge Toll Camera',
        summary: 'Automated traffic camera frame from Harbor Bridge.',
        artifactKind: 'photo',
        photoScene: 'bridge',
        caption: 'FIG 5B: Timestamp 02:11:04 AM — Eleanor Reed’s blue sedan crossing inbound toward Pier 9.',
        analysis: 'Confirms Eleanor Reed did not even reach the harbor side until 02:11 AM, after the high-tide theft window closed.'
      }
    ]
  }
];

// ============================================================================
// 2. STATE MANAGEMENT & LOCAL STORAGE
// ============================================================================

const STORAGE_KEY = 'detective_desk_save_v1';

function createDefaultState() {
  return {
    player: {
      name: 'Detective Agent',
      specialty: 'Forensic Profiler',
      badgeCode: 'DD-4092',
      xp: 0,
      totalScore: 0,
      soundEnabled: true
    },
    activeCaseId: 'case-1',
    currentView: 'landing',
    currentWsTab: 'briefing',
    caseProgress: {}, // keyed by caseId
    unlockedAchievements: [],
    dailyCompletedDate: null,
    dailyStreak: 0
  };
}

let state = loadState();
let timerInterval = null;
let resetConfirmArmed = false;

// Board transient interaction state
let boardConnectMode = false;
let boardConnectSourceId = null;
let currentModalEvidenceId = null;
let currentSelectedSuspectId = null;
let currentSelectedEvidenceIds = new Set();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return { ...createDefaultState(), ...parsed };
  } catch (e) {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore storage quota issues gracefully
  }
}

function getOrInitCaseProgress(caseId) {
  const c = CASES.find(x => x.id === caseId);
  if (!state.caseProgress[caseId]) {
    state.caseProgress[caseId] = {
      status: 'unopened', // unopened | progress | solved
      reviewedEvidence: [],
      flaggedSuspectId: null,
      hintsUsed: 0,
      timeRemaining: c ? c.timeLimitSec : 600,
      bestScore: 0,
      lastSolvedCorrect: false,
      boardNodes: buildDefaultBoardNodes(c),
      boardThreads: []
    };
  }
  return state.caseProgress[caseId];
}

function buildDefaultBoardNodes(c) {
  if (!c) return [];
  const nodes = [];
  c.suspects.forEach((s, idx) => {
    nodes.push({
      id: `node-${s.id}`,
      kind: 'suspect',
      refId: s.id,
      title: s.name,
      sub: s.occupation,
      x: 55 + idx * 225,
      y: 42
    });
  });
  c.evidence.forEach((ev, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    nodes.push({
      id: `node-${ev.id}`,
      kind: 'evidence',
      refId: ev.id,
      title: ev.title,
      sub: `${ev.code} • ${ev.type}`,
      x: 65 + col * 225,
      y: 270 + row * 175
    });
  });
  return nodes;
}

// ============================================================================
// 3. TACTICAL SOUND SYNTHESIZER (WEB AUDIO API)
// ============================================================================

let audioCtx = null;

function playSfx(type) {
  if (!state.player.soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'click') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.05);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.055);
    } else if (type === 'pin') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.095);
    } else if (type === 'hint') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(660, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'victory') {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(freq, now + i * 0.09);
        g.gain.setValueAtTime(0.09, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.4);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(now + i * 0.09);
        o.stop(now + i * 0.09 + 0.42);
      });
    } else if (type === 'fail') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.3);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.33);
    }
  } catch (e) {
    // Ignore audio context restrictions
  }
}

// ============================================================================
// 4. PARTICLE ATMOSPHERE & BOOT SEQUENCE
// ============================================================================

function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 48 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.9 + 0.6,
    vx: (Math.random() - 0.5) * 0.25,
    vy: -Math.random() * 0.35 - 0.08,
    color: Math.random() > 0.72 ? 'rgba(255,48,61,' : Math.random() > 0.45 ? 'rgba(214,180,90,' : 'rgba(255,118,46,',
    alpha: Math.random() * 0.45 + 0.12
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

function runBootSequence() {
  const bootScreen = document.getElementById('bootScreen');
  const bar = document.getElementById('bootProgressBar');
  const pct = document.getElementById('bootPercent');
  const txt = document.getElementById('bootStatusText');
  const skipBtn = document.getElementById('skipBootBtn');

  const steps = [
    'MOUNTING ENCRYPTED CASE VAULT',
    'LINKING FORENSIC LABS',
    'CALIBRATING EVIDENCE MATRIX',
    'AUTHORIZING BUREAU CREDENTIALS'
  ];

  let progress = 0;
  let closed = false;
  const finish = () => {
    if (closed) return;
    closed = true;
    bootScreen.classList.add('fade-out');
  };

  skipBtn.addEventListener('click', finish);

  const iv = setInterval(() => {
    progress += 12;
    if (progress > 100) progress = 100;
    bar.style.width = `${progress}%`;
    pct.textContent = `${progress}%`;
    const idx = Math.min(steps.length - 1, Math.floor((progress / 100) * steps.length));
    txt.textContent = steps[idx];
    if (progress >= 100) {
      clearInterval(iv);
      setTimeout(finish, 260);
    }
  }, 85);
}

// ============================================================================
// 5. NAVIGATION, TOASTS & RANKS
// ============================================================================

function getRankInfo(xp) {
  let current = RANKS[0];
  let next = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  return { current, next };
}

function showToast(message, tone = 'gold') {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast-item ${tone}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(20px)';
    el.style.transition = '0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3200);
}

function navigateTo(viewName) {
  playSfx('click');
  state.currentView = viewName;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === viewName);
  });

  document.getElementById('mobileDrawer').classList.remove('open');

  if (viewName === 'workspace') {
    startCaseTimer();
    renderWorkspace();
  } else {
    stopCaseTimer();
  }

  if (viewName === 'landing') renderLanding();
  if (viewName === 'dashboard') renderDashboard();
  if (viewName === 'cases') renderCaseLibrary();

  window.scrollTo({ top: 0, behavior: 'smooth' });
  saveState();
}

function openModal(id) {
  document.getElementById(id)?.classList.add('open');
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}

function updateHud() {
  const { current } = getRankInfo(state.player.xp);
  const initials = state.player.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(s => s[0].toUpperCase())
    .join('') || 'DD';

  document.getElementById('hudAgentInitials').textContent = initials;
  document.getElementById('hudAgentName').textContent = state.player.name.toUpperCase();
  document.getElementById('hudAgentRank').textContent = `${current.name} • ${state.player.xp} XP`;

  const hasActive = Object.values(state.caseProgress).some(p => p.status === 'progress');
  const wsBtn = document.getElementById('navWorkspaceBtn');
  const drawerWsBtn = document.getElementById('drawerWorkspaceBtn');
  if (hasActive || state.activeCaseId) {
    wsBtn.classList.remove('hidden');
    drawerWsBtn.classList.remove('hidden');
  }

  // Sound icons
  document.getElementById('soundIconOn').classList.toggle('hidden', !state.player.soundEnabled);
  document.getElementById('soundIconOff').classList.toggle('hidden', state.player.soundEnabled);
}

// ============================================================================
// 6. SVG PORTRAIT & FORENSIC ARTIFACT GENERATORS
// ============================================================================

function generatePortraitSVG(cfg) {
  const hairPath = cfg.style === 'bob'
    ? `<path d="M22 44 C22 14, 78 14, 78 44 L80 78 L66 78 L66 44 C66 28, 34 28, 34 44 L34 78 L20 78 Z" fill="${cfg.hair}"/>`
    : cfg.style === 'wave'
    ? `<path d="M18 46 C18 12, 82 12, 82 46 L84 88 L68 88 L68 44 C68 28, 32 28, 32 44 L32 88 L16 88 Z" fill="${cfg.hair}"/>`
    : cfg.style === 'updo'
    ? `<circle cx="50" cy="18" r="14" fill="${cfg.hair}"/><path d="M26 42 C26 18, 74 18, 74 42 C66 30, 34 30, 26 42 Z" fill="${cfg.hair}"/>`
    : cfg.style === 'buzz'
    ? `<path d="M29 42 C29 21, 71 21, 71 42 C64 33, 36 33, 29 42 Z" fill="${cfg.hair}"/>`
    : `<path d="M27 44 C27 17, 73 17, 73 44 C65 30, 35 30, 27 44 Z" fill="${cfg.hair}"/>`;

  const glasses = cfg.glasses
    ? `<g stroke="#D6B45A" stroke-width="1.8" fill="rgba(255,255,255,0.06)">
         <rect x="33" y="46" width="14" height="10" rx="2"/>
         <rect x="53" y="46" width="14" height="10" rx="2"/>
         <line x1="47" y1="50" x2="53" y2="50"/>
       </g>`
    : '';

  const beard = cfg.beard
    ? `<path d="M33 56 C33 74, 67 74, 67 56 C62 66, 38 66, 33 56 Z" fill="${cfg.hair}" opacity="0.82"/>`
    : '';

  return `
    <svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="rim-${cfg.accent.slice(1)}" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stop-color="${cfg.accent}" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="${cfg.bg}" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="100" height="112" fill="url(#rim-${cfg.accent.slice(1)})"/>
      <g stroke="rgba(255,255,255,0.07)" stroke-width="1">
        <line x1="0" y1="28" x2="100" y2="28"/><line x1="0" y1="56" x2="100" y2="56"/><line x1="0" y1="84" x2="100" y2="84"/>
      </g>
      <!-- Shoulders / Suit -->
      <path d="M10 112 C12 84, 34 78, 50 78 C66 78, 88 84, 90 112 Z" fill="${cfg.suit}"/>
      <polygon points="42,78 50,96 58,78" fill="#E8ECF5" opacity="0.85"/>
      <polygon points="48,80 52,80 51,98 49,98" fill="${cfg.accent}"/>
      <!-- Neck & Head -->
      <rect x="43" y="65" width="14" height="16" rx="4" fill="${cfg.skin}"/>
      ${hairPath}
      <ellipse cx="50" cy="49" rx="19" ry="22" fill="${cfg.skin}"/>
      <!-- Eyes & Nose -->
      <circle cx="41" cy="50" r="2.2" fill="#13161E"/>
      <circle cx="59" cy="50" r="2.2" fill="#13161E"/>
      <path d="M36 45 Q41 43 45 45" stroke="#1F1A18" stroke-width="1.5" fill="none"/>
      <path d="M55 45 Q59 43 64 45" stroke="#1F1A18" stroke-width="1.5" fill="none"/>
      <path d="M50 49 L48 56 L52 57" stroke="rgba(0,0,0,0.28)" stroke-width="1.4" fill="none"/>
      <path d="M44 62 Q50 64 56 62" stroke="#6E3B35" stroke-width="1.6" fill="none"/>
      ${beard}
      ${glasses}
    </svg>
  `;
}

function renderEvidencePhotoSVG(scene) {
  if (scene === 'vitrine') {
    return `<svg viewBox="0 0 600 220" width="100%" height="200">
      <rect width="600" height="220" fill="#0B0E15"/>
      <rect x="170" y="25" width="260" height="170" fill="rgba(130,170,220,0.08)" stroke="#4C6182" stroke-width="2"/>
      <circle cx="300" cy="105" r="46" fill="none" stroke="#FF303D" stroke-width="2.5" stroke-dasharray="7 5"/>
      <path d="M270 105 A30 30 0 1 0 300 75" stroke="#D6B45A" stroke-width="2" fill="none" marker-end="url(#arrow)"/>
      <rect x="378" y="138" width="28" height="18" fill="#D6B45A" opacity="0.7"/>
      <text x="20" y="28" fill="#FF303D" font-family="monospace" font-size="12">FORENSIC CAM // COUNTER-CLOCKWISE CUT</text>
      <text x="355" y="176" fill="#D6B45A" font-family="monospace" font-size="11">PLATINUM SCRATCH</text>
    </svg>`;
  }
  if (scene === 'balcony') {
    return `<svg viewBox="0 0 600 220" width="100%" height="200">
      <rect width="600" height="220" fill="#0B0E15"/>
      <line x1="120" y1="30" x2="120" y2="195" stroke="#2D3548" stroke-width="12"/>
      <line x1="120" y1="120" x2="460" y2="120" stroke="#39435B" stroke-width="8"/>
      <path d="M240 120 Q255 95 275 112 Q288 122 272 135" fill="none" stroke="#D6B45A" stroke-width="3.5"/>
      <circle cx="265" cy="116" r="24" fill="none" stroke="#FF303D" stroke-width="1.8" stroke-dasharray="4 4"/>
      <text x="20" y="28" fill="#FF303D" font-family="monospace" font-size="12">BALCONY LATCH // GOLD HAIRPIN RECOVERED</text>
    </svg>`;
  }
  if (scene === 'watch') {
    return `<svg viewBox="0 0 600 220" width="100%" height="200">
      <rect width="600" height="220" fill="#0B0E15"/>
      <circle cx="190" cy="110" r="58" fill="#151923" stroke="#D6B45A" stroke-width="4"/>
      <line x1="190" y1="110" x2="190" y2="68" stroke="#D6B45A" stroke-width="3.5"/>
      <line x1="190" y1="110" x2="165" y2="85" stroke="#FF303D" stroke-width="3"/>
      <path d="M150 70 L215 145 M210 65 L170 155" stroke="#8EB0E0" stroke-opacity="0.4" stroke-width="1.5"/>
      <rect x="350" y="55" width="140" height="90" rx="18" fill="#181C26" stroke="#FF762E" stroke-dasharray="6 4"/>
      <circle cx="395" cy="95" r="3" fill="#FF762E"/><circle cx="430" cy="112" r="3.5" fill="#FF762E"/><circle cx="455" cy="86" r="2.8" fill="#FF762E"/>
      <text x="128" y="192" fill="#D6B45A" font-family="monospace" font-size="12">WATCH STOPPED: 23:54</text>
      <text x="342" y="175" fill="#FF762E" font-family="monospace" font-size="12">RUBBER TREAD + COPPER FILINGS</text>
    </svg>`;
  }
  if (scene === 'painting') {
    return `<svg viewBox="0 0 600 220" width="100%" height="200">
      <rect width="600" height="220" fill="#0B0E15"/>
      <rect x="180" y="25" width="240" height="160" fill="#07080C" stroke="#D6B45A" stroke-width="10"/>
      <polygon points="186,31 225,31 198,60 186,70" fill="#2A3244"/>
      <polygon points="414,179 375,179 398,150 414,138" fill="#2A3244"/>
      <circle cx="455" cy="165" r="14" fill="#2B67D6" opacity="0.8"/>
      <text x="20" y="26" fill="#FF303D" font-family="monospace" font-size="12">BEVEL #11 SCALPEL CUT</text>
      <text x="380" y="205" fill="#70A8FF" font-family="monospace" font-size="11">COBALT LINSEED SMUDGE</text>
    </svg>`;
  }
  if (scene === 'vault') {
    return `<svg viewBox="0 0 600 220" width="100%" height="200">
      <rect width="600" height="220" fill="#0B0E15"/>
      <circle cx="155" cy="110" r="32" fill="#171B26" stroke="#D6B45A" stroke-width="3"/>
      <circle cx="235" cy="110" r="32" fill="#171B26" stroke="#D6B45A" stroke-width="3"/>
      <circle cx="315" cy="110" r="32" fill="#171B26" stroke="#D6B45A" stroke-width="3"/>
      <text x="147" y="117" fill="#FF303D" font-family="monospace" font-size="22" font-weight="bold">V</text>
      <text x="230" y="117" fill="#FF303D" font-family="monospace" font-size="22" font-weight="bold">I</text>
      <text x="307" y="117" fill="#FF303D" font-family="monospace" font-size="22" font-weight="bold">X</text>
      <ellipse cx="470" cy="112" rx="54" ry="26" fill="#28161E" stroke="#FF762E" stroke-dasharray="5 3"/>
      <text x="398" y="165" fill="#FF762E" font-family="monospace" font-size="11">SIZE 9.5 VELVET SLIPPER</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 600 220" width="100%" height="200">
    <rect width="600" height="220" fill="#0B0E15"/>
    <line x1="40" y1="150" x2="560" y2="150" stroke="#2D3548" stroke-width="4"/>
    <rect x="220" y="112" width="120" height="36" rx="8" fill="#1B3258" stroke="#D6B45A"/>
    <circle cx="245" cy="150" r="10" fill="#090B10" stroke="#7A86A1" stroke-width="3"/>
    <circle cx="315" cy="150" r="10" fill="#090B10" stroke="#7A86A1" stroke-width="3"/>
    <text x="24" y="34" fill="#2CE69B" font-family="monospace" font-size="13">HARBOR BRIDGE TOLL CAM // 02:11:04 AM</text>
    <text x="200" y="190" fill="#D6B45A" font-family="monospace" font-size="12">VEHICLE: E. REED INBOUND TO PIER 9</text>
  </svg>`;
}

// ============================================================================
// 7. LANDING, DASHBOARD & CASE LIBRARY RENDERERS
// ============================================================================

function renderLanding() {
  const solvedCount = Object.values(state.caseProgress).filter(p => p.status === 'solved').length;
  const { current } = getRankInfo(state.player.xp);
  document.getElementById('landingStatCases').textContent = `0${CASES.length}`;
  document.getElementById('landingStatSolved').textContent = solvedCount < 10 ? `0${solvedCount}` : `${solvedCount}`;
  document.getElementById('landingStatScore').textContent = state.player.totalScore.toLocaleString();
  document.getElementById('landingStatRank').textContent = current.name.split(' ')[0];

  const featured = document.getElementById('landingFeaturedGrid');
  featured.innerHTML = CASES.slice(0, 3).map(c => renderCaseCardHTML(c)).join('');
  bindCaseCardButtons(featured);
}

function renderDashboard() {
  const { current, next } = getRankInfo(state.player.xp);
  const initials = state.player.name.split(/\s+/).filter(Boolean).slice(0, 2).map(s => s[0].toUpperCase()).join('') || 'DD';

  document.getElementById('dashAvatar').textContent = initials;
  document.getElementById('dashBadgeCode').textContent = `BADGE #${state.player.badgeCode}`;
  document.getElementById('dashPlayerName').textContent = state.player.name;
  document.getElementById('dashPlayerTitle').textContent = `Field Division // ${state.player.specialty}`;
  document.getElementById('dashRankName').textContent = current.name;

  if (next) {
    const span = next.minXp - current.minXp;
    const gained = state.player.xp - current.minXp;
    const pct = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
    document.getElementById('dashXpCounter').textContent = `${state.player.xp} / ${next.minXp} XP`;
    document.getElementById('dashXpFill').style.width = `${pct}%`;
    document.getElementById('dashNextRankLabel').textContent = `Next Promotion: ${next.name} (${next.minXp} XP)`;
  } else {
    document.getElementById('dashXpCounter').textContent = `${state.player.xp} XP (MAX)`;
    document.getElementById('dashXpFill').style.width = '100%';
    document.getElementById('dashNextRankLabel').textContent = 'Maximum Bureau Clearance Achieved';
  }

  const progresses = CASES.map(c => getOrInitCaseProgress(c.id));
  const solvedCount = progresses.filter(p => p.status === 'solved').length;
  const activeCount = progresses.filter(p => p.status === 'progress').length;
  const totalClues = progresses.reduce((sum, p) => sum + p.reviewedEvidence.length, 0);

  document.getElementById('statTotalScore').textContent = state.player.totalScore.toLocaleString();
  document.getElementById('statCompleted').textContent = `${solvedCount} / ${CASES.length}`;
  document.getElementById('statActive').textContent = `${activeCount}`;
  document.getElementById('statCluesSub').textContent = `${totalClues} clues inspected`;

  const overallPct = Math.round((solvedCount / CASES.length) * 100);
  document.getElementById('dashOverallPct').textContent = `${overallPct}%`;
  document.getElementById('dashOverallFill').style.width = `${overallPct}%`;

  const miniList = document.getElementById('dashCaseMiniList');
  miniList.innerHTML = CASES.map(c => {
    const p = getOrInitCaseProgress(c.id);
    const cls = p.status === 'solved' ? 'solved' : p.status === 'progress' ? 'active' : '';
    const icon = p.status === 'solved' ? '✓' : p.status === 'progress' ? '●' : '○';
    return `<button class="mini-case-pip ${cls}" data-open-case="${c.id}" type="button">${c.number.replace('CASE ', '')}<br/>${icon}</button>`;
  }).join('');
  miniList.querySelectorAll('[data-open-case]').forEach(btn => {
    btn.addEventListener('click', () => startOrOpenCase(btn.dataset.openCase));
  });

  // Daily Challenge
  const todayKey = new Date().toISOString().slice(0, 10);
  const daily = getTodaysDailyMystery();
  document.getElementById('dashDailyTitle').textContent = daily.title;
  const dailyDone = state.dailyCompletedDate === todayKey;
  const statusEl = document.getElementById('dashDailyStatus');
  statusEl.textContent = dailyDone ? 'COMPLETED TODAY' : 'AVAILABLE TODAY';
  statusEl.className = `status-pill ${dailyDone ? 'done' : 'pending'}`;

  // Achievements
  document.getElementById('dashBadgeCount').textContent = `${state.unlockedAchievements.length} / ${ACHIEVEMENTS.length} UNLOCKED`;
  document.getElementById('achievementsGrid').innerHTML = ACHIEVEMENTS.map(a => {
    const unlocked = state.unlockedAchievements.includes(a.id);
    return `
      <div class="achievement-card ${unlocked ? 'unlocked' : ''}">
        <div class="ach-icon">${a.icon}</div>
        <div>
          <div class="ach-title">${a.title}</div>
          <div class="ach-desc">${a.desc}</div>
        </div>
      </div>
    `;
  }).join('');
}

let libCategory = 'All';
let libDifficulty = 'All';
let libSearch = '';

function renderCaseLibrary() {
  const filtered = CASES.filter(c => {
    const matchCat = libCategory === 'All' || c.category === libCategory;
    const matchDiff = libDifficulty === 'All' || c.difficulty === libDifficulty;
    const q = libSearch.trim().toLowerCase();
    const matchSearch = !q || c.title.toLowerCase().includes(q) || c.shortDesc.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
    return matchCat && matchDiff && matchSearch;
  });

  document.getElementById('libraryCountLabel').textContent = `SHOWING ${filtered.length} OF ${CASES.length} CASES`;
  const grid = document.getElementById('caseLibraryGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="glass-card" style="padding:2rem; grid-column:1/-1; text-align:center;">No matching dossiers found. Try clearing your filters.</div>`;
    return;
  }
  grid.innerHTML = filtered.map(c => renderCaseCardHTML(c)).join('');
  bindCaseCardButtons(grid);
}

function renderCaseCardHTML(c) {
  const prog = getOrInitCaseProgress(c.id);
  const diffCls = c.difficulty.toLowerCase();
  const statusBadge = prog.status === 'solved'
    ? `<span class="status-badge solved">SOLVED • ${prog.bestScore} PTS</span>`
    : prog.status === 'progress'
    ? `<span class="status-badge progress">IN PROGRESS (${prog.reviewedEvidence.length}/${c.evidence.length})</span>`
    : `<span class="status-badge unopened">UNOPENED DOSSIER</span>`;
  const btnText = prog.status === 'solved' ? 'REPLAY CASE' : prog.status === 'progress' ? 'RESUME CASE' : 'START CASE';

  return `
    <article class="case-card">
      <div class="case-card-media" style="background-image: url('${c.coverImage}');">
        <div class="case-card-badges">
          <span class="diff-badge ${diffCls}">${c.difficulty}</span>
          <span class="cat-badge">${c.category}</span>
        </div>
      </div>
      <div class="case-card-body">
        <div class="case-num-row">
          <span class="mono-red">${c.number}</span>
          ${statusBadge}
        </div>
        <h3 class="case-card-title">${c.title}</h3>
        <p class="case-card-desc">${c.shortDesc}</p>
        <div class="case-card-footer">
          <div class="case-reward-meta">
            <span>MAX REWARD</span>
            <strong>${c.basePoints} PTS • ${c.suspects.length} SUSPECTS</strong>
          </div>
          <button class="btn-aaa-primary sm" data-start-case="${c.id}" type="button">${btnText}</button>
        </div>
      </div>
    </article>
  `;
}

function bindCaseCardButtons(root) {
  root.querySelectorAll('[data-start-case]').forEach(btn => {
    btn.addEventListener('click', () => startOrOpenCase(btn.dataset.startCase));
  });
}

// ============================================================================
// 8. CASE WORKSPACE, TIMER, SUSPECTS & EVIDENCE ROOM
// ============================================================================

function getActiveCase() {
  return CASES.find(c => c.id === state.activeCaseId) || CASES[0];
}

function startOrOpenCase(caseId) {
  state.activeCaseId = caseId;
  const prog = getOrInitCaseProgress(caseId);
  if (prog.status === 'unopened') prog.status = 'progress';
  currentSelectedSuspectId = prog.flaggedSuspectId || null;
  currentSelectedEvidenceIds = new Set();
  state.currentWsTab = 'briefing';
  updateHud();
  navigateTo('workspace');
}

function restartCase(caseId) {
  const c = CASES.find(x => x.id === caseId);
  if (!c) return;
  const prevBest = state.caseProgress[caseId]?.bestScore || 0;
  const wasSolved = state.caseProgress[caseId]?.status === 'solved';
  state.caseProgress[caseId] = {
    status: 'progress',
    reviewedEvidence: [],
    flaggedSuspectId: null,
    hintsUsed: 0,
    timeRemaining: c.timeLimitSec,
    bestScore: prevBest,
    lastSolvedCorrect: wasSolved,
    boardNodes: buildDefaultBoardNodes(c),
    boardThreads: []
  };
  currentSelectedSuspectId = null;
  currentSelectedEvidenceIds = new Set();
  saveState();
  showToast(`Case ${c.number} reset to fresh investigation state.`, 'gold');
  renderWorkspace();
}

function startCaseTimer() {
  stopCaseTimer();
  timerInterval = setInterval(() => {
    if (state.currentView !== 'workspace') return;
    const c = getActiveCase();
    const prog = getOrInitCaseProgress(c.id);
    if (prog.timeRemaining > 0) {
      prog.timeRemaining -= 1;
      saveState();
    }
    updateTimerDisplay(prog.timeRemaining);
  }, 1000);
}

function stopCaseTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function formatSeconds(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateTimerDisplay(sec) {
  const el = document.getElementById('wsTimer');
  if (!el) return;
  if (sec <= 0) {
    el.textContent = 'OVERTIME';
    el.className = 'metric-val mono-red';
  } else {
    el.textContent = formatSeconds(sec);
    el.className = sec <= 60 ? 'metric-val mono-red' : 'metric-val mono-gold';
  }
}

function switchWorkspaceTab(tabName) {
  playSfx('click');
  state.currentWsTab = tabName;
  document.querySelectorAll('.ws-tab').forEach(t => t.classList.toggle('active', t.dataset.wstabs === tabName));
  document.querySelectorAll('.ws-panel').forEach(p => p.classList.toggle('active', p.id === `ws-panel-${tabName}`));
  if (tabName === 'board') renderInvestigationBoard();
  if (tabName === 'accusation') renderAccusationForm();
  saveState();
}

function renderWorkspace() {
  const c = getActiveCase();
  const prog = getOrInitCaseProgress(c.id);

  document.getElementById('wsCaseNumber').textContent = c.number;
  const diffEl = document.getElementById('wsCaseDifficulty');
  diffEl.textContent = c.difficulty.toUpperCase();
  diffEl.className = `diff-badge ${c.difficulty.toLowerCase()}`;
  document.getElementById('wsCaseCategory').textContent = c.category.toUpperCase();
  document.getElementById('wsCaseTitle').textContent = c.title;

  updateTimerDisplay(prog.timeRemaining);
  document.getElementById('wsProgressText').textContent = `${prog.reviewedEvidence.length} / ${c.evidence.length}`;
  document.getElementById('wsHintsLeft').textContent = `${c.hints.length - prog.hintsUsed} / ${c.hints.length}`;
  const potential = Math.max(250, c.basePoints - prog.hintsUsed * c.hintCost);
  document.getElementById('wsPotentialScore').textContent = `${potential} PTS`;

  document.getElementById('tabSuspectCount').textContent = `${c.suspects.length}`;
  document.getElementById('tabEvidenceCount').textContent = `${prog.reviewedEvidence.length}/${c.evidence.length}`;

  // Briefing
  document.getElementById('wsBriefingImg').style.backgroundImage = `url('${c.coverImage}')`;
  document.getElementById('wsBriefingHeadline').textContent = c.headline;
  document.getElementById('wsBriefingStory').textContent = c.story;
  document.getElementById('wsBriefingFacts').innerHTML = `
    <div class="fact-box"><span>CRIME LOCATION</span><strong>${c.location}</strong></div>
    <div class="fact-box"><span>TIME WINDOW</span><strong>${c.timeOfCrime}</strong></div>
    <div class="fact-box"><span>SUBJECT / TARGET</span><strong>${c.victimOrTarget}</strong></div>
  `;

  // Checklist
  const evDone = prog.reviewedEvidence.length >= Math.ceil(c.evidence.length * 0.6);
  const boardDone = prog.boardThreads.length >= 1;
  const flagDone = Boolean(prog.flaggedSuspectId);
  document.getElementById('wsChecklist').innerHTML = `
    <li class="${evDone ? 'done' : ''}">${evDone ? '✓' : '○'} Inspect forensic evidence (${prog.reviewedEvidence.length}/${c.evidence.length} reviewed)</li>
    <li class="${flagDone ? 'done' : ''}">${flagDone ? '✓' : '○'} Flag prime suspect in Suspect Dossiers</li>
    <li class="${boardDone ? 'done' : ''}">${boardDone ? '✓' : '○'} Link leads on Investigation Board (${prog.boardThreads.length} threads)</li>
    <li>○ Submit final verdict in Accusation Tribunal</li>
  `;

  // Hints feed
  document.getElementById('wsHintCountSmall').textContent = `${prog.hintsUsed} USED`;
  const hintFeed = document.getElementById('wsHintFeed');
  if (prog.hintsUsed === 0) {
    hintFeed.innerHTML = `<p class="muted-text small">No intelligence hints requested yet. Smart Hints guide you toward overlooked contradictions without revealing the culprit.</p>`;
  } else {
    hintFeed.innerHTML = c.hints.slice(0, prog.hintsUsed).map((h, i) =>
      `<div class="hint-item-pill"><strong>HINT #${i + 1}:</strong> ${h}</div>`
    ).join('');
  }

  renderSuspects(c, prog);
  renderEvidenceRoom(c, prog);
  switchWorkspaceTab(state.currentWsTab || 'briefing');
}

function renderSuspects(c, prog) {
  const grid = document.getElementById('suspectsGrid');
  grid.innerHTML = c.suspects.map(s => {
    const isFlagged = prog.flaggedSuspectId === s.id;
    return `
      <article class="suspect-card ${isFlagged ? 'flagged' : ''}">
        <div class="suspect-header">
          <div class="suspect-portrait-box">${generatePortraitSVG(s.avatarCfg)}</div>
          <div class="suspect-id-meta">
            <h4>${s.name}</h4>
            <div class="suspect-occ">${s.occupation}</div>
            <span class="suspect-age-pill">AGE ${s.age}</span>
          </div>
        </div>
        <div class="suspect-section">
          <span class="suspect-section-lbl">BACKGROUND</span>
          <p>${s.background}</p>
        </div>
        <div class="suspect-section">
          <span class="suspect-section-lbl">PERSONAL STATEMENT</span>
          <p class="suspect-statement">${s.statement}</p>
        </div>
        <div class="suspect-section">
          <span class="suspect-section-lbl">IMPORTANT INFORMATION</span>
          <p>${s.importantInfo}</p>
        </div>
        <div class="suspect-actions">
          <button class="btn-aaa-secondary sm" data-flag-suspect="${s.id}" type="button">
            ${isFlagged ? '★ PRIME SUSPECT' : 'FLAG SUSPECT'}
          </button>
          <button class="btn-outline-gold" data-pin-suspect="${s.id}" type="button">BOARD</button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-flag-suspect]').forEach(btn => {
    btn.addEventListener('click', () => {
      playSfx('pin');
      const sid = btn.dataset.flagSuspect;
      prog.flaggedSuspectId = prog.flaggedSuspectId === sid ? null : sid;
      currentSelectedSuspectId = prog.flaggedSuspectId;
      saveState();
      renderWorkspace();
      showToast(prog.flaggedSuspectId ? 'Prime suspect flagged for tribunal.' : 'Suspect flag cleared.', 'red');
    });
  });

  grid.querySelectorAll('[data-pin-suspect]').forEach(btn => {
    btn.addEventListener('click', () => switchWorkspaceTab('board'));
  });
}

let activeEvTypeFilter = 'All';

function renderEvidenceRoom(c, prog) {
  const grid = document.getElementById('evidenceGrid');
  const iconMap = {
    'Photographic Evidence': '📷',
    'Secret Document': '📁',
    'Handwritten Letter': '✉️',
    'Witness Statement': '🎙️',
    'Time Record': '⏱️',
    'Important Note': '🔬'
  };

  const items = c.evidence.filter(e => activeEvTypeFilter === 'All' || e.type === activeEvTypeFilter);
  grid.innerHTML = items.map(ev => {
    const reviewed = prog.reviewedEvidence.includes(ev.id);
    return `
      <article class="evidence-card ${reviewed ? 'reviewed' : ''}" data-open-ev="${ev.id}">
        <div class="ev-card-top">
          <div class="ev-icon-badge">${iconMap[ev.type] || '📄'}</div>
          <span class="ev-reviewed-tag">${reviewed ? '✓ REVIEWED' : ev.code}</span>
        </div>
        <div class="ev-type-lbl">${ev.type.toUpperCase()}</div>
        <h4 class="ev-title">${ev.title}</h4>
        <p class="ev-summary">${ev.summary}</p>
        <div class="ev-open-cta">INSPECT FORENSIC FILE &rarr;</div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-open-ev]').forEach(card => {
    card.addEventListener('click', () => openEvidenceModal(card.dataset.openEv));
  });
}

function openEvidenceModal(evId) {
  playSfx('click');
  const c = getActiveCase();
  const prog = getOrInitCaseProgress(c.id);
  const ev = c.evidence.find(x => x.id === evId);
  if (!ev) return;

  currentModalEvidenceId = evId;
  document.getElementById('evModalType').textContent = ev.type.toUpperCase();
  document.getElementById('evModalCode').textContent = ev.code;
  document.getElementById('evModalTitle').textContent = ev.title;
  document.getElementById('evModalAnalysis').textContent = ev.analysis;

  const stage = document.getElementById('evModalArtifact');
  if (ev.artifactKind === 'photo') {
    stage.innerHTML = `
      <div class="artifact-photo-frame">
        ${renderEvidencePhotoSVG(ev.photoScene)}
        <div class="artifact-photo-caption">${ev.caption}</div>
      </div>`;
  } else if (ev.artifactKind === 'letter') {
    stage.innerHTML = `<div class="artifact-letter">${ev.letterText}</div>`;
  } else if (ev.artifactKind === 'table') {
    stage.innerHTML = `
      <table class="artifact-table">
        <thead><tr>${ev.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${ev.rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`;
  } else {
    stage.innerHTML = `<pre class="artifact-doc" style="white-space:pre-wrap;">${ev.docText}</pre>`;
  }

  const reviewed = prog.reviewedEvidence.includes(evId);
  const markBtn = document.getElementById('evMarkReviewedBtn');
  markBtn.textContent = reviewed ? '✓ EVIDENCE REVIEWED' : 'MARK AS REVIEWED (+25 XP)';
  markBtn.disabled = reviewed;

  openModal('evidenceModal');
}

function markEvidenceReviewed(evId) {
  const c = getActiveCase();
  const prog = getOrInitCaseProgress(c.id);
  if (prog.reviewedEvidence.includes(evId)) return;

  prog.reviewedEvidence.push(evId);
  awardXp(25);
  playSfx('pin');

  if (prog.reviewedEvidence.length === c.evidence.length) {
    unlockAchievement('sharp_eye');
  }
  saveState();
  updateHud();
  renderWorkspace();
  openEvidenceModal(evId);
  showToast('Evidence logged into forensic ledger (+25 XP).', 'emerald');
}

// ============================================================================
// 9. INTERACTIVE INVESTIGATION BOARD (DRAG, RED THREADS, CUSTOM NOTES)
// ============================================================================

function renderInvestigationBoard() {
  const c = getActiveCase();
  const prog = getOrInitCaseProgress(c.id);
  const nodesLayer = document.getElementById('boardNodesLayer');

  nodesLayer.innerHTML = prog.boardNodes.map(n => {
    let typeClass = 'evidence-node';
    let kindLabel = 'EVIDENCE';
    let statusDot = '';
    if (n.kind === 'suspect') {
      typeClass = 'suspect-node';
      kindLabel = 'SUSPECT';
    } else if (n.kind === 'note') {
      typeClass = 'note-node';
      kindLabel = 'DETECTIVE NOTE';
    } else {
      const rev = prog.reviewedEvidence.includes(n.refId);
      statusDot = rev ? '✓' : '•';
    }
    const isSource = boardConnectSourceId === n.id ? 'connect-source' : '';
    const delBtn = n.kind === 'note' ? `<button class="node-delete-btn" data-del-note="${n.id}" type="button" title="Remove Note">&times;</button>` : '';

    return `
      <div class="board-node ${typeClass} ${isSource}" data-node-id="${n.id}" style="left:${n.x}px; top:${n.y}px;">
        <span class="node-pin"></span>
        <div class="node-kind"><span>${kindLabel} ${statusDot}</span>${delBtn}</div>
        <div class="node-title">${escapeHtml(n.title)}</div>
        <div class="node-sub">${escapeHtml(n.sub)}</div>
      </div>
    `;
  }).join('');

  // Bind note delete
  nodesLayer.querySelectorAll('[data-del-note]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const nid = btn.dataset.delNote;
      prog.boardNodes = prog.boardNodes.filter(n => n.id !== nid);
      prog.boardThreads = prog.boardThreads.filter(t => t.from !== nid && t.to !== nid);
      saveState();
      renderInvestigationBoard();
    });
  });

  // Bind pointer drag & connect click
  nodesLayer.querySelectorAll('.board-node').forEach(el => {
    bindBoardNodeInteraction(el, prog);
  });

  renderBoardThreads(prog);
}

function bindBoardNodeInteraction(el, prog) {
  let dragging = false;
  let moved = false;
  let startX = 0, startY = 0, origX = 0, origY = 0;
  const nodeId = el.dataset.nodeId;
  const board = document.getElementById('investigationBoard');

  el.addEventListener('pointerdown', (e) => {
    if (e.target.closest('[data-del-note]')) return;
    if (boardConnectMode) {
      handleBoardConnectClick(nodeId, prog);
      return;
    }
    const node = prog.boardNodes.find(n => n.id === nodeId);
    if (!node) return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    origX = node.x;
    origY = node.y;
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
    const node = prog.boardNodes.find(n => n.id === nodeId);
    if (!node) return;
    const maxX = board.clientWidth - 196;
    const maxY = board.clientHeight - 110;
    node.x = Math.max(12, Math.min(maxX, origX + dx));
    node.y = Math.max(18, Math.min(maxY, origY + dy));
    el.style.left = `${node.x}px`;
    el.style.top = `${node.y}px`;
    renderBoardThreads(prog);
  });

  el.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    if (moved) saveState();
  });
}

function handleBoardConnectClick(nodeId, prog) {
  playSfx('pin');
  if (!boardConnectSourceId) {
    boardConnectSourceId = nodeId;
    document.getElementById('boardStatusHint').textContent = 'Select a second card to stretch a red thread.';
    renderInvestigationBoard();
    return;
  }
  if (boardConnectSourceId === nodeId) {
    boardConnectSourceId = null;
    renderInvestigationBoard();
    return;
  }

  const exists = prog.boardThreads.some(
    t => (t.from === boardConnectSourceId && t.to === nodeId) || (t.from === nodeId && t.to === boardConnectSourceId)
  );
  if (!exists) {
    prog.boardThreads.push({
      id: `th-${Date.now()}`,
      from: boardConnectSourceId,
      to: nodeId,
      label: 'LINKED'
    });
    if (prog.boardThreads.length >= 4) unlockAchievement('board_architect');
    saveState();
    showToast('Red thread pinned! Click a thread to cycle its tag or double-click to remove.', 'gold');
  }
  boardConnectSourceId = null;
  document.getElementById('boardStatusHint').textContent = 'Connection pinned. Select another pair or turn off Draw Red Thread.';
  renderInvestigationBoard();
}

function renderBoardThreads(prog) {
  const svg = document.getElementById('boardSvgLayer');
  const labelsCycle = ['LINKED', 'CONTRADICTS', 'MOTIVE', 'ALIBI BROKEN'];

  svg.innerHTML = prog.boardThreads.map(t => {
    const a = prog.boardNodes.find(n => n.id === t.from);
    const b = prog.boardNodes.find(n => n.id === t.to);
    if (!a || !b) return '';
    const x1 = a.x + 92;
    const y1 = a.y + 4;
    const x2 = b.x + 92;
    const y2 = b.y + 4;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;

    return `
      <g data-thread-id="${t.id}">
        <line class="board-thread-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"></line>
        <line class="board-thread-hit" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"></line>
        <rect x="${mx - 42}" y="${my - 10}" width="84" height="17" rx="4" fill="#0B0D14" stroke="#FF303D" stroke-width="0.9"></rect>
        <text class="board-thread-label" x="${mx}" y="${my + 2}">${t.label}</text>
      </g>
    `;
  }).join('');

  svg.querySelectorAll('[data-thread-id]').forEach(g => {
    g.addEventListener('click', () => {
      const tid = g.dataset.threadId;
      const th = prog.boardThreads.find(x => x.id === tid);
      if (!th) return;
      const nextIdx = (labelsCycle.indexOf(th.label) + 1) % labelsCycle.length;
      th.label = labelsCycle[nextIdx];
      saveState();
      renderBoardThreads(prog);
    });
    g.addEventListener('dblclick', () => {
      const tid = g.dataset.threadId;
      prog.boardThreads = prog.boardThreads.filter(x => x.id !== tid);
      saveState();
      renderInvestigationBoard();
      showToast('Red thread removed from board.', 'red');
    });
  });

  document.getElementById('boardConnectionCount').textContent = `${prog.boardThreads.length} ACTIVE RED THREADS`;
}

// ============================================================================
// 10. SMART HINT SYSTEM
// ============================================================================

function openHintModal() {
  const c = getActiveCase();
  const prog = getOrInitCaseProgress(c.id);
  const content = document.getElementById('hintModalContent');
  const reqBtn = document.getElementById('requestNextHintBtn');

  if (prog.hintsUsed === 0) {
    content.innerHTML = `<div class="muted-text small">No hints unlocked for ${c.number} yet.</div>`;
  } else {
    content.innerHTML = c.hints.slice(0, prog.hintsUsed).map((h, i) =>
      `<div class="hint-item-pill"><strong>HINT #${i + 1}:</strong> ${h}</div>`
    ).join('');
  }

  if (prog.hintsUsed >= c.hints.length) {
    reqBtn.disabled = true;
    reqBtn.textContent = 'ALL HINTS UNLOCKED (3/3)';
  } else {
    reqBtn.disabled = false;
    reqBtn.textContent = `DECRYPT HINT #${prog.hintsUsed + 1} (-${c.hintCost} PTS)`;
  }
  openModal('hintModal');
}

function requestNextHint() {
  const c = getActiveCase();
  const prog = getOrInitCaseProgress(c.id);
  if (prog.hintsUsed >= c.hints.length) return;
  prog.hintsUsed += 1;
  playSfx('hint');
  saveState();
  renderWorkspace();
  openHintModal();
  showToast(`Intelligence Hint #${prog.hintsUsed} decrypted (-${c.hintCost} pts potential).`, 'gold');
}

// ============================================================================
// 11. FINAL ACCUSATION & RESULTS ENGINE
// ============================================================================

function renderAccusationForm() {
  const c = getActiveCase();
  const suspectList = document.getElementById('accuseSuspectList');
  suspectList.innerHTML = c.suspects.map(s => `
    <button class="accuse-suspect-option ${currentSelectedSuspectId === s.id ? 'selected' : ''}" data-accuse-s="${s.id}" type="button">
      <strong>${s.name}</strong>
      <span>${s.occupation}</span>
    </button>
  `).join('');

  suspectList.querySelectorAll('[data-accuse-s]').forEach(btn => {
    btn.addEventListener('click', () => {
      playSfx('click');
      currentSelectedSuspectId = btn.dataset.accuseS;
      renderAccusationForm();
    });
  });

  const evList = document.getElementById('accuseEvidenceList');
  evList.innerHTML = c.evidence.map(ev => {
    const sel = currentSelectedEvidenceIds.has(ev.id);
    return `
      <button class="accuse-ev-option ${sel ? 'selected' : ''}" data-accuse-ev="${ev.id}" type="button">
        <span class="ev-check-box">${sel ? '✓' : ''}</span>
        <div>
          <strong style="display:block; font-size:0.9rem;">${ev.title}</strong>
          <span class="muted-text" style="font-size:0.75rem;">${ev.code} • ${ev.type}</span>
        </div>
      </button>
    `;
  }).join('');

  evList.querySelectorAll('[data-accuse-ev]').forEach(btn => {
    btn.addEventListener('click', () => {
      playSfx('click');
      const eid = btn.dataset.accuseEv;
      if (currentSelectedEvidenceIds.has(eid)) currentSelectedEvidenceIds.delete(eid);
      else currentSelectedEvidenceIds.add(eid);
      renderAccusationForm();
    });
  });

  const chips = document.getElementById('reasonQuickChips');
  chips.innerHTML = c.reasonChips.map(text =>
    `<button class="reason-chip" data-chip-text="${escapeHtml(text)}" type="button">+ ${escapeHtml(text)}</button>`
  ).join('');
  chips.querySelectorAll('[data-chip-text]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ta = document.getElementById('accuseExplanation');
      const addition = btn.dataset.chipText;
      ta.value = ta.value.trim() ? `${ta.value.trim()} ${addition}.` : `${addition}.`;
    });
  });
}

function submitFinalAccusation() {
  const c = getActiveCase();
  const prog = getOrInitCaseProgress(c.id);
  const explanation = document.getElementById('accuseExplanation').value.trim();

  if (!currentSelectedSuspectId) {
    showToast('Select who is responsible before submitting.', 'red');
    return;
  }
  if (currentSelectedEvidenceIds.size < 2) {
    showToast('Select at least 2 supporting evidence items.', 'red');
    return;
  }
  if (explanation.length < 15) {
    showToast('Enter a brief investigative explanation (min 15 characters).', 'red');
    return;
  }

  stopCaseTimer();

  const isCorrectSuspect = currentSelectedSuspectId === c.culpritId;
  const matchedKeyEv = c.keyEvidenceIds.filter(id => currentSelectedEvidenceIds.has(id)).length;
  const culprit = c.suspects.find(s => s.id === c.culpritId);

  const timeSpent = Math.max(1, c.timeLimitSec - prog.timeRemaining);
  const timeBonus = prog.timeRemaining > 0 ? Math.round((prog.timeRemaining / c.timeLimitSec) * 300) : 0;
  const clueBonus = prog.reviewedEvidence.length * 40;
  const evidenceMatchBonus = matchedKeyEv * 75;
  const hintPenalty = prog.hintsUsed * c.hintCost;

  let finalScore = 0;
  let newlyUnlocked = [];

  if (isCorrectSuspect) {
    finalScore = Math.max(300, c.basePoints + timeBonus + clueBonus + evidenceMatchBonus - hintPenalty);
    const prevBest = prog.bestScore || 0;
    const scoreDelta = Math.max(0, finalScore - prevBest);
    state.player.totalScore += scoreDelta;
    if (finalScore > prevBest) prog.bestScore = finalScore;
    prog.status = 'solved';
    prog.lastSolvedCorrect = true;

    const xpEarned = Math.round(finalScore * 0.4);
    awardXp(xpEarned);

    newlyUnlocked.push(...checkCaseAchievements(c, prog, matchedKeyEv));
    playSfx('victory');
  } else {
    finalScore = Math.max(50, Math.round(clueBonus * 0.5));
    playSfx('fail');
  }

  saveState();
  updateHud();
  renderResultsView(c, prog, isCorrectSuspect, finalScore, timeSpent, culprit, newlyUnlocked);
}

function renderResultsView(c, prog, isCorrect, finalScore, timeSpent, culprit, newlyUnlocked) {
  const card = document.getElementById('resultsCard');
  card.classList.toggle('failed', !isCorrect);

  document.getElementById('resultsVerdictStamp').textContent = isCorrect ? 'CASE CLOSED' : 'SUSPECT CLEARED';
  document.getElementById('resultsCaseLabel').textContent = `${c.number} // ${c.title.toUpperCase()}`;
  document.getElementById('resultsTitle').textContent = isCorrect ? 'PERPETRATOR APPREHENDED' : 'INVESTIGATION MISFIRED';
  document.getElementById('resultsSubtitle').textContent = isCorrect
    ? `Outstanding forensic work, ${state.player.name}. Your deduction matched the physical and timeline evidence.`
    : `Your accusation missed the true perpetrator. Review the official forensic breakdown below and replay the dossier.`;

  document.getElementById('resFinalScore').textContent = `${finalScore}`;
  document.getElementById('resCluesFound').textContent = `${prog.reviewedEvidence.length} / ${c.evidence.length}`;
  document.getElementById('resHintsUsed').textContent = `${prog.hintsUsed}`;
  document.getElementById('resTimeTaken').textContent = formatSeconds(timeSpent);
  document.getElementById('resCulpritReveal').textContent = `True Culprit: ${culprit.name} (${culprit.occupation})`;
  document.getElementById('resActualExplanation').textContent = c.solutionExplanation;

  const badgesWrap = document.getElementById('resUnlockedBadgesWrap');
  const badgesRow = document.getElementById('resUnlockedBadges');
  if (newlyUnlocked.length > 0) {
    badgesWrap.classList.remove('hidden');
    badgesRow.innerHTML = newlyUnlocked.map(a =>
      `<span class="unlocked-badge-pill">${a.icon} ${a.title}</span>`
    ).join('');
  } else {
    badgesWrap.classList.add('hidden');
  }

  navigateTo('results');
}

function awardXp(amount) {
  state.player.xp += amount;
}

function unlockAchievement(id) {
  if (state.unlockedAchievements.includes(id)) return null;
  state.unlockedAchievements.push(id);
  const ach = ACHIEVEMENTS.find(a => a.id === id);
  if (ach) showToast(`Achievement Unlocked: ${ach.icon} ${ach.title}!`, 'gold');
  return ach || null;
}

function checkCaseAchievements(c, prog, matchedKeyEv) {
  const unlocked = [];
  const pushIf = (res) => { if (res) unlocked.push(res); };
  pushIf(unlockAchievement('first_case'));
  if (prog.hintsUsed === 0) pushIf(unlockAchievement('no_hints'));
  if (prog.timeRemaining >= c.timeLimitSec * 0.5) pushIf(unlockAchievement('speed_sleuth'));
  if (matchedKeyEv === c.keyEvidenceIds.length) pushIf(unlockAchievement('perfect_verdict'));
  const allSolved = CASES.every(cs => getOrInitCaseProgress(cs.id).status === 'solved');
  if (allSolved) pushIf(unlockAchievement('master_desk'));
  return unlocked;
}

// ============================================================================
// 12. DAILY MYSTERY CHALLENGE & PROFILE MODAL
// ============================================================================

function getTodaysDailyMystery() {
  const dayNum = Math.floor(Date.now() / 86400000);
  return DAILY_MYSTERIES[dayNum % DAILY_MYSTERIES.length];
}

function openDailyChallengeModal() {
  const daily = getTodaysDailyMystery();
  const todayKey = new Date().toISOString().slice(0, 10);
  const alreadyDone = state.dailyCompletedDate === todayKey;

  document.getElementById('dailyModalTitle').textContent = daily.title;
  document.getElementById('dailyModalStory').textContent = daily.story;
  const resultEl = document.getElementById('dailyModalResult');
  const optEl = document.getElementById('dailyModalOptions');

  if (alreadyDone) {
    resultEl.classList.remove('hidden');
    resultEl.innerHTML = `<strong>Completed Today (+250 XP Claimed):</strong> ${daily.explanation}`;
    optEl.innerHTML = '';
  } else {
    resultEl.classList.add('hidden');
    optEl.innerHTML = daily.options.map(o =>
      `<button class="daily-option-btn" data-daily-opt="${o.id}" type="button">${o.text}</button>`
    ).join('');

    optEl.querySelectorAll('[data-daily-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = daily.options.find(x => x.id === btn.dataset.dailyOpt);
        optEl.querySelectorAll('button').forEach(b => (b.disabled = true));
        if (picked.correct) {
          btn.classList.add('correct');
          state.dailyCompletedDate = todayKey;
          state.dailyStreak += 1;
          awardXp(250);
          state.player.totalScore += 250;
          unlockAchievement('daily_operative');
          playSfx('victory');
          saveState();
          updateHud();
          if (state.currentView === 'dashboard') renderDashboard();
          resultEl.classList.remove('hidden');
          resultEl.innerHTML = `<strong style="color:var(--emerald);">CORRECT (+250 XP)!</strong> ${daily.explanation}`;
        } else {
          btn.classList.add('wrong');
          playSfx('fail');
          resultEl.classList.remove('hidden');
          resultEl.innerHTML = `<strong style="color:var(--neon-red);">INCORRECT:</strong> Re-read the clue carefully or try again tomorrow!`;
        }
      });
    });
  }
  openModal('dailyModal');
}

function openProfileModal() {
  resetConfirmArmed = false;
  document.getElementById('resetProgressBtn').textContent = 'RESET ALL DATA';
  document.getElementById('inputAgentName').value = state.player.name;
  document.getElementById('inputAgentSpecialty').value = state.player.specialty;
  openModal('profileModal');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// 13. INITIALIZATION & EVENT WIRING
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  runBootSequence();

  // Initialize progress entries safely
  CASES.forEach(c => getOrInitCaseProgress(c.id));
  updateHud();
  renderLanding();

  // Primary navigation
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileDrawer').classList.toggle('open');
  });

  // Hero CTAs
  document.getElementById('heroStartBtn').addEventListener('click', () => {
    startOrOpenCase(state.activeCaseId || 'case-1');
  });
  document.getElementById('heroExploreBtn').addEventListener('click', () => navigateTo('cases'));
  document.getElementById('heroDailyBtn').addEventListener('click', openDailyChallengeModal);

  // Sound toggle
  document.getElementById('soundToggleBtn').addEventListener('click', () => {
    state.player.soundEnabled = !state.player.soundEnabled;
    saveState();
    updateHud();
    if (state.player.soundEnabled) playSfx('click');
  });

  // Profile buttons
  document.getElementById('playerProfileBtn').addEventListener('click', openProfileModal);
  document.getElementById('drawerProfileBtn').addEventListener('click', () => {
    document.getElementById('mobileDrawer').classList.remove('open');
    openProfileModal();
  });
  document.getElementById('dashEditProfileBtn').addEventListener('click', openProfileModal);
  document.getElementById('dashOpenDailyBtn').addEventListener('click', openDailyChallengeModal);
  document.getElementById('dashLaunchDailyBtn').addEventListener('click', openDailyChallengeModal);
  document.getElementById('dashContinueBtn').addEventListener('click', () => {
    startOrOpenCase(state.activeCaseId || 'case-1');
  });

  document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inputAgentName').value.trim();
    const spec = document.getElementById('inputAgentSpecialty').value;
    if (name) state.player.name = name;
    state.player.specialty = spec;
    saveState();
    updateHud();
    if (state.currentView === 'dashboard') renderDashboard();
    closeModal('profileModal');
    showToast(`Agent credentials updated: ${state.player.name}`, 'gold');
  });

  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    const btn = document.getElementById('resetProgressBtn');
    if (!resetConfirmArmed) {
      resetConfirmArmed = true;
      btn.textContent = 'CONFIRM FULL RESET?';
      return;
    }
    localStorage.removeItem(STORAGE_KEY);
    state = createDefaultState();
    CASES.forEach(c => getOrInitCaseProgress(c.id));
    saveState();
    closeModal('profileModal');
    updateHud();
    navigateTo('landing');
    showToast('All bureau progress reset.', 'red');
  });

  // Case Library search & filters
  document.getElementById('caseSearchInput').addEventListener('input', (e) => {
    libSearch = e.target.value;
    renderCaseLibrary();
  });

  document.getElementById('categoryFilterChips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    libCategory = btn.dataset.cat;
    document.querySelectorAll('#categoryFilterChips .filter-chip').forEach(b => b.classList.toggle('active', b === btn));
    renderCaseLibrary();
  });

  document.getElementById('difficultyFilterChips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-diff]');
    if (!btn) return;
    libDifficulty = btn.dataset.diff;
    document.querySelectorAll('#difficultyFilterChips .filter-chip').forEach(b => b.classList.toggle('active', b === btn));
    renderCaseLibrary();
  });

  // Workspace controls
  document.getElementById('wsBackToLibraryBtn').addEventListener('click', () => navigateTo('cases'));
  document.getElementById('wsRestartBtn').addEventListener('click', () => restartCase(getActiveCase().id));
  document.getElementById('wsHintBtn').addEventListener('click', openHintModal);
  document.getElementById('requestNextHintBtn').addEventListener('click', requestNextHint);

  document.querySelectorAll('.ws-tab').forEach(tab => {
    tab.addEventListener('click', () => switchWorkspaceTab(tab.dataset.wstabs));
  });
  document.querySelectorAll('[data-goto-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchWorkspaceTab(btn.dataset.gotoTab));
  });

  // Evidence room type filters
  document.getElementById('evidenceTypeFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-evtype]');
    if (!btn) return;
    activeEvTypeFilter = btn.dataset.evtype;
    document.querySelectorAll('#evidenceTypeFilters .filter-chip').forEach(b => b.classList.toggle('active', b === btn));
    const c = getActiveCase();
    renderEvidenceRoom(c, getOrInitCaseProgress(c.id));
  });

  // Evidence modal actions
  document.getElementById('evMarkReviewedBtn').addEventListener('click', () => {
    if (currentModalEvidenceId) markEvidenceReviewed(currentModalEvidenceId);
  });
  document.getElementById('evPinBoardBtn').addEventListener('click', () => {
    closeModal('evidenceModal');
    switchWorkspaceTab('board');
  });

  // Board toolbar actions
  document.getElementById('boardConnectModeBtn').addEventListener('click', () => {
    boardConnectMode = !boardConnectMode;
    boardConnectSourceId = null;
    document.getElementById('connectModeState').textContent = boardConnectMode ? 'ON' : 'OFF';
    document.getElementById('boardConnectModeBtn').classList.toggle('active-connect', boardConnectMode);
    document.getElementById('boardStatusHint').textContent = boardConnectMode
      ? 'Click any card, then click a second card to connect with a red thread.'
      : 'Drag cards to organize. Toggle Draw Red Thread to connect suspects & clues.';
    renderInvestigationBoard();
  });

  document.getElementById('boardAddNoteBtn').addEventListener('click', () => {
    document.getElementById('inputNoteTitle').value = '';
    document.getElementById('inputNoteBody').value = '';
    openModal('noteModal');
  });

  document.getElementById('boardNoteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('inputNoteTitle').value.trim();
    const body = document.getElementById('inputNoteBody').value.trim();
    if (!title || !body) return;
    const prog = getOrInitCaseProgress(getActiveCase().id);
    prog.boardNodes.push({
      id: `note-${Date.now()}`,
      kind: 'note',
      refId: null,
      title,
      sub: body,
      x: 340 + Math.round(Math.random() * 80),
      y: 190 + Math.round(Math.random() * 60)
    });
    playSfx('pin');
    saveState();
    closeModal('noteModal');
    renderInvestigationBoard();
  });

  document.getElementById('boardAutoLayoutBtn').addEventListener('click', () => {
    const c = getActiveCase();
    const prog = getOrInitCaseProgress(c.id);
    const customNotes = prog.boardNodes.filter(n => n.kind === 'note');
    prog.boardNodes = buildDefaultBoardNodes(c).concat(
      customNotes.map((n, i) => ({ ...n, x: 740, y: 270 + i * 130 }))
    );
    saveState();
    renderInvestigationBoard();
    showToast('Investigation wall organized.', 'gold');
  });

  document.getElementById('boardClearThreadsBtn').addEventListener('click', () => {
    const prog = getOrInitCaseProgress(getActiveCase().id);
    prog.boardThreads = [];
    saveState();
    renderInvestigationBoard();
    showToast('All red threads cleared.', 'red');
  });

  // Final Accusation submit
  document.getElementById('submitInvestigationBtn').addEventListener('click', submitFinalAccusation);

  // Results buttons
  document.getElementById('resToLibraryBtn').addEventListener('click', () => navigateTo('cases'));
  document.getElementById('resRetryBtn').addEventListener('click', () => {
    const cid = getActiveCase().id;
    restartCase(cid);
    navigateTo('workspace');
  });
  document.getElementById('resNextCaseBtn').addEventListener('click', () => {
    const idx = CASES.findIndex(c => c.id === getActiveCase().id);
    const next = CASES[(idx + 1) % CASES.length];
    startOrOpenCase(next.id);
  });

  // Modal close buttons & backdrop click
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.classList.remove('open');
    });
  });
});
