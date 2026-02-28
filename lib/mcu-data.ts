export interface MCUCharacter {
  id: string
  name: string
  alias: string
  image: string
  themeColor: string
  accentColor: string
  bio: string
  films: string[]
  abilities: string[]
  phase: number
}

export interface MCUEvent {
  id: string
  title: string
  year: number
  phase: number
  description: string
  characters: string[]
  type: 'film' | 'event' | 'series'
  loreNote?: string
}

export interface MultiverseTimeline {
  id: string
  name: string
  description: string
  color: string
  events: MCUEvent[]
}

export const characters: MCUCharacter[] = [
  {
    id: 'iron-man',
    name: 'Tony Stark',
    alias: 'Iron Man',
    image: '/images/iron-man.jpg',
    themeColor: 'oklch(0.6 0.22 25)',
    accentColor: 'oklch(0.75 0.15 80)',
    bio: 'Genius billionaire playboy philanthropist. The architect of the Avengers and the heart of the MCU. His sacrifice in Endgame defined a generation.',
    films: ['Iron Man', 'The Avengers', 'Age of Ultron', 'Civil War', 'Infinity War', 'Endgame'],
    abilities: ['Genius-Level Intellect', 'Powered Armor Suit', 'Arc Reactor Tech', 'Nano-Technology'],
    phase: 1,
  },
  {
    id: 'thor',
    name: 'Thor Odinson',
    alias: 'Thor',
    image: '/images/thor.jpg',
    themeColor: 'oklch(0.55 0.18 250)',
    accentColor: 'oklch(0.7 0.12 220)',
    bio: 'God of Thunder. Crown prince of Asgard. Wielder of Mjolnir and Stormbreaker. His journey from arrogant prince to worthy king spans the cosmos.',
    films: ['Thor', 'The Avengers', 'The Dark World', 'Ragnarok', 'Infinity War', 'Endgame', 'Love and Thunder'],
    abilities: ['Superhuman Strength', 'Lightning Control', 'Mjolnir/Stormbreaker', 'Asgardian Physiology'],
    phase: 1,
  },
  {
    id: 'captain-america',
    name: 'Steve Rogers',
    alias: 'Captain America',
    image: '/images/captain-america.jpg',
    themeColor: 'oklch(0.5 0.15 250)',
    accentColor: 'oklch(0.6 0.22 25)',
    bio: 'The First Avenger. A super-soldier from World War II who embodies honor, courage, and sacrifice. The moral compass of the Avengers.',
    films: ['The First Avenger', 'The Avengers', 'Winter Soldier', 'Civil War', 'Infinity War', 'Endgame'],
    abilities: ['Super Soldier Serum', 'Vibranium Shield', 'Master Tactician', 'Enhanced Physiology'],
    phase: 1,
  },
  {
    id: 'spider-man',
    name: 'Peter Parker',
    alias: 'Spider-Man',
    image: '/images/spider-man.jpg',
    themeColor: 'oklch(0.55 0.22 25)',
    accentColor: 'oklch(0.5 0.15 250)',
    bio: 'Friendly neighborhood Spider-Man. A teenager who gained extraordinary powers and learned that with great power comes great responsibility.',
    films: ['Civil War', 'Homecoming', 'Infinity War', 'Endgame', 'Far From Home', 'No Way Home'],
    abilities: ['Wall-Crawling', 'Spider-Sense', 'Web-Slinging', 'Superhuman Agility'],
    phase: 3,
  },
  {
    id: 'doctor-strange',
    name: 'Stephen Strange',
    alias: 'Doctor Strange',
    image: '/images/doctor-strange.jpg',
    themeColor: 'oklch(0.55 0.2 300)',
    accentColor: 'oklch(0.65 0.18 80)',
    bio: 'Sorcerer Supreme. A brilliant surgeon turned master of the mystic arts. Guardian of the Time Stone and protector of reality itself.',
    films: ['Doctor Strange', 'Thor: Ragnarok', 'Infinity War', 'Endgame', 'Multiverse of Madness'],
    abilities: ['Mystic Arts', 'Time Manipulation', 'Dimensional Travel', 'Astral Projection'],
    phase: 3,
  },
  {
    id: 'black-panther',
    name: "T'Challa",
    alias: 'Black Panther',
    image: '/images/black-panther.jpg',
    themeColor: 'oklch(0.45 0.15 300)',
    accentColor: 'oklch(0.6 0.12 300)',
    bio: 'King of Wakanda. Protector of the most technologically advanced nation on Earth. The Black Panther carries the weight of legacy and innovation.',
    films: ['Civil War', 'Black Panther', 'Infinity War', 'Endgame', 'Wakanda Forever'],
    abilities: ['Vibranium Suit', 'Heart-Shaped Herb', 'Genius Intellect', 'Master Combatant'],
    phase: 3,
  },
  {
    id: 'scarlet-witch',
    name: 'Wanda Maximoff',
    alias: 'Scarlet Witch',
    image: '/images/scarlet-witch.jpg',
    themeColor: 'oklch(0.5 0.25 15)',
    accentColor: 'oklch(0.6 0.22 25)',
    bio: 'The Scarlet Witch. Born with chaos magic, her reality-warping abilities make her arguably the most powerful being in the multiverse.',
    films: ['Age of Ultron', 'Civil War', 'Infinity War', 'Endgame', 'WandaVision', 'Multiverse of Madness'],
    abilities: ['Chaos Magic', 'Reality Warping', 'Telekinesis', 'Telepathy'],
    phase: 2,
  },
]

export const timelineEvents: MCUEvent[] = [
  // Phase 1
  { id: 'im1', title: 'Iron Man', year: 2008, phase: 1, description: 'Tony Stark builds the first Iron Man suit and announces himself to the world.', characters: ['iron-man'], type: 'film' },
  { id: 'ih', title: 'The Incredible Hulk', year: 2008, phase: 1, description: 'Bruce Banner struggles to control the Hulk while being hunted by the military.', characters: [], type: 'film' },
  { id: 'im2', title: 'Iron Man 2', year: 2010, phase: 1, description: 'Tony faces new threats while dealing with the legacy of his father.', characters: ['iron-man'], type: 'film' },
  { id: 'thor1', title: 'Thor', year: 2011, phase: 1, description: 'The God of Thunder is banished to Earth and must prove himself worthy.', characters: ['thor'], type: 'film' },
  { id: 'cap1', title: 'The First Avenger', year: 2011, phase: 1, description: 'Steve Rogers transforms from a frail young man into Captain America during WWII.', characters: ['captain-america'], type: 'film' },
  { id: 'avengers1', title: 'The Avengers', year: 2012, phase: 1, description: 'Earth\'s Mightiest Heroes assemble for the first time to face Loki and the Chitauri invasion.', characters: ['iron-man', 'thor', 'captain-america'], type: 'film', loreNote: 'The Battle of New York was a nexus event that created multiple branching timelines according to the TVA.' },

  // Phase 2
  { id: 'im3', title: 'Iron Man 3', year: 2013, phase: 2, description: 'Tony Stark faces the Mandarin and confronts his PTSD from the Battle of New York.', characters: ['iron-man'], type: 'film' },
  { id: 'thor2', title: 'The Dark World', year: 2013, phase: 2, description: 'Thor must save the Nine Realms from the Dark Elves and the power of the Aether.', characters: ['thor'], type: 'film' },
  { id: 'cap2', title: 'The Winter Soldier', year: 2014, phase: 2, description: 'Captain America uncovers a conspiracy within S.H.I.E.L.D. and faces a ghost from his past.', characters: ['captain-america'], type: 'film', loreNote: 'Project Insight was Hydra\'s attempt to use Zola\'s algorithm to preemptively eliminate threats.' },
  { id: 'gotg1', title: 'Guardians of the Galaxy', year: 2014, phase: 2, description: 'A group of cosmic misfits must band together to stop a powerful villain from destroying the galaxy.', characters: [], type: 'film' },
  { id: 'aou', title: 'Age of Ultron', year: 2015, phase: 2, description: 'The Avengers face Ultron, an AI created by Tony Stark that seeks to eradicate humanity.', characters: ['iron-man', 'thor', 'captain-america', 'scarlet-witch'], type: 'film', loreNote: 'Wanda Maximoff\'s powers were unlocked by the Mind Stone, making her a nexus being across all realities.' },
  { id: 'antman1', title: 'Ant-Man', year: 2015, phase: 2, description: 'Scott Lang dons the Ant-Man suit and must pull off a heist to save the world.', characters: [], type: 'film' },

  // Phase 3
  { id: 'cw', title: 'Civil War', year: 2016, phase: 3, description: 'The Avengers are torn apart as Captain America and Iron Man clash over the Sokovia Accords.', characters: ['iron-man', 'captain-america', 'spider-man', 'black-panther', 'scarlet-witch'], type: 'film' },
  { id: 'ds1', title: 'Doctor Strange', year: 2016, phase: 3, description: 'Stephen Strange discovers the mystic arts and becomes the Sorcerer Supreme.', characters: ['doctor-strange'], type: 'film', loreNote: 'The Eye of Agamotto contains the Time Stone, one of the six Infinity Stones.' },
  { id: 'gotg2', title: 'Guardians Vol. 2', year: 2017, phase: 3, description: 'The Guardians uncover the mystery of Peter Quill\'s parentage.', characters: [], type: 'film' },
  { id: 'sm1', title: 'Spider-Man: Homecoming', year: 2017, phase: 3, description: 'Peter Parker balances high school life with being a superhero under Tony Stark\'s mentorship.', characters: ['spider-man', 'iron-man'], type: 'film' },
  { id: 'thor3', title: 'Thor: Ragnarok', year: 2017, phase: 3, description: 'Thor must escape Sakaar and stop Hela from destroying Asgard in the prophesied Ragnarok.', characters: ['thor', 'doctor-strange'], type: 'film' },
  { id: 'bp1', title: 'Black Panther', year: 2018, phase: 3, description: 'T\'Challa returns to Wakanda to claim the throne and faces a challenger with a dangerous agenda.', characters: ['black-panther'], type: 'film', loreNote: 'Vibranium was brought to Earth by a meteorite millions of years ago, fundamentally altering Wakandan evolution.' },
  { id: 'iw', title: 'Infinity War', year: 2018, phase: 3, description: 'Thanos begins his quest to collect all six Infinity Stones, threatening half of all life in the universe.', characters: ['iron-man', 'thor', 'captain-america', 'spider-man', 'doctor-strange', 'black-panther', 'scarlet-witch'], type: 'film', loreNote: 'Doctor Strange viewed 14,000,605 possible futures and found only one where the Avengers won.' },
  { id: 'antman2', title: 'Ant-Man and the Wasp', year: 2018, phase: 3, description: 'Scott Lang teams up with Hope van Dyne to rescue Janet van Dyne from the Quantum Realm.', characters: [], type: 'film' },
  { id: 'cm1', title: 'Captain Marvel', year: 2019, phase: 3, description: 'Carol Danvers becomes one of the universe\'s most powerful heroes in the 1990s.', characters: [], type: 'film' },
  { id: 'endgame', title: 'Avengers: Endgame', year: 2019, phase: 3, description: 'The surviving Avengers travel through time to undo Thanos\'s snap and restore the universe.', characters: ['iron-man', 'thor', 'captain-america', 'spider-man', 'doctor-strange', 'black-panther', 'scarlet-witch'], type: 'film', loreNote: 'Tony Stark\'s use of the Infinity Stones created a gamma radiation burst detectable across the universe.' },
  { id: 'sm2', title: 'Far From Home', year: 2019, phase: 3, description: 'Peter Parker takes on the mantle after Tony Stark\'s sacrifice and faces Mysterio\'s illusions.', characters: ['spider-man'], type: 'film' },

  // Phase 4
  { id: 'wv', title: 'WandaVision', year: 2021, phase: 4, description: 'Wanda creates an alternate reality in Westview, confronting her grief and unlocking her true power.', characters: ['scarlet-witch'], type: 'series', loreNote: 'The Hex created by Wanda was a chaos magic construct that rewrote reality at a molecular level.' },
  { id: 'sm3', title: 'No Way Home', year: 2021, phase: 4, description: 'The multiverse cracks open as villains from other realities invade Peter Parker\'s world.', characters: ['spider-man', 'doctor-strange'], type: 'film', loreNote: 'Doctor Strange\'s botched spell was the first major multiverse incursion in the Sacred Timeline.' },
  { id: 'mom', title: 'Multiverse of Madness', year: 2022, phase: 4, description: 'Doctor Strange navigates the multiverse to protect America Chavez from the Scarlet Witch.', characters: ['doctor-strange', 'scarlet-witch'], type: 'film', loreNote: 'The Darkhold corrupts anyone who reads it, connecting them to Chthon\'s dimension.' },

  // Phase 5
  { id: 'gotg3', title: 'Guardians Vol. 3', year: 2023, phase: 5, description: 'The Guardians embark on their final mission to save Rocket and confront the High Evolutionary.', characters: [], type: 'film' },
]

export const multiverseTimelines: MultiverseTimeline[] = [
  {
    id: 'sacred',
    name: 'Sacred Timeline',
    description: 'The primary MCU timeline, maintained by the TVA until the death of He Who Remains.',
    color: 'oklch(0.55 0.18 250)',
    events: timelineEvents,
  },
  {
    id: 'what-if',
    name: 'What If...? Timeline',
    description: 'Alternate realities observed by The Watcher where pivotal moments diverged from the Sacred Timeline.',
    color: 'oklch(0.65 0.18 80)',
    events: [
      { id: 'wi-1', title: 'What If... Captain Carter?', year: 2011, phase: 1, description: 'Peggy Carter takes the super soldier serum instead of Steve Rogers.', characters: ['captain-america'], type: 'event' },
      { id: 'wi-2', title: 'What If... T\'Challa Star-Lord?', year: 2014, phase: 2, description: 'T\'Challa is abducted by Ravagers and becomes Star-Lord instead of Peter Quill.', characters: ['black-panther'], type: 'event' },
      { id: 'wi-3', title: 'What If... Ultron Won?', year: 2015, phase: 2, description: 'Ultron obtains the Infinity Stones and becomes an omniversal threat.', characters: ['iron-man'], type: 'event' },
      { id: 'wi-4', title: 'What If... Strange Supreme?', year: 2016, phase: 3, description: 'Doctor Strange absorbs dark beings to gain enough power to reverse an absolute point in time.', characters: ['doctor-strange'], type: 'event', loreNote: 'An Absolute Point in time is a moment so integral to the timeline that altering it collapses the entire universe.' },
      { id: 'wi-5', title: 'What If... Zombie Avengers?', year: 2018, phase: 3, description: 'A quantum virus turns the Avengers into zombies during the events of Infinity War.', characters: ['spider-man', 'scarlet-witch'], type: 'event' },
    ],
  },
  {
    id: 'villain',
    name: 'Villain Ascendant',
    description: 'A timeline viewed from the perspective of the MCU\'s greatest antagonists.',
    color: 'oklch(0.5 0.25 15)',
    events: [
      { id: 'v-1', title: 'Loki\'s Conquest', year: 2012, phase: 1, description: 'Loki leads the Chitauri invasion of New York, striking the first blow against Earth\'s heroes.', characters: ['thor'], type: 'event' },
      { id: 'v-2', title: 'Hydra Revealed', year: 2014, phase: 2, description: 'Hydra\'s decades-long infiltration of S.H.I.E.L.D. is finally exposed.', characters: ['captain-america'], type: 'event' },
      { id: 'v-3', title: 'Killmonger\'s Revolution', year: 2018, phase: 3, description: 'Erik Killmonger challenges T\'Challa for the throne, seeking to arm oppressed people worldwide.', characters: ['black-panther'], type: 'event' },
      { id: 'v-4', title: 'The Snap', year: 2018, phase: 3, description: 'Thanos achieves his lifelong goal, collecting all Infinity Stones and eliminating half of all life.', characters: ['iron-man', 'thor', 'captain-america'], type: 'event', loreNote: 'The snap was felt across every reality in the multiverse simultaneously.' },
      { id: 'v-5', title: 'Wanda\'s Reckoning', year: 2022, phase: 4, description: 'Corrupted by the Darkhold, the Scarlet Witch hunts America Chavez across the multiverse.', characters: ['scarlet-witch', 'doctor-strange'], type: 'event' },
    ],
  },
]

export const phases = [
  { number: 1, name: 'Phase One', subtitle: 'The Beginning', years: '2008-2012', stone: 'Space Stone', stoneColor: 'oklch(0.55 0.18 250)' },
  { number: 2, name: 'Phase Two', subtitle: 'The Expansion', years: '2013-2015', stone: 'Mind Stone', stoneColor: 'oklch(0.75 0.15 80)' },
  { number: 3, name: 'Phase Three', subtitle: 'The Infinity Saga', years: '2016-2019', stone: 'Reality Stone', stoneColor: 'oklch(0.6 0.22 25)' },
  { number: 4, name: 'Phase Four', subtitle: 'The Multiverse Saga', years: '2021-2022', stone: 'Time Stone', stoneColor: 'oklch(0.6 0.2 160)' },
  { number: 5, name: 'Phase Five', subtitle: 'The New Era', years: '2023-Present', stone: 'Power Stone', stoneColor: 'oklch(0.5 0.2 300)' },
]
