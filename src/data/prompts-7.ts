import type { Prompt } from './types'
import { makePrompt } from './compact'

/** Everyday categories with long, satisfying answer lists. */
export const PROMPTS_7: Prompt[] = [
  makePrompt('job', 'Name a job', {
    plankton:
      'teacher; doctor; nurse; lawyer; police officer|policeman; firefighter|fireman; chef; engineer; accountant; farmer',
    tooclever:
      'actuary; epidemiologist; stenographer; notary; surveyor; cartographer; archivist; luthier; farrier; sommelier',
    schooler:
      'dentist; pharmacist; veterinarian|vet; architect; electrician; plumber; carpenter; mechanic; pilot; flight attendant; soldier; sailor; mail carrier|postman; janitor; waiter; bartender; barber; hairdresser; cashier; banker; insurance agent; real estate agent; social worker; psychologist; psychiatrist; therapist; journalist; editor; photographer; graphic designer; software developer|programmer; data scientist; scientist; chemist; biologist; physicist; astronomer; geologist; archaeologist; historian; librarian; translator; interpreter; judge; prosecutor; paralegal; politician; diplomat; ceo|chief executive; manager; receptionist; secretary; salesperson; truck driver; bus driver; taxi driver; train conductor; fisherman; miner; construction worker; welder; roofer; painter; landscaper; gardener; butcher; baker; brewer; winemaker; tailor; jeweler; optician; radiologist; paramedic; lifeguard; security guard; tour guide; travel agent; event planner; fundraiser; marketing manager; public relations manager; hr manager|human resources manager; recruiter; consultant; analyst; investment banker; financial advisor; stockbroker; auditor; tax preparer',
    rare:
      'dermatologist; cardiologist; neurologist; oncologist; pediatrician; obstetrician; anesthesiologist; surgeon; orthodontist; optometrist; podiatrist; chiropractor; physical therapist; occupational therapist; speech therapist; audiologist; dietitian; nutritionist; midwife; doula; emt|emergency medical technician; dispatcher; locksmith; blacksmith; glassblower; potter; weaver; upholsterer; cobbler; watchmaker; bookbinder; calligrapher; engraver; taxidermist; mortician; embalmer; funeral director; zookeeper; marine biologist; wildlife biologist; conservationist; park ranger; forest ranger; environmental scientist; meteorologist; climatologist; oceanographer; volcanologist; seismologist; hydrologist; toxicologist; forensic scientist; crime scene investigator; coroner; medical examiner; patent attorney; corporate lawyer; public defender; district attorney; lobbyist; campaign manager; speechwriter; press secretary; policy analyst; urban planner; civil engineer; mechanical engineer; electrical engineer; chemical engineer; aerospace engineer; nuclear engineer; petroleum engineer; mining engineer; structural engineer; industrial designer; fashion designer; interior designer; landscape architect; web developer; ux designer; game designer; animator; illustrator; art director; copywriter; technical writer; proofreader; indexer',
    deepcut:
      'cooper; wheelwright; thatcher; miller; tanner; chandler; wainwright; shipwright; cartwright; fletcher; bowyer; mason; plasterer; bricklayer; tiler; glazier; steeplejack; lineman; rigger; commercial diver; saturation diver; chimney sweep; knife sharpener; scissor grinder; lamplighter; iceman; milkman; ragpicker; town crier; herald; scribe; illuminator; alchemist; apothecary; barber-surgeon; leech collector; resurrectionist; night soil collector; sin-eater; rat catcher; mole catcher; falconer; hawker; costermonger; mudlark; tosher; pure finder; knocker-upper; log driver; river pig; powder monkey; cabin boy',
    pearl: 'gong farmer',
  }),

  makePrompt('sport', 'Name a sport', {
    plankton:
      'soccer|association football; basketball; baseball; tennis; golf; american football|football; hockey; boxing; swimming; running',
    tooclever:
      'cricket; rugby; field hockey; ice hockey; lacrosse; water polo; handball; volleyball; badminton; table tennis|ping pong',
    schooler:
      'wrestling; judo; karate; taekwondo; muay thai; kickboxing; mma|mixed martial arts; fencing; archery; shooting; rowing; canoeing; kayaking; sailing; surfing; skateboarding; snowboarding; skiing; figure skating; speed skating; gymnastics; rhythmic gymnastics; trampoline; diving; synchronized swimming|artistic swimming; triathlon; cycling; mountain biking; bmx; motocross; formula one|f1; nascar; rally racing; horse racing; equestrian; polo; curling; bowling; billiards; snooker; darts; squash; racquetball; pickleball; padel; netball; softball; rounders; hurling; camogie; gaelic football; aussie rules|australian rules football',
    rare:
      'bobsled|bobsleigh; luge; skeleton; biathlon; cross-country skiing; ski jumping; freestyle skiing; snowboard cross; short track speed skating; artistic skating; roller derby; roller hockey; bandy; floorball; futsal; beach soccer; beach volleyball; sepak takraw; kabaddi; kho kho; javelin; discus; hammer throw; shot put; pole vault; high jump; long jump; triple jump; hurdles; steeplechase; race walking; marathon; ultramarathon; orienteering; mountaineering; rock climbing; bouldering; sport climbing; free soloing; parkour; slacklining; caving; skydiving; base jumping; wingsuit flying; paragliding; hang gliding; gliding; ballooning; powerboating; jet skiing; wakeboarding; water skiing; kitesurfing; windsurfing; paddleboarding; dragon boat; outrigger canoeing',
    deepcut:
      'synchronized skating; ski ballet; speed skiing; skijoring; buzkashi; kokpar; pato; horseball; jousting; falconry; coursing; lure coursing; fox hunting; ferreting; fly fishing; coarse fishing; spearfishing; freediving; underwater hockey; underwater rugby; finswimming; log rolling; lumberjack sports; wood chopping; stone lifting; tug of war; tire flipping; strongman; crossfit; powerlifting; weightlifting; bodybuilding; calisthenics; chess; bridge; poker',
    pearl: 'chess boxing',
  }),

  makePrompt('instrument', 'Name a musical instrument', {
    plankton:
      'piano; guitar; drums; violin; flute; trumpet; saxophone; cello; clarinet; bass guitar|bass',
    tooclever:
      'harpsichord; lute; theremin; ondes martenot; glass harmonica; hurdy-gurdy; mbira; kalimba',
    schooler:
      'viola; double bass|upright bass; harp; banjo; mandolin; ukulele; electric guitar; acoustic guitar; keyboard; organ; accordion; harmonica; trombone; tuba; french horn|horn; oboe; bassoon; piccolo; recorder; bass clarinet; english horn|cor anglais; snare drum; bass drum; cymbals; timpani; xylophone; marimba; vibraphone; glockenspiel; tambourine; bongos; congas; djembe; tabla; sitar; erhu; koto; shamisen; bagpipes; pan flute|panpipes',
    rare:
      'contrabassoon; contrabass clarinet; flugelhorn; cornet; euphonium; baritone horn; mellophone; alto saxophone; tenor saxophone; baritone saxophone; soprano saxophone; sopranino saxophone; bass saxophone; alto flute; bass flute; contrabass flute; ocarina; tin whistle; low whistle; fife; crumhorn; shawm; rackett; serpent; ophicleide; sackbut; theorbo; archlute; baryton; viola da gamba; treble viol; bass viol; nyckelharpa; hardanger fiddle|hardingfele; rebab; oud; qanun; santur; duduk; ney; bansuri; sarangi; sarod; veena; tanpura; mridangam; ghatam; kanjira',
    deepcut:
      'hydraulophone; sea organ; aeolian harp; wind harp; jaw harp|jew\'s harp; musical saw; spoons; washboard; washtub bass|gutbucket; jug; kazoo; slide whistle; swanee whistle; boomwhacker; handpan; steel tongue drum; cajon; udu; caxixi; shekere; guiro; claves; cowbell; agogo; cuica; berimbau; balafon; kora; ngoni; talking drum; dunun; bougarabou; ashiko; bata; timbales; angklung; gamelan; bonang; gender; saron; slenthem; suling; sape; sapeh; sompoton; kulintang; gangsa; tongatong; bungkaka; kalaleng; bawu; hulusi; dizi; xiao; sheng; guqin; guzheng; pipa; ruan; yueqin; yangqin; jinghu; gaohu; zhonghu; banhu; suona; telharmonium',
    pearl: 'pyrophone',
  }),

  makePrompt('clothing', 'Name an article of clothing', {
    plankton:
      'shirt; t-shirt|tshirt; pants|trousers; jeans; dress; skirt; jacket; coat; sweater; shoes',
    tooclever:
      'kilt; kimono; sari; sarong; dashiki; hanbok; dirndl; lederhosen; toga; caftan',
    schooler:
      'shorts; capris; leggings; tights; socks; stockings; underwear; boxers; briefs; bra; panties; camisole; tank top; blouse; button-down shirt; polo shirt; hoodie; sweatshirt; cardigan; blazer; suit; vest|waistcoat; tie|necktie; bow tie; scarf; gloves; mittens; hat; cap; beanie; beret; fedora; baseball cap; belt; suspenders; boots; sneakers|trainers; sandals; flip-flops; heels; loafers; moccasins; slippers; raincoat; trench coat; parka; puffer jacket; windbreaker; poncho; cape; cloak; apron; overalls|dungarees; romper; jumpsuit; pajamas|pyjamas; bathrobe; swimsuit; bikini; trunks; wetsuit; uniform; jersey; tracksuit',
    rare:
      'ascot; cravat; cummerbund; garter; corset; bustle; crinoline; petticoat; bloomers; pantaloons; breeches; hose; doublet; jerkin; tabard; tunic; smock; frock coat; tailcoat; morning coat; dinner jacket; tuxedo; opera gloves; fascinator; pillbox hat; cloche; boater; bowler hat; top hat; stovepipe hat; deerstalker; tricorn; bicorn; fez; turban; keffiyeh; ghutra; abaya; burqa; niqab; hijab; chador; sherwani; kurta; dhoti; lungi; lehenga; choli; ao dai; cheongsam|qipao; hanfu; yukata; happi coat; obi; geta; zori; tabi; mukluk; kamik; anorak; duffle coat; pea coat; chesterfield; ulster',
    deepcut:
      'codpiece; panniers; stomacher; ruff; jabot; choker; snood; spats; gaiters; puttees; chaps; chausses; hauberk; gambeson; brigandine; cuirass; gorget; pauldron; vambrace; gauntlet; greave; sabatons; coif; bascinet; sallet; barbute; morion; kettle hat; great helm; armet; burgonet; visard; mantelet; pattens; chopines; poulaines; wimple; lappet; fontange; houppelande; surcoat; kirtle; cotehardie; bliaut; chlamys; himation; peplos; stola; palla; ricinium; paludamentum; sagum; braccae; feminalia; subligaculum; strophium; fascia; caligae; carbatinae; socci; udones',
    pearl: 'farthingale',
  }),

  makePrompt('tool', 'Name a tool', {
    plankton:
      'hammer; screwdriver; wrench|spanner; pliers; saw; drill; tape measure|measuring tape; level; knife; scissors',
    tooclever:
      'chisel; plane; file; rasp; vise|vice; clamp; crowbar|pry bar; sledgehammer; mallet; awl; spoon; fork',
    schooler:
      "allen wrench|hex key; socket wrench; ratchet; torque wrench; pipe wrench; adjustable wrench|crescent wrench; monkey wrench; needle-nose pliers|needle nose pliers; lineman's pliers; slip-joint pliers; locking pliers|vise grips; wire strippers; wire cutters; bolt cutters; hacksaw; coping saw; jigsaw; circular saw; reciprocating saw|sawzall; chainsaw; miter saw; table saw; bandsaw; scroll saw; hand saw; backsaw; dovetail saw; tenon saw; block plane; jack plane; smoothing plane; spokeshave; drawknife; gouge; brace and bit; hand drill; hammer drill; impact driver; rotary hammer; nail gun; staple gun; glue gun; soldering iron; blowtorch|torch; heat gun; multimeter; stud finder; laser level; plumb bob; chalk line; square; combination square; speed square; try square; calipers; micrometer; feeler gauge; tap and die; reamer; countersink; hole saw; hole punch; center punch; nail set; wrecking bar",
    rare:
      'adze; mattock; pickaxe; hoe; rake; shovel; spade; trowel; edger; sickle; scythe; machete; billhook; axe; hatchet; splitting maul; peavey; cant hook; come-along; winch; hoist; chain fall; block and tackle; pulley; snatch block; turnbuckle; shackle; clevis; carabiner; belay device; ascender; descender; piton; ice axe; crampons; snow shovel; avalanche probe; compass; sextant; astrolabe; theodolite; transit; dumpy level; measuring wheel|surveyors wheel; range pole; plumb line; hand level; clinometer',
    deepcut:
      'inshave; scorp; froe; slick; router plane; shoulder plane; rabbet plane; plow plane; combination plane; molding plane; beading plane; dado plane; router; laminate trimmer; biscuit joiner|plate joiner; domino joiner; dowel jig; pocket hole jig; dovetail jig; tenoning jig; taper jig; sharpening jig; whetstone; oilstone; water stone; honing guide; strop; burnisher; card scraper; cabinet scraper; drawbore pin; holdfast; bench dog; tail vise; leg vise; wagon vise; shooting board; bench hook; sawbench; sawhorse; trestle; shave horse; spring pole lathe; pole lathe; treadle lathe; draw knife; gutter adze; cooper\'s adze; coopers jointer; croze; chiv; upshur; buttress; race knife; side axe; broad axe; bearded axe; carving axe; spill plane',
    pearl: 'travisher',
  }),

  makePrompt('dessert', 'Name a dessert', {
    plankton:
      'cake; ice cream; chocolate; cookie; pie; brownie; donut|doughnut; cupcake; cheesecake; pudding',
    tooclever:
      'tiramisu; creme brulee; panna cotta; macaron; crepe; baklava; cannoli; profiterole; souffle; flan',
    schooler:
      "apple pie; pumpkin pie; pecan pie; key lime pie; lemon meringue pie; cherry pie; blueberry pie; chocolate chip cookie; oatmeal cookie; sugar cookie; peanut butter cookie; snickerdoodle; gingerbread; shortbread; biscotti; macaroon; meringue; pavlova; angel food cake; devil's food cake; red velvet cake; carrot cake; pound cake; sponge cake; chiffon cake; bundt cake; fruitcake; chocolate cake; vanilla cake; strawberry shortcake; black forest cake; tres leches; ice cream sundae; banana split; milkshake; gelato; sorbet; sherbet; frozen yogurt; custard; creme anglaise; rice pudding; bread pudding; tapioca pudding; chocolate mousse; lemon curd; jam roly-poly; spotted dick; sticky toffee pudding; treacle tart; banoffee pie; eton mess; trifle; fool; cobbler; crumble; crisp; buckle; betty; grunt; slump; pandowdy; clafoutis; tarte tatin; galette; canele; madeleine; financier; eclair; cream puff; choux bun",
    rare:
      'opera cake; sacripantina; mille-feuille; napoleon; sfogliatella; zeppole; babka; rugelach; hamantaschen; linzer torte; strudel; sachertorte; dobos torte; prinzregententorte; bienenstich; kuchen; stollen; panettone; pandoro; cassata; churro; buñuelo; sopaipilla; alfajor; dulce de leche; arroz con leche; quesito; guava pastelillo; pastel de nata|pasteis de nata; malasada; beignet; king cake; praline; divinity; fudge; toffee; caramel; brittle; peanut brittle; marshmallow; rice krispie treat; smores; pop tart; cinnamon roll; sticky bun; monkey bread; coffee cake; crumb cake; dump cake; poke cake; icebox cake; no-bake cookie',
    deepcut:
      'jalebi; gulab jamun; ras malai; kheer; halwa; ladoo; barfi; rasgulla; sandesh; mishti doi; payasam; mochi; daifuku; dorayaki; taiyaki; melona; bingsu; patbingsu; hoddeok; yakgwa; songpyeon; tteok; mooncake; egg tart; pineapple cake; mango pomelo sago; tangyuan; nian gao; sesame ball; cendol; kuih; klepon; onde-onde; putu; bibingka; leche flan; halo-halo; kakanin; buko pandan; turon; suman; gajar ka halwa',
    pearl: 'bebinca',
  }),

  makePrompt('pasta', 'Name a type of pasta', {
    plankton:
      'spaghetti; macaroni; penne; fusilli; lasagna|lasagne; fettuccine; linguine; ravioli; tortellini; rigatoni',
    tooclever:
      'tagliatelle; pappardelle; orecchiette; farfalle; conchiglie; cavatelli; gemelli; campanelle; radiatori; strozzapreti',
    schooler:
      'angel hair; vermicelli; bucatini; ziti; mostaccioli; rotelle; rotini; ditalini; orzo; risoni; acini di pepe; pastina; stelline; alphabet pasta; fideo; spaghettini; mafaldine; reginette; lasagnette; tagliolini; cannelloni; manicotti; jumbo shells; lumache; gomiti; tortiglioni; penne rigate; penne lisce; mezze penne; mezzelune; agnolotti; cappelletti; tortelloni; pansotti; raviolini; culurgiones; malloreddus; gnocchetti sardi; fregola; strascinati; ferretti; sagne; pici; testaroli; trofie; trenette; bavette; spaghetti alla chitarra; maccheroni; maccheroncini; zitoni; candele; paccheri; calamarata; mezzi rigatoni; sedani; conchiglioni; gigli; creste',
    rare:
      'farfalline; quadrettini; tempesta; festoni; fusilli bucati; fusilli lunghi; spiralini; trenne; ventagli; ruote; anelli; occhi di pernice; semi di melone; peperini; cannolicchi; sorprese; lancette; gramigna; matriciana; maltagliati; strapponi; stracci; sfilatini; stringhe; moscardini; scialatielli; cencioni; taccozzette; quadrucci; passatelli; frascarelli; cicerchia; annellini; fregula; lorighittas',
    deepcut:
      'pizzoccheri; panigacci; crescentine; tigelle; borlenghi; lagane; tacconelli; capunti; ferricelli; tria; minuich; fazza; sagne ncannulate; curzul; maccaruni; pasta mista',
    pearl: 'su filindeu',
  }),

  makePrompt('pizza-topping', 'Name a pizza topping', {
    plankton:
      'pepperoni; cheese; mushroom; sausage; onion; ham; pineapple; bacon; bell pepper; olives',
    tooclever:
      'anchovies; artichoke hearts; jalapenos; spinach; feta; goat cheese; ricotta; pesto',
    schooler:
      'black olives; green olives; green peppers; red peppers; banana peppers; pepperoncini; cherry tomatoes; sun-dried tomatoes; fresh tomatoes; basil; oregano; garlic; chicken; ground beef; meatballs; canadian bacon; prosciutto; salami; italian sausage; bratwurst; hot dogs; cheddar; mozzarella; parmesan; provolone; gouda; blue cheese; gorgonzola; fontina; asiago; romano; burrata; arugula; kale; broccoli; cauliflower; zucchini; eggplant; corn; peas; carrots; potatoes; sweet potatoes; red onion; white onion; shallots; leeks; scallions; roasted red peppers; grilled chicken; bbq chicken; buffalo chicken; taco meat; ground turkey; lamb; venison; tofu; tempeh; seitan; vegan cheese; cashew cheese; nutritional yeast',
    rare:
      'truffle; truffle oil; fried egg; egg; pickles; dill pickles; giardiniera; sauerkraut; kimchi; sriracha; hot sauce; ranch; blue cheese dressing; caesar dressing; balsamic glaze; honey; fig; pear; apple; cranberries; raisins; dates; walnuts; pecans; pistachios; pine nuts; almonds; cashews; peanuts; sunflower seeds; pumpkin seeds; sesame seeds; poppy seeds; everything seasoning; za\'atar; sumac; harissa; gochujang; miso; wasabi; nori; seaweed; shrimp; clams; mussels; calamari; octopus; crab; lobster; smoked salmon; tuna; sardines; caviar; foie gras; duck; quail egg; speck; bresaola; mortadella; capicola; soppressata; nduja; guanciale; pancetta',
    deepcut:
      'dandelion greens; ramps; fiddlehead ferns; nettles; purslane; watercress; endive; radicchio; treviso; escarole; friarielli; rapini|broccoli rabe; cime di rapa; agretti; catalogna; cardoons; salsify; parsnips; beets; turnips; radishes; daikon; jicama; kohlrabi; celeriac; fennel; anise; caraway; fennel pollen; lavender; rose petals; hibiscus; edible flowers; zucchini blossoms; squash blossoms; pumpkin blossoms; nasturtium; borage; marigold; chive blossoms; garlic scapes',
    pearl: 'puntarelle',
  }),

  makePrompt('board-game', 'Name a board game', {
    plankton:
      'monopoly; chess; checkers|draughts; scrabble; clue|cluedo; risk; sorry; trouble; connect four|connect 4; uno',
    tooclever:
      'settlers of catan|catan; ticket to ride; carcassonne; pandemic; dominion; agricola; puerto rico; power grid; brass birmingham; gloomhaven',
    schooler:
      'backgammon; go; reversi|othello; parcheesi; yahtzee; boggle; pictionary; taboo; cranium; trivial pursuit; axis and allies; stratego; battleship; mouse trap; candy land; chutes and ladders|snakes and ladders; operation; jenga; guess who; memory; hi ho cherry-o; hungry hungry hippos; twister; scattergories; balderdash; apples to apples; cards against humanity; exploding kittens; coup; love letter; king of tokyo; forbidden island; forbidden desert; seven wonders; splendor; azul; wingspan; dead of winter; betrayal at house on the hill; mansions of madness; arkham horror; eldritch horror; descent; heroquest; warhammer; warhammer 40k; dungeons and dragons|d&d; pathfinder; call of cthulhu; shadowrun; cyberpunk; vampire the masquerade; werewolf; mafia; secret hitler; resistance; avalon; one night ultimate werewolf; dixit; citadels',
    rare:
      'hive; blokus; qwirkle; sagrada; patchwork; castles of burgundy; tigris and euphrates; el grande; princes of florence; medici; ra; modern art; acquire; 1830; age of steam; steam; brass; lancashire; food chain magnate; twilight struggle; paths of glory; here i stand; advanced squad leader; star fleet battles; car wars; ogre; cosmic encounter; twilight imperium; eclipse; race for the galaxy; roll for the galaxy; thunderstone; legendary; marvel champions; arkham horror card game; lord of the rings card game; netrunner; magic the gathering; pokemon trading card game; yu-gi-oh; digimon card game; flesh and blood; keyforge; android netrunner; vampire the eternal struggle; legend of the five rings',
    deepcut:
      'shogi; xiangqi; janggi; makruk; shatranj; chaturanga; senet; mehen; mancala; oware; bao; kalah; sungka; congkak; toguz korgool; fanorona; alquerque; nine men\'s morris; twelve men\'s morris; fox and geese; halma; chinese checkers; ludo; pachisi; mensch argere dich nicht; tock; tic-tac-toe|noughts and crosses; dots and boxes; nim; hex; twixt; quarto; gobblet; pentago; abalone; quoridor; dvonn; yinsh; gipf; tzaar; zertz; punct',
    pearl: 'royal game of ur',
  }),

  makePrompt('dog-breed', 'Name a dog breed', {
    plankton:
      'labrador retriever|labrador; golden retriever; german shepherd; bulldog; poodle; beagle; rottweiler; yorkshire terrier|yorkie; dachshund; boxer',
    tooclever:
      'chihuahua; pug; shih tzu; boston terrier; french bulldog; english bulldog; american bulldog; pit bull|american pit bull terrier; mastiff; great dane',
    schooler:
      'border collie; australian shepherd; australian cattle dog|blue heeler; husky|siberian husky; malamute|alaskan malamute; samoyed; akita; shiba inu; chow chow; dalmatian; doberman|doberman pinscher; miniature pinscher; standard schnauzer; miniature schnauzer; giant schnauzer; cocker spaniel; english springer spaniel; cavalier king charles spaniel; king charles spaniel; brittany spaniel|brittany; irish setter; english setter; gordon setter; english pointer; german shorthaired pointer; german wirehaired pointer; vizsla; weimaraner; bloodhound; basset hound; coonhound; foxhound; greyhound; whippet; borzoi; saluki; afghan hound; scottish deerhound; irish wolfhound; otterhound; newfoundland; saint bernard; bernese mountain dog; greater swiss mountain dog; appenzeller sennenhund; entlebucher mountain dog; portuguese water dog; lagotto romagnolo; bichon frise; maltese; havanese; coton de tulear; lhasa apso; tibetan terrier; tibetan spaniel; pekingese; japanese chin; papillon; pomeranian; keeshond; schipperke; belgian malinois; belgian sheepdog; belgian tervuren; bouvier des flandres; briard; beauceron; great pyrenees|pyrenean mountain dog; pyrenean shepherd; anatolian shepherd; kangal; komondor; kuvasz; puli; pumi; mudi; airedale terrier; welsh terrier; lakeland terrier; border terrier; cairn terrier; west highland white terrier|westie; scottish terrier|scottie; jack russell terrier; parson russell terrier; rat terrier; toy fox terrier; manchester terrier; bull terrier; staffordshire bull terrier; american staffordshire terrier; bedlington terrier; dandie dinmont terrier; norfolk terrier; norwich terrier; australian terrier; silky terrier',
    rare:
      'affenpinscher; brussels griffon; braque francais; braque du bourbonnais; pont-audemer spaniel; blue picardy spaniel; picardy spaniel; french spaniel; clumber spaniel; field spaniel; sussex spaniel; welsh springer spaniel; american water spaniel; boykin spaniel; chesapeake bay retriever; curly-coated retriever; flat-coated retriever; nova scotia duck tolling retriever|toller; wirehaired pointing griffon; spinone italiano; bracco italiano; braque d\'auvergne; braque saint-germain; porcelaine; billy; poitevin; grand bleu de gascogne; petit bleu de gascogne; gascon saintongeois; ariegeois; basset bleu de gascogne; basset fauve de bretagne; basset artesien normand; grand basset griffon vendeen; petit basset griffon vendeen; bavarian mountain hound; hanoverian hound; tyrolean hound; styrian coarse-haired hound; istrian shorthaired hound; istrian wirehaired hound; posavac hound; barak hound; transylvanian hound; slovakian hound; polish hound; hellenic hound; cretan hound; ibizan hound; pharaoh hound; cirneco dell\'etna; portuguese podengo; podhale; tatra shepherd dog; slovakian cuvac; polish lowland sheepdog',
    deepcut:
      'grand griffon vendeen; briquet griffon vendeen; drever; hamiltonstovare; schillerstovare; smalandstovare; finnish hound; estonian hound; lithuanian hound; russian hound; south russian ovcharka; caucasian shepherd; central asian shepherd; tibetan mastiff; mongolian bankhar; bhutanese mastiff; himalayan mastiff; kumaon mastiff; bully kutta; gull dong; sindh mastiff; indian pariah; rajapalayam; mudhol hound; rampur hound; kombai; pashmi; vaghari hound; bakharwal; bhotia; gaddi; kinnauri; tibetan kyi apso; damchi; sapsali',
    pearl: 'chippiparai',
  }),
]
