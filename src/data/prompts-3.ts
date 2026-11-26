import type { Prompt } from './types'

/** Part 3 of the prompt bank. Aliases are separated by "|". */
export const PROMPTS_3: Prompt[] = [
  {
    id: 'tree',
    text: 'Name a type of tree',
    answers: {
      plankton: ['oak', 'pine', 'maple', 'birch', 'willow'],
      tooclever: ['bonsai'],
      schooler: ['cedar', 'spruce', 'fir', 'elm', 'ash', 'beech', 'poplar', 'sycamore', 'redwood', 'sequoia', 'cypress', 'magnolia'],
      rare: ['larch', 'hornbeam', 'alder', 'hawthorn', 'juniper', 'yew', 'rowan', 'aspen', 'baobab', 'banyan', 'acacia', 'eucalyptus'],
      deepcut: ['sassafras', 'osage orange', 'monkey puzzle', 'dragon blood tree', 'joshua tree', 'cork oak', 'black tupelo'],
      pearl: ['wollemi pine'],
    },
  },
  {
    id: 'card-game',
    text: 'Name a card game',
    answers: {
      plankton: ['poker', 'blackjack', 'uno', 'solitaire', 'go fish'],
      tooclever: ['bridge'],
      schooler: ['rummy', 'euchre', 'hearts', 'spades', 'war', 'crazy eights', 'old maid', 'gin rummy', 'canasta', 'cribbage', 'snap', 'baccarat'],
      rare: ['pinochle', 'skat', 'whist', 'belote', 'tarot', 'set', 'sushi go', 'pitch', 'schafkopf'],
      deepcut: ['écarté|ecarte', 'cassino', 'briscola', 'truco', 'mus', 'doppelkopf'],
      pearl: ['bezique'],
    },
  },
  {
    id: 'programming-language',
    text: 'Name a programming language',
    answers: {
      plankton: ['python', 'java', 'javascript', 'c++', 'c'],
      tooclever: ['html'],
      schooler: ['c#', 'typescript', 'ruby', 'php', 'swift', 'go', 'rust', 'kotlin', 'sql', 'r', 'scala', 'perl', 'bash'],
      rare: ['haskell', 'lua', 'elixir', 'erlang', 'clojure', 'f#', 'dart', 'julia', 'cobol', 'fortran', 'lisp', 'scheme', 'prolog', 'zig', 'nim', 'ocaml'],
      deepcut: ['brainfuck', 'intercal', 'apl', 'forth', 'cow', 'whitespace', 'befunge', 'ada', 'modula-2'],
      pearl: ['malbolge'],
    },
  },
  {
    id: 'dinosaur',
    text: 'Name a dinosaur',
    answers: {
      plankton: ['t-rex|tyrannosaurus rex', 'velociraptor', 'triceratops', 'stegosaurus', 'brontosaurus'],
      tooclever: ['pterodactyl'],
      schooler: ['brachiosaurus', 'diplodocus', 'ankylosaurus', 'spinosaurus', 'allosaurus', 'parasaurolophus', 'iguanodon', 'apatosaurus', 'archaeopteryx'],
      rare: ['carnotaurus', 'dilophosaurus', 'gallimimus', 'compsognathus', 'deinonychus', 'giganotosaurus', 'therizinosaurus', 'pachycephalosaurus', 'styracosaurus', 'ceratosaurus'],
      deepcut: ['yutyrannus', 'sinosauropteryx', 'maiasaura', 'mamenchisaurus', 'argentinosaurus', 'sauroposeidon', 'kosmoceratops'],
      pearl: ['epidexipteryx'],
    },
  },
  {
    id: 'sandwich',
    text: 'Name a sandwich',
    answers: {
      plankton: ['peanut butter and jelly|pb&j', 'ham and cheese', 'grilled cheese', 'blt|bacon lettuce and tomato', 'turkey'],
      tooclever: ['club sandwich'],
      schooler: ['tuna', 'chicken', 'egg salad', 'reuben', 'pastrami', 'meatball', 'cheesesteak', 'banh mi', 'monte cristo'],
      rare: ['muffuletta', 'cubano|cuban sandwich', "po' boy|po boy", 'lobster roll', 'croque monsieur', 'torta', 'katsu sando', 'smørrebrød|smorrebrod', 'jambon-beurre'],
      deepcut: ['chivito', 'pepito', 'bocadillo', 'zapiekanka', 'strammer max'],
      pearl: ['mitraillette'],
    },
  },
  {
    id: 'capital-b',
    text: 'Name a capital city beginning with B',
    answers: {
      plankton: ['berlin', 'beijing', 'bangkok', 'brussels', 'buenos aires'],
      tooclever: ['brasília|brasilia'],
      schooler: ['bogota|bogotá', 'budapest', 'bucharest', 'baghdad', 'baku', 'bern', 'bratislava'],
      rare: ['belgrade', 'beirut', 'bishkek', 'bamako', 'bangui', 'banjul', 'bissau', 'brazzaville'],
      deepcut: ['bridgetown', 'bandar seri begawan', 'bujumbura', 'belmopan', 'basseterre'],
      pearl: ['basse-terre'],
    },
  },
  {
    id: 'olympic-sport',
    text: 'Name an Olympic sport',
    answers: {
      plankton: ['swimming', 'basketball', 'soccer|football', 'gymnastics', 'athletics|track and field'],
      tooclever: ['breakdancing|breaking'],
      schooler: ['tennis', 'volleyball', 'boxing', 'wrestling', 'cycling', 'rowing', 'judo', 'fencing', 'archery', 'shooting', 'weightlifting', 'hockey', 'handball', 'table tennis', 'badminton', 'sailing', 'canoeing', 'equestrian', 'golf', 'rugby', 'skateboarding', 'surfing', 'climbing'],
      rare: ['trampoline', 'rhythmic gymnastics', 'artistic swimming|synchronized swimming', 'water polo', 'modern pentathlon', 'triathlon', 'taekwondo', 'karate', 'steeplechase', 'race walking', 'bmx', 'mountain biking', 'beach volleyball'],
      deepcut: ['basque pelota', 'polo', 'tug of war', 'croquet', 'roque', 'plunge for distance', 'lacrosse', 'flag football', 'squash', 'cricket'],
      pearl: ['jeu de paume'],
    },
  },
  {
    id: 'car-brand',
    text: 'Name a car brand',
    answers: {
      plankton: ['toyota', 'ford', 'honda', 'tesla', 'bmw'],
      tooclever: ['bugatti'],
      schooler: ['mercedes|mercedes-benz', 'audi', 'chevrolet', 'nissan', 'hyundai', 'kia', 'volkswagen', 'porsche', 'subaru', 'mazda', 'volvo', 'jeep', 'dodge', 'lexus', 'fiat', 'peugeot', 'renault', 'mitsubishi'],
      rare: ['alfa romeo', 'jaguar', 'maserati', 'bentley', 'rolls-royce', 'aston martin', 'lotus', 'saab', 'skoda', 'seat', 'opel', 'citroen', 'suzuki', 'isuzu', 'genesis', 'rivian', 'lucid'],
      deepcut: ['koenigsegg', 'pagani', 'spyker', 'venturi', 'bristol', 'morgan', 'caterham', 'wiesmann', 'gumpert', 'zenvo', 'trabant'],
      pearl: ['tatra'],
    },
  },
  {
    id: 'superhero',
    text: 'Name a superhero',
    answers: {
      plankton: ['superman', 'batman', 'spider-man|spiderman', 'iron man', 'wonder woman'],
      tooclever: ['squirrel girl'],
      schooler: ['captain america', 'hulk', 'thor', 'flash', 'aquaman', 'wolverine', 'green lantern', 'black widow', 'hawkeye', 'captain marvel', 'doctor strange', 'black panther', 'robin', 'supergirl', 'batgirl', 'daredevil', 'punisher'],
      rare: ['martian manhunter', 'booster gold', 'animal man', 'swamp thing', 'hellboy', 'spawn', 'invincible', 'static shock', 'blue beetle', 'green arrow', 'hawkman', 'zatanna', 'raven', 'starfire'],
      deepcut: ['matter-eater lad', 'stone boy', 'color kid', 'porcupine pete', 'the walrus', 'kite man', 'condiment king'],
      pearl: ['arm-fall-off boy'],
    },
  },
  {
    id: 'cocktail',
    text: 'Name a cocktail',
    answers: {
      plankton: ['margarita', 'martini', 'mojito', 'piña colada|pina colada', 'whiskey sour'],
      tooclever: ['negroni'],
      schooler: ['cosmopolitan', 'daiquiri', 'manhattan', 'old fashioned', 'mai tai', 'gin and tonic|gin & tonic', 'bloody mary', 'moscow mule', 'long island iced tea', 'tequila sunrise', 'paloma', 'sidecar', 'gimlet', 'dark and stormy', 'espresso martini'],
      rare: ['aviation', 'last word', 'corpse reviver', 'sazerac', 'vieux carré|vieux carre', 'paper plane', 'jungle bird', 'penicillin', "bee's knees|bees knees", 'clover club', 'boulevardier', 'french 75', 'ramos gin fizz', 'hurricane', 'zombie'],
      deepcut: ['suffering bastard', 'improved whiskey cocktail', 'widow\'s kiss', 'death in the afternoon', 'the automobile', 'millionaire', 'twelve mile limit'],
      pearl: ['remember the maine'],
    },
  },
]
