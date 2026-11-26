import type { Prompt } from './types'

/** Part 2 of the prompt bank. Aliases are separated by "|". */
export const PROMPTS_2: Prompt[] = [
  {
    id: 'instrument',
    text: 'Name a musical instrument',
    answers: {
      plankton: ['guitar', 'piano', 'drums', 'violin', 'flute'],
      tooclever: ['ukulele'],
      schooler: ['bass', 'cello', 'saxophone', 'trumpet', 'clarinet', 'trombone', 'keyboard', 'banjo', 'harp', 'harmonica', 'oboe', 'tuba'],
      rare: ['bassoon', 'viola', 'french horn', 'mandolin', 'sitar', 'accordion', 'xylophone', 'marimba', 'harpsichord', 'lute', 'kazoo', 'bongo'],
      deepcut: ['theremin', 'hurdy-gurdy', 'contrabassoon', 'glass harmonica', 'crumhorn', 'shakuhachi', 'kalimba', 'mbira', 'didgeridoo'],
      pearl: ['ondes martenot'],
    },
  },
  {
    id: 'city-city',
    text: 'Name a city with the word “City” in its name',
    answers: {
      plankton: ['new york city', 'mexico city', 'kansas city', 'salt lake city', 'atlantic city'],
      tooclever: ['vatican city'],
      schooler: ['oklahoma city', 'quebec city', 'panama city', 'ho chi minh city', 'guatemala city', 'jersey city', 'dodge city', 'kuwait city'],
      rare: ['carson city', 'jefferson city', 'sioux city', 'traverse city', 'rapid city', 'elizabeth city', 'park city', 'union city', 'bossier city', 'culver city'],
      deepcut: ['cedar city', 'michigan city', 'rainbow city', 'crescent city', 'lake city'],
      pearl: ['yuba city'],
    },
  },
  {
    id: 'ends-in-y',
    text: 'Name an animal whose name ends in Y',
    answers: {
      plankton: ['monkey', 'donkey', 'butterfly', 'puppy', 'bunny'],
      tooclever: ['wallaby'],
      schooler: ['pony', 'kitty', 'canary', 'firefly', 'dragonfly', 'turkey', 'guppy', 'molly'],
      rare: ['manta ray', 'stingray', 'billy', 'joey', 'hobby', 'mayfly'],
      deepcut: ['goby', 'blenny', 'margay', 'caddisfly', 'stonefly', 'hoverfly', 'sawfly'],
      pearl: ['bilby'],
    },
  },
  {
    id: 'winter-clothing',
    text: 'Name an item of winter clothing',
    answers: {
      plankton: ['coat', 'scarf', 'gloves', 'hat', 'boots'],
      tooclever: ['balaclava'],
      schooler: ['sweater', 'mittens', 'beanie', 'jacket', 'earmuffs', 'long johns|thermal underwear', 'snow pants', 'fleece', 'peacoat', 'cardigan', 'wool socks|socks', 'puffer jacket', 'parka'],
      rare: ['gaiter|neck gaiter', 'union suit', 'anorak', 'duffle coat', 'mukluks', 'ushanka', 'trapper hat', 'cagoule', 'down vest'],
      deepcut: ['chullo', 'hanten', 'wool breeches', 'overmitt', 'reefer coat', 'inverness cape', 'mackinaw'],
      pearl: ['valenki'],
    },
  },
  {
    id: 'hotel-brand',
    text: 'Name a hotel brand',
    answers: {
      plankton: ['marriott', 'hilton', 'holiday inn', 'hyatt', 'sheraton'],
      tooclever: ['ace hotel'],
      schooler: ['radisson', 'ibis', 'best western', 'novotel', 'ramada', 'hampton inn', 'doubletree', 'crowne plaza', 'intercontinental', 'westin', 'wyndham', 'days inn', 'comfort inn', 'la quinta', 'motel 6', 'premier inn'],
      rare: ['mandarin oriental', 'ritz-carlton', 'st. regis|st regis', 'w hotels', 'andaz', 'sofitel', 'pullman', 'movenpick|mövenpick', 'banyan tree', 'aman', 'six senses', 'rosewood', 'fairmont'],
      deepcut: ['belmond', 'oetker collection', 'cheval blanc', 'the peninsula', 'raffles', 'claridge\'s', 'the savoy', 'fogo island inn', 'le sirenuse'],
      pearl: ['hoshinoya'],
    },
  },
  {
    id: 'board-game',
    text: 'Name a board game',
    answers: {
      plankton: ['monopoly', 'chess', 'scrabble', 'clue|cluedo', 'risk'],
      tooclever: ['catan|settlers of catan'],
      schooler: ['sorry', 'trouble', 'connect four', 'checkers', 'ticket to ride', 'pandemic', 'carcassonne', 'game of life|life', 'yahtzee', 'battleship', 'operation', 'twister', 'pictionary', 'taboo', 'go'],
      rare: ['agricola', 'puerto rico', 'power grid', 'dominion', 'seven wonders', 'scythe', 'gloomhaven', 'wingspan', 'azul', 'splendor', 'root', 'terraforming mars', 'brass birmingham', 'spirit island'],
      deepcut: ['twilight struggle', 'through the ages', '18xx', 'advanced squad leader', 'diplomacy', 'junta', 'kremlin', 'cosmic encounter'],
      pearl: ['food chain magnate'],
    },
  },
  {
    id: 'long-film',
    text: 'Name a movie that is at least two and a half hours long',
    answers: {
      plankton: ['titanic', 'avatar', 'the godfather', 'interstellar', 'oppenheimer'],
      tooclever: ['the irishman'],
      schooler: ['django unchained', 'the wolf of wall street', 'the return of the king', 'gladiator', 'braveheart', "schindler's list", 'gone with the wind', 'lawrence of arabia', 'ben-hur', 'avengers endgame', 'the batman', 'dune part two'],
      rare: ['seven samurai', 'once upon a time in america', 'magnolia', 'jfk', 'casino', 'heat', 'the deer hunter', 'barry lyndon', 'there will be blood', 'the godfather part ii'],
      deepcut: ['shoah', 'happy hour', 'a brighter summer day', 'la belle noiseuse', 'out 1', 'the human condition', 'napoleon 1927'],
      pearl: ['sátántangó|satantango'],
    },
  },
  {
    id: 'lens-thing',
    text: 'Name an object that has a lens',
    answers: {
      plankton: ['camera', 'glasses', 'telescope', 'microscope', 'phone', 'eye'],
      tooclever: ['magnifying glass'],
      schooler: ['binoculars', 'contact lens', 'projector', 'sunglasses', 'lighthouse', 'webcam', 'periscope', 'kaleidoscope', 'flashlight'],
      rare: ['endoscope', 'loupe', 'monocle', 'vr headset', 'doorbell camera', 'traffic camera', 'camcorder', 'rangefinder'],
      deepcut: ['fresnel lens', 'electron lens', 'lens array', 'condenser lens', 'aspheric lens', 'camera obscura'],
      pearl: ['gravitational lens'],
    },
  },
  {
    id: 'cheese',
    text: 'Name a type of cheese',
    answers: {
      plankton: ['cheddar', 'mozzarella', 'swiss', 'parmesan', 'brie'],
      tooclever: ['gouda'],
      schooler: ['feta', 'blue cheese', 'goat cheese', 'provolone', 'camembert', 'pepper jack', 'monterey jack', 'manchego', 'gruyere|gruyère', 'gorgonzola'],
      rare: ['comté|comte', 'roquefort', 'stilton', 'taleggio', 'halloumi', 'paneer', 'ricotta', 'burrata', 'pecorino', 'emmental'],
      deepcut: ['époisses|epoisses', 'munster', 'reblochon', 'vacherin', 'ossau-iraty', 'cabrales', 'tilsit'],
      pearl: ['mimolette'],
    },
  },
  {
    id: 'kitchen-drawer',
    text: 'Name something you would find in a kitchen drawer',
    answers: {
      plankton: ['spoons', 'forks', 'knives', 'scissors', 'bottle opener'],
      tooclever: ['garlic press'],
      schooler: ['corkscrew', 'can opener', 'peeler', 'spatula', 'whisk', 'measuring spoons', 'chopsticks', 'straws', 'matches', 'tape', 'cheese grater'],
      rare: ['thermometer', 'melon baller', 'zester', 'fish slice', 'pastry brush', 'kitchen twine', 'mandoline', 'garlic crusher'],
      deepcut: ['olive stoner', 'trussing needle', 'bench scraper', 'spider skimmer', 'chinois', 'mezzaluna'],
      pearl: ['cherry pitter'],
    },
  },
]
