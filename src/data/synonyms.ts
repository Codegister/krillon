/**
 * Meaning groups for the autocorrect layer.
 *
 * The original checks spelling on its server, so its matcher cannot be read
 * from the client. FATHOM keeps that spelling pass and adds this offline
 * thesaurus: a guess that is exactly one of these terms can stand in for
 * another term in the same group. Groups are only ever applied inside a
 * prompt, and only to answers that prompt already accepts, so "java" can mean
 * coffee in a hot-drink round without leaking into unrelated questions.
 *
 * Rules:
 *  - terms are normalised when the index is built (case, accents, articles);
 *  - a real answer or alias always wins over a synonym, keeping its own tier;
 *  - if two answers match the same synonym, the first (lowest) tier wins;
 *  - a synonym is still corrected for a typo, e.g. "flim" -> movie.
 *
 * This is a curated lexicon, not a network call: the game stays offline and
 * deterministic.
 */
export const SYNONYM_GROUPS: string[][] = [
  // drinks
  ['coffee', 'joe', 'brew', 'caffeine', 'cup of coffee', 'americano', 'flat white', 'mocha'],
  ['tea', 'chai', 'green tea', 'black tea', 'herbal tea', 'tisane'],
  ['soda', 'pop', 'soft drink', 'fizzy drink', 'cola', 'coke'],
  ['beer', 'ale', 'lager', 'brewski'],
  ['wine', 'vino', 'plonk'],

  // food
  ['cookie', 'biscuit'],
  ['french fries', 'fries'],
  ['candy', 'sweets', 'confectionery', 'lollies'],
  ['eggplant', 'aubergine'],
  ['zucchini', 'courgette'],
  ['cilantro', 'coriander'],
  ['shrimp', 'prawn'],
  ['bell pepper', 'capsicum', 'sweet pepper'],
  ['arugula', 'rocket'],
  ['scallion', 'spring onion', 'green onion'],
  ['chickpea', 'garbanzo bean'],
  ['corn', 'maize'],
  ['parmesan', 'parmigiano', 'parmigiano reggiano'],
  ['blue cheese', 'bleu cheese'],
  ['swiss cheese', 'emmental', 'emmentaler'],
  ['peanut butter and jelly', 'peanut butter and jam', 'pb and j', 'pbj'],
  ['submarine sandwich', 'sub', 'hoagie', 'hero', 'grinder'],
  ['blt', 'bacon lettuce and tomato'],
  ['grilled cheese', 'cheese toastie', 'toasted cheese sandwich'],
  ['banh mi', 'bánh mì'],
  ['hamburger', 'burger'],
  ['hot dog', 'frankfurter', 'wiener'],

  // household and everyday objects
  ['couch', 'sofa', 'settee', 'loveseat', 'chesterfield'],
  ['fridge', 'refrigerator', 'icebox'],
  ['tv', 'television', 'telly', 'television set'],
  ['phone', 'mobile', 'cellphone', 'cell phone', 'cell', 'smartphone', 'telephone', 'mobile phone'],
  ['computer', 'pc'],
  ['laptop', 'notebook computer'],
  ['microphone', 'mic'],
  ['camera', 'camcorder'],
  ['glasses', 'spectacles', 'eyeglasses'],
  ['binoculars', 'field glasses'],
  ['telescope', 'spyglass'],
  ['magnifying glass', 'loupe'],
  ['elevator', 'lift'],
  ['apartment', 'flat', 'condo', 'condominium'],
  ['sidewalk', 'pavement', 'footpath'],
  ['garbage', 'trash', 'rubbish', 'refuse'],
  ['cutlery', 'silverware', 'flatware', 'utensils'],
  ['can opener', 'tin opener'],
  ['olive stoner', 'olive pitter'],
  ['cherry pitter', 'cherry stoner'],
  ['peeler', 'vegetable peeler'],
  ['spatula', 'turner'],
  ['coat', 'jacket', 'parka', 'overcoat'],
  ['sweater', 'jumper', 'pullover'],
  ['hat', 'beanie', 'toque'],
  ['gloves', 'mittens', 'mitten'],
  ['scarf', 'muffler'],
  ['boots', 'boot', 'snow boots'],
  ['trousers', 'pants'],
  ['long johns', 'thermal underwear'],

  // music
  ['saxophone', 'sax'],
  ['piano', 'pianoforte'],
  ['drums', 'drum kit', 'drum set'],
  ['violin', 'fiddle'],
  ['cello', 'violoncello'],
  ['accordion', 'squeezebox'],
  ['double bass', 'contrabass', 'upright bass'],
  ['electric guitar', 'guitar'],

  // nature and animals
  ['eucalyptus', 'gum tree'],
  ['cherry blossom', 'sakura'],
  ['redwood', 'sequoia'],
  ['killer whale', 'orca'],
  ['alligator', 'gator'],
  ['crocodile', 'croc'],
  ['cod', 'codfish'],
  ['pike', 'northern pike'],
  ['tuna', 'tuna fish'],
  ['salmon', 'atlantic salmon'],
  ['rabbit', 'bunny'],
  ['cat', 'kitty', 'kitten'],
  ['dog', 'puppy'],
  ['horse', 'pony'],
  ['pig', 'hog', 'swine'],

  // places and travel
  ['new york city', 'nyc', 'new york'],
  ['oklahoma city', 'okc'],
  ['vatican city', 'vatican'],
  ['ho chi minh city', 'saigon'],
  ['beijing', 'peking'],
  ['bern', 'berne'],
  ['brussels', 'bruxelles'],
  ['bucharest', 'bucuresti'],
  ['ivory coast', "cote d'ivoire", "côte d'ivoire"],
  ['myanmar', 'burma'],
  ['sri lanka', 'ceylon'],
  ['netherlands', 'holland'],
  ['eswatini', 'swaziland'],
  ['democratic republic of the congo', 'dr congo', 'zaire'],
  ['subway', 'metro', 'underground', 'tube'],
  ['vacation', 'holiday', 'getaway'],
  ['autumn', 'fall'],
  ['gasoline', 'petrol', 'fuel'],
  ['truck', 'lorry'],
  ['airplane', 'plane', 'aircraft', 'jet', 'aeroplane'],
  ['bicycle', 'bike', 'cycle', 'pushbike'],
  ['boat', 'ship', 'vessel', 'craft'],

  // sport
  ['soccer', 'football', 'association football'],
  ['table tennis', 'ping pong'],
  ['athletics', 'track and field'],
  ['equestrian', 'horse riding'],
  ['breaking', 'breakdancing'],
  ['artistic swimming', 'synchronized swimming', 'synchro'],
  ['field hockey', 'hockey'],

  // games
  ['checkers', 'draughts'],
  ['clue', 'cluedo'],
  ['settlers of catan', 'catan'],
  ['snakes and ladders', 'chutes and ladders'],
  ['blackjack', '21', 'twenty one'],
  ['solitaire', 'patience'],

  // screen
  ['movie', 'film', 'picture', 'flick', 'motion picture'],
  ['cinema', 'movie theater', 'movie theatre', 'pictures'],
  ['seven samurai', 'shichinin no samurai'],
  ['the godfather part ii', 'godfather part ii', 'godfather 2'],

  // dinosaurs
  ['t-rex', 'tyrannosaurus rex', 'tyrannosaurus'],
  ['velociraptor', 'raptor'],
  ['apatosaurus', 'brontosaurus'],
  ['pterodactyl', 'pterosaur'],

  // programming
  ['javascript', 'js'],
  ['typescript', 'ts'],
  ['go', 'golang'],
  ['c#', 'c sharp', 'csharp'],
  ['f#', 'f sharp', 'fsharp'],
  ['objective-c', 'objective c', 'objc'],
  ['visual basic', 'vb', 'vba'],
  ['assembly', 'asm', 'assembler'],
  ['sql', 'structured query language'],
  ['lisp', 'common lisp'],

  // brands, comics, cocktails
  ['chevrolet', 'chevy'],
  ['volkswagen', 'vw'],
  ['mercedes', 'mercedes benz'],
  ['alfa romeo', 'alfa'],
  ['rolls royce', 'rolls-royce'],
  ['aston martin', 'aston'],
  ['land rover', 'landrover'],
  ['citroen', 'citroën'],
  ['skoda', 'škoda'],
  ['spiderman', 'spider man', 'spider-man'],
  ['iron man', 'ironman'],
  ['incredible hulk', 'hulk'],
  ['pina colada', 'piña colada'],
  ['gin and tonic', 'g and t', 'g&t'],
  ['old fashioned', 'old-fashioned'],
  ['long island iced tea', 'liit'],
  ['cosmopolitan', 'cosmo'],
  ['whiskey sour', 'whisky sour'],
  ['mai tai', 'maitai'],

  // magazines and scoreboards
  ['national geographic', 'nat geo'],
  ['economist', 'the economist'],
  ['new yorker', 'the new yorker'],
  ['gq', "gentlemen's quarterly"],
  ['score', 'points'],
  ['clock', 'game clock'],

  // common adjectives, so the feature generalises to future packs
  ['big', 'large', 'huge', 'enormous', 'giant', 'massive'],
  ['small', 'little', 'tiny', 'mini', 'miniature'],
  ['fast', 'quick', 'rapid', 'speedy', 'swift'],
  ['slow', 'sluggish', 'unhurried', 'leisurely'],
  ['beautiful', 'pretty', 'gorgeous', 'lovely', 'attractive'],
  ['ugly', 'unattractive', 'hideous', 'unsightly'],
  ['hot', 'warm', 'heated', 'boiling'],
  ['cold', 'chilly', 'freezing', 'cool', 'icy'],
  ['delicious', 'tasty', 'yummy', 'scrumptious', 'appetizing'],
  ['hungry', 'starving', 'famished', 'peckish'],
  ['tired', 'exhausted', 'sleepy', 'weary', 'fatigued'],
  ['happy', 'glad', 'joyful', 'cheerful', 'content', 'pleased'],
  ['sad', 'unhappy', 'miserable', 'gloomy', 'sorrowful'],
  ['angry', 'mad', 'furious', 'irate', 'livid'],
  ['scared', 'afraid', 'frightened', 'terrified', 'fearful'],
  ['intelligent', 'smart', 'clever', 'bright', 'brainy'],
  ['funny', 'humorous', 'comical', 'amusing', 'hilarious'],
  ['rich', 'wealthy', 'affluent', 'well off'],
  ['money', 'cash', 'currency', 'dough', 'bucks', 'funds'],
  ['job', 'work', 'occupation', 'profession', 'career', 'employment'],
  ['manager', 'boss', 'supervisor', 'chief'],
  ['doctor', 'physician', 'medic', 'gp', 'general practitioner'],
  ['lawyer', 'attorney', 'solicitor', 'barrister', 'counsel'],
  ['teacher', 'instructor', 'educator', 'tutor', 'schoolteacher'],
  ['student', 'pupil', 'learner', 'schoolchild'],
  ['child', 'kid', 'youngster', 'minor'],
  ['baby', 'infant', 'newborn'],
  ['friend', 'pal', 'buddy', 'mate', 'chum'],
  ['enemy', 'foe', 'adversary', 'opponent'],
  ['house', 'home', 'residence', 'dwelling'],
]
