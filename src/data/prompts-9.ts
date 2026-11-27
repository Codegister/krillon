import type { Prompt } from './types'
import { rankedPrompt } from './compact'

/**
 * Animals, split into the groups people actually reach for. Each list runs
 * from the answer everyone says first to the ones only a fan would pull, and
 * the letter variants in derive.ts turn every long list into extra prompts.
 */
export const PROMPTS_9: Prompt[] = [
  rankedPrompt(
    'mammal',
    'Name a mammal',
    `dog; cat; horse; cow; pig; sheep; goat; elephant; lion; tiger; bear; wolf; fox; deer; rabbit; mouse; rat; squirrel; monkey; gorilla; chimpanzee; giraffe; zebra; hippo; rhino; kangaroo; koala; camel; llama; alpaca; donkey; dolphin; whale; seal; sea lion; walrus; otter; beaver; raccoon; skunk; porcupine; hedgehog; bat; mole; shrew; badger; weasel; ferret; mink; stoat; wolverine; lynx; bobcat; cougar; cheetah; leopard; jaguar; panther; hyena; jackal; coyote; bison; buffalo; moose; elk; antelope; gazelle; impala; wildebeest; warthog; tapir; okapi; lemur; baboon; orangutan; gibbon; mandrill; marmoset; tamarin; sloth; armadillo; anteater; pangolin; aardvark; meerkat; mongoose; civet; kinkajou; coati; ocelot; serval; caracal; puma; snow leopard; sun bear; sloth bear; spectacled bear; giant panda; red panda; manatee; dugong; narwhal; beluga; porpoise; sperm whale; humpback whale; blue whale; minke whale; pilot whale; bowhead whale; platypus; echidna; numbat; quokka; wombat; tasmanian devil; thylacine; bilby; bandicoot; possum; opossum; sugar glider; chipmunk; hamster; gerbil; guinea pig; capybara; chinchilla; vole; lemming; muskrat; groundhog; prairie dog; marmot; pika; hare; jackrabbit; vicuna; guanaco; bongo; kudu; eland; oryx; ibex; chamois; markhor; musk ox; takin; saiga; gerenuk; dik-dik; klipspringer; duiker; babirusa; peccary; hyrax; tenrec; solenodon; desman; star-nosed mole; naked mole rat; uakari; saki; howler monkey; spider monkey; capuchin; macaque; langur; proboscis monkey; colobus; vervet; patas; drill; gelada; aye-aye; indri; sifaka; tarsier; loris; potto; galago`,
    { twist: 'human' },
  ),

  rankedPrompt(
    'big-cat',
    'Name a big cat',
    `lion; tiger; leopard; jaguar; cheetah; cougar; snow leopard; clouded leopard; lynx; bobcat; ocelot; serval; caracal; margay; oncilla; fishing cat; sand cat; leopard cat; jaguarundi; canada lynx; iberian lynx; eurasian lynx; pallas cat; rusty-spotted cat; black-footed cat; kodkod; andean mountain cat; geoffroy's cat; pampas cat; sumatran tiger; bengal tiger; siberian tiger; amur leopard; arabian leopard; persian leopard`,
    { twist: 'liger', gem: 'pampas cat' },
  ),

  rankedPrompt(
    'bear',
    'Name a bear',
    `brown bear; black bear; polar bear; giant panda; grizzly; sun bear; sloth bear; spectacled bear; asiatic black bear; syrian brown bear; kodiak bear; cave bear; short-faced bear; andean bear; formosan black bear; tibetan blue bear; himalayan brown bear; gobi bear; eurasian brown bear; florida black bear; louisiana black bear; newfoundland black bear; abc islands bear; kamchatka brown bear; barren-ground grizzly`,
    { twist: 'teddy bear', gem: 'barren-ground grizzly' },
  ),

  rankedPrompt(
    'whale',
    'Name a whale',
    `blue whale; humpback whale; sperm whale; orca|killer whale; beluga; narwhal; minke whale; sei whale; fin whale; right whale; bowhead whale; gray whale; pilot whale; bryde's whale; omura's whale; pygmy right whale; pygmy sperm whale; dwarf sperm whale; melon-headed whale; false killer whale; pygmy killer whale; beaked whale; cuvier's beaked whale; blainville's beaked whale; strap-toothed whale; ginkgo-toothed beaked whale; hubbs' beaked whale; perrin's beaked whale; spade-toothed whale; north atlantic right whale; north pacific right whale; southern right whale; antarctic minke whale; common minke whale`,
    { twist: 'whale shark', gem: 'spade-toothed whale' },
  ),

  rankedPrompt(
    'primate',
    'Name a primate',
    `monkey; ape; gorilla; chimpanzee; orangutan; bonobo; gibbon; baboon; mandrill; drill; macaque; capuchin; squirrel monkey; spider monkey; howler monkey; marmoset; tamarin; lemur; ring-tailed lemur; indri; sifaka; aye-aye; tarsier; loris; potto; galago; vervet monkey; colobus monkey; langur; proboscis monkey; golden snub-nosed monkey; japanese macaque; rhesus macaque; crab-eating macaque; pig-tailed macaque; hamadryas baboon; gelada; uakari; saki; titi monkey; night monkey; dwarf lemur; mouse lemur; sportive lemur; woolly monkey`,
    { twist: 'human', gem: 'woolly monkey' },
  ),

  rankedPrompt(
    'marsupial',
    'Name a marsupial',
    `kangaroo; koala; wombat; opossum; tasmanian devil; wallaby; wallaroo; quokka; numbat; bilby; bandicoot; bettong; potoroo; pademelon; tree kangaroo; sugar glider; feathertail glider; greater glider; ringtail possum; brushtail possum; cuscus; quoll; dunnart; antechinus; planigale; ningaui; kultarr; mulgara; thylacine; yapok; water opossum; shrew opossum; monito del monte; marsupial mole; honey possum; dibbler; woylie; boodie; nabarlek; monjon; rock-wallaby; nail-tailed wallaby; swamp wallaby; red kangaroo; eastern grey kangaroo; western grey kangaroo; antilopine kangaroo`,
    { gem: 'monjon' },
  ),

  rankedPrompt(
    'rodent',
    'Name a rodent',
    `rat; mouse; squirrel; hamster; gerbil; guinea pig; capybara; beaver; porcupine; chipmunk; marmot; groundhog; prairie dog; chinchilla; vole; lemming; muskrat; dormouse; jerboa; gundi; agouti; paca; coypu|nutria; woodchuck; kangaroo rat; pack rat; cotton rat; rice rat; deer mouse; field mouse; harvest mouse; spiny mouse; grasshopper mouse; cactus mouse; red-backed vole; bank vole; water vole; naked mole rat; mole rat; bamboo rat; hutia; degu; viscacha; tuco-tuco; spiny rat; cloud rat; giant cloud rat; long-eared jerboa; fat sand rat; kusu rat; maned rat; crested rat; pouch rat; giant pouched rat; climbing mouse; birch mouse; jumping mouse`,
    { gem: 'maned rat' },
  ),

  rankedPrompt(
    'canine',
    'Name a canine',
    `dog; wolf; coyote; fox; jackal; dingo; dhole; african wild dog; gray wolf; red wolf; ethiopian wolf; arctic fox; red fox; fennec fox; kit fox; swift fox; gray fox; island fox; crab-eating fox; bat-eared fox; raccoon dog; bush dog; maned wolf; side-striped jackal; black-backed jackal; golden jackal; new guinea singing dog; tundra wolf; arabian wolf; himalayan wolf; indian wolf; mexican wolf; eastern wolf; corsac fox; tibetan sand fox; blanford's fox; pale fox; cape fox; pampas fox; culpeo; sechuran fox; darwin's fox; hoary fox; short-eared dog; small-eared dog`,
    { twist: 'werewolf', gem: 'small-eared dog' },
  ),

  rankedPrompt(
    'mustelid',
    'Name a mustelid',
    `weasel; ferret; otter; badger; wolverine; stoat; mink; polecat; marten; fisher; sable; ermine; sea otter; giant otter; river otter; european otter; asian small-clawed otter; spotted-necked otter; neotropical otter; marine otter; hog badger; honey badger|ratel; european badger; american badger; japanese badger; ferret badger; stink badger; greater grison; lesser grison; tayra; zorilla; striped polecat; patagonian weasel; mountain weasel; siberian weasel; yellow-bellied weasel; back-striped weasel; colombian weasel; amazon weasel; egyptian weasel`,
    { gem: 'amazon weasel' },
  ),

  rankedPrompt(
    'reptile',
    'Name a reptile',
    `snake; lizard; turtle; tortoise; crocodile; alligator; caiman; gharial; gecko; iguana; chameleon; monitor lizard; komodo dragon; skink; anole; agama; bearded dragon; frilled lizard; horned lizard; gila monster; beaded lizard; tegu; basilisk; water dragon; sailfin lizard; chuckwalla; uromastyx; thorny devil; blue-tongued skink; shingleback; slow worm; glass lizard; whiptail; racerunner; collared lizard; leopard gecko; crested gecko; tokay gecko; day gecko; leaf-tailed gecko; flying gecko; python; boa; anaconda; rattlesnake; cobra; mamba; viper; adder; coral snake; sea snake; garter snake; corn snake; milk snake; king snake; rat snake; hognose snake; grass snake; taipan; boomslang; mata mata; snapping turtle; softshell turtle; box turtle; painted turtle; terrapin; caiman lizard; alligator lizard; sand lizard; wall lizard; green lizard; ocellated lizard; armadillo lizard; sungazer; plated lizard`,
    { gem: 'sungazer' },
  ),

  rankedPrompt(
    'snake',
    'Name a snake',
    `python; boa constrictor; anaconda; green anaconda; reticulated python; burmese python; ball python; king cobra; cobra; black mamba; green mamba; rattlesnake; diamondback rattlesnake; timber rattlesnake; sidewinder; copperhead; cottonmouth; water moccasin; viper; adder; asp; coral snake; sea snake; garter snake; corn snake; milk snake; king snake; rat snake; bull snake; hognose snake; grass snake; water snake; tree snake; vine snake; parrot snake; egg-eating snake; blind snake; thread snake; sunbeam snake; taipan; inland taipan; coastal taipan; death adder; tiger snake; brown snake; red-bellied black snake; dugite; boomslang; twig snake; mangrove snake; cat snake; wolf snake; kukri snake; racer; coachwhip; indigo snake; pine snake; gopher snake; carpet python; scrub python; olive python; water python; woma; black-headed python; children's python; spotted python; stimson's python`,
    { gem: "stimson's python" },
  ),

  rankedPrompt(
    'lizard',
    'Name a lizard',
    `iguana; gecko; chameleon; monitor lizard; komodo dragon; skink; anole; agama; bearded dragon; frilled lizard; horned lizard; gila monster; tegu; basilisk; uromastyx; thorny devil; blue-tongued skink; shingleback; slow worm; glass lizard; whiptail; racerunner; collared lizard; leopard gecko; crested gecko; tokay gecko; day gecko; leaf-tailed gecko; flying gecko; sailfin lizard; water dragon; chuckwalla; alligator lizard; legless lizard; sand lizard; wall lizard; green lizard; ocellated lizard; armadillo lizard; sungazer; plated lizard; caiman lizard; desert iguana; rhinoceros iguana; marine iguana; galapagos land iguana; fiji banded iguana; green iguana; spiny-tailed iguana; jewelled lizard; eyed lizard; canarian lizard; boettger's lizard; tenerife lizard; gran canaria giant lizard; el hierro giant lizard; la gomera giant lizard; montagu's skink; sandfish; scheltopusik`,
    { gem: 'scheltopusik' },
  ),

  rankedPrompt(
    'turtle',
    'Name a turtle or tortoise',
    `green sea turtle; loggerhead; leatherback; hawksbill; olive ridley; kemp's ridley; flatback; box turtle; painted turtle; snapping turtle; alligator snapping turtle; softshell turtle; red-eared slider; yellow-bellied slider; map turtle; wood turtle; bog turtle; musk turtle; mud turtle; diamondback terrapin; gopher tortoise; desert tortoise; aldabra giant tortoise; galapagos tortoise; sulcata tortoise; russian tortoise; hermann's tortoise; greek tortoise; marginated tortoise; indian star tortoise; radiated tortoise; pancake tortoise; spider tortoise; matamata; pig-nosed turtle; side-necked turtle; snake-necked turtle; bellinger river turtle; mary river turtle; fitzroy river turtle; roti island snake-necked turtle; hilaire's side-necked turtle; african spurred tortoise; egyptian tortoise; leopard tortoise; bowsprit tortoise; angonoka tortoise; ploughshare tortoise`,
    { gem: 'ploughshare tortoise' },
  ),

  rankedPrompt(
    'amphibian',
    'Name an amphibian',
    `frog; toad; salamander; newt; caecilian; axolotl; bullfrog; tree frog; poison dart frog; spring peeper; wood frog; leopard frog; green frog; pickerel frog; chorus frog; pacman frog; tomato frog; glass frog; red-eyed tree frog; flying frog; mossy frog; golden poison frog; cane toad; american toad; common toad; fire-bellied toad; spadefoot toad; natterjack toad; midwife toad; hellbender; giant salamander; chinese giant salamander; japanese giant salamander; spotted salamander; tiger salamander; mudpuppy; amphiuma; siren; olm; grotto salamander; red-backed salamander; lungless salamander; marbled salamander; mole salamander; dusky salamander; two-toed amphiuma; three-toed amphiuma; congo caecilian; ringed caecilian; mexican burrowing caecilian`,
    { gem: 'olm' },
  ),

  rankedPrompt(
    'frog',
    'Name a frog',
    `bullfrog; tree frog; poison dart frog; spring peeper; wood frog; leopard frog; green frog; pickerel frog; chorus frog; pacman frog; tomato frog; glass frog; red-eyed tree frog; flying frog; mossy frog; golden poison frog; strawberry poison dart frog; amazon milk frog; white's tree frog; green tree frog; american green tree frog; gray tree frog; cuban tree frog; goliath frog; african bullfrog; edible frog; marsh frog; pool frog; common frog; moor frog; agile frog; gopher frog; crawfish frog; river frog; carpenter frog; barking tree frog; squirrel tree frog; pine woods tree frog; ornate chorus frog; upland chorus frog; boreal chorus frog; little grass frog; florida bog frog; dusky gopher frog; mississippi gopher frog; romeo frog; talamanca robber frog; harlequin frog; golden toad; kihansi spray toad; lake oku clawed frog; hula painted frog; israel painted frog`,
    { gem: 'hula painted frog' },
  ),

  rankedPrompt(
    'fish',
    'Name a fish',
    `salmon; tuna; trout; cod; haddock; halibut; flounder; sole; mackerel; sardine; anchovy; herring; bass; catfish; carp; goldfish; koi; eel; electric eel; moray eel; pike; perch; walleye; sturgeon; swordfish; marlin; sailfish; mahi-mahi; barracuda; snapper; grouper; sea bass; tilapia; catla; rohu; milkfish; archerfish; pufferfish; lionfish; stonefish; clownfish; angelfish; butterflyfish; surgeonfish; tang; parrotfish; wrasse; triggerfish; filefish; boxfish; seahorse; pipefish; leafy seadragon; weedy seadragon; sunfish; oarfish; coelacanth; lungfish; bichir; arapaima; arowana; discus; tetra; guppy; molly; platy; swordtail; betta; gourami; cichlid; oscar; hatchetfish; neon tetra; piranha; pacu; candiru; loach; kuhli loach; clown loach; weather loach; glass catfish; upside-down catfish; walking catfish; wels catfish; mekong giant catfish; goonch; snakehead; mudskipper; bowfin; gar; alligator gar; paddlefish; stingray; manta ray; eagle ray; electric ray; sawfish; guitarfish; skate; chimaera; ratfish`,
    { gem: 'goonch' },
  ),

  rankedPrompt(
    'shark',
    'Name a shark',
    `great white shark; tiger shark; hammerhead; great hammerhead; scalloped hammerhead; bull shark; nurse shark; reef shark; blacktip shark; whitetip shark; oceanic whitetip; blue shark; mako; shortfin mako; longfin mako; thresher shark; porbeagle; salmon shark; lemon shark; sand tiger shark; sandbar shark; dusky shark; silky shark; galapagos shark; caribbean reef shark; whale shark; basking shark; megamouth shark; goblin shark; frilled shark; angelshark; sawshark; zebra shark; leopard shark; epaulette shark; bamboo shark; wobbegong; horn shark; port jackson shark; swellshark; catshark; dogfish; spiny dogfish; greenland shark; pacific sleeper shark; cookiecutter shark; crocodile shark; pygmy shark; lanternshark; viper dogfish; nursehound; houndshark; smooth hound; tope; school shark; gummy shark; blacktip reef shark; grey reef shark; silvertip shark; spinner shark; night shark; bignose shark; sharpnose shark; bonnethead; winghead shark; smalleye hammerhead; scoophead`,
    { twist: 'loan shark', gem: 'winghead shark' },
  ),

  rankedPrompt(
    'insect',
    'Name an insect',
    `ant; bee; wasp; hornet; butterfly; moth; beetle; fly; mosquito; dragonfly; damselfly; grasshopper; cricket; locust; katydid; mantis; praying mantis; cockroach; termite; flea; louse; cicada; aphid; ladybug; firefly; june bug; dung beetle; stag beetle; rhinoceros beetle; hercules beetle; goliath beetle; atlas beetle; tiger beetle; ground beetle; bombardier beetle; weevil; boll weevil; bark beetle; jewel beetle; click beetle; blister beetle; carrion beetle; burying beetle; diving beetle; whirligig beetle; rove beetle; honeybee; bumblebee; carpenter bee; mason bee; leafcutter bee; sweat bee; mining bee; cuckoo bee; paper wasp; yellowjacket; velvet ant; fairyfly; ichneumon wasp; braconid wasp; fig wasp; gall wasp; sawfly; horntail; earwig; stonefly; mayfly; caddisfly; alderfly; dobsonfly; fishfly; snakefly; mantidfly; owlfly; antlion; lacewing; thrips; booklouse; barklouse; silverfish; firebrat; bristletail; springtail`,
    { twist: 'spider', gem: 'springtail' },
  ),

  rankedPrompt(
    'butterfly',
    'Name a butterfly',
    `monarch; swallowtail; black swallowtail; tiger swallowtail; pipevine swallowtail; giant swallowtail; zebra swallowtail; painted lady; red admiral; peacock; small tortoiseshell; comma; brimstone; cabbage white; orange tip; clouded yellow; common blue; holly blue; adonis blue; chalkhill blue; silver-studded blue; brown argus; copper; hairstreak; purple hairstreak; green hairstreak; white admiral; purple emperor; mourning cloak; question mark; gulf fritillary; variegated fritillary; meadow fritillary; silver-washed fritillary; dark green fritillary; high brown fritillary; heath fritillary; marsh fritillary; glanville fritillary; duke of burgundy; skipper; large skipper; small skipper; grizzled skipper; chequered skipper; dingy skipper; wood white; marbled white; speckled wood; ringlet; meadow brown; gatekeeper; grayling; wall brown; large heath; scotch argus; mountain ringlet; apollo; clouded apollo; birdwing; queen alexandra's birdwing; rajab; priam's birdwing`,
    { twist: 'butterfly knife', gem: "queen alexandra's birdwing" },
  ),

  rankedPrompt(
    'spider',
    'Name a spider',
    `house spider; garden spider; wolf spider; jumping spider; tarantula; black widow; brown recluse; funnel-web spider; huntsman; orb weaver; golden silk orb-weaver; banana spider; crab spider; spitting spider; assassin spider; sac spider; cellar spider; trapdoor spider; purseweb spider; bolas spider; net-casting spider; ogre-faced spider; spiny orb-weaver; arrowhead spider; marbled orb-weaver; cross spider; nursery web spider; fishing spider; raft spider; diving bell spider; mouse spider; curtain-web spider; redback spider; katipo; button spider; hobo spider; false widow; cupboard spider; triangulate cobweb spider; goliath birdeater; pinktoe tarantula; mexican red-knee tarantula; chilean rose tarantula; cobalt blue tarantula; gooty sapphire tarantula; peacock spider; spiny-backed orb-weaver; jewel spider; wasp spider; six-spotted fishing spider; dark fishing spider; giant house spider; cardinal spider`,
    { twist: 'spider-man', gem: 'gooty sapphire tarantula' },
  ),

  rankedPrompt(
    'crustacean',
    'Name a crustacean',
    `crab; lobster; shrimp; prawn; crayfish; crawfish|crawdad; hermit crab; king crab; snow crab; dungeness crab; blue crab; stone crab; spider crab; japanese spider crab; fiddler crab; ghost crab; coconut crab; mantis shrimp; pistol shrimp; cleaner shrimp; brine shrimp; krill; copepod; amphipod; isopod; giant isopod; woodlouse|pill bug; barnacle; goose barnacle; acorn barnacle; langoustine; scampi; yabby; marron; mud crab; soft-shell crab; rock crab; decorator crab; arrow crab; yeti crab; porcelain crab; tiger prawn; red crab; christmas island red crab; sand crab; mole crab; blue swimmer crab; mud shrimp; ghost shrimp; tadpole shrimp; fairy shrimp; clam shrimp; seed shrimp; water flea`,
    { gem: 'tadpole shrimp' },
  ),

  rankedPrompt(
    'mollusk',
    'Name a mollusk',
    `snail; slug; clam; oyster; mussel; scallop; squid; octopus; cuttlefish; nautilus; conch; whelk; periwinkle; abalone; limpet; cowrie; cone snail; sea hare; nudibranch; sea slug; giant clam; geoduck; razor clam; cockle; quahog; littleneck clam; soft-shell clam; sea scallop; bay scallop; blue mussel; green mussel; zebra mussel; quagga mussel; freshwater pearl mussel; shipworm; piddock; auger snail; turret shell; murex; argonaut; blue-ringed octopus; mimic octopus; giant pacific octopus; dumbo octopus; vampire squid; colossal squid; giant squid; bobtail squid; florida horse conch; queen conch; fighting conch; spider conch; carrier shell; sundial shell; top shell; turban shell; nerite; ramshorn snail; pond snail; apple snail; mystery snail; assassin snail; terebra; wentletrap; violet snail; sea butterfly; sea angel; monoplacophoran`,
    { gem: 'monoplacophoran' },
  ),

  rankedPrompt(
    'cephalopod',
    'Name a cephalopod',
    `octopus; squid; cuttlefish; nautilus; argonaut; giant squid; colossal squid; vampire squid; blue-ringed octopus; mimic octopus; dumbo octopus; giant pacific octopus; common octopus; coconut octopus; blanket octopus; wonderpus; bobtail squid; hummingbird bobtail squid; firefly squid; reef squid; caribbean reef squid; humboldt squid; market squid; longfin squid; bigfin reef squid; glass squid; ram's horn squid; spirula; chambered nautilus; flapjack octopus; seven-arm octopus; telescope octopus; glass octopus; star-sucker pygmy octopus; lush octopus; muusoctopus; granular octopus; california two-spot octopus; red octopus; east pacific red octopus`,
    { gem: 'star-sucker pygmy octopus' },
  ),

  rankedPrompt(
    'bird-of-prey',
    'Name a bird of prey',
    `eagle; hawk; falcon; owl; vulture; condor; osprey; kite; harrier; buzzard; kestrel; merlin; peregrine falcon; gyrfalcon; hobby; saker falcon; lanner falcon; goshawk; sparrowhawk; cooper's hawk; sharp-shinned hawk; red-tailed hawk; red-shouldered hawk; broad-winged hawk; rough-legged hawk; ferruginous hawk; swainson's hawk; northern harrier; hen harrier; marsh harrier; montagu's harrier; pallid harrier; black kite; red kite; snail kite; swallow-tailed kite; mississippi kite; bald eagle; golden eagle; white-tailed eagle; steller's sea eagle; harpy eagle; philippine eagle; wedge-tailed eagle; martial eagle; crowned eagle; booted eagle; short-toed eagle; eurasian eagle-owl; great horned owl; snowy owl; barn owl; barred owl; screech owl; tawny owl; little owl; burrowing owl; long-eared owl; short-eared owl; saw-whet owl; eurasian sparrowhawk; levant sparrowhawk; shikra; besra; crested goshawk; northern goshawk`,
    { gem: 'besra' },
  ),

  rankedPrompt(
    'flightless-bird',
    'Name a bird that cannot fly',
    `ostrich; emu; kiwi; penguin; cassowary; rhea; dodo; moa; elephant bird; great auk; flightless cormorant; kakapo; takahe; weka; little spotted kiwi; great spotted kiwi; rowi; tokoeka; okarito kiwi; steamer duck; falkland steamer duck; lord howe woodhen; new caledonian rail; guam rail; wake island rail; laysan rail; hawaiian rail; chatham rail; dieffenbach's rail; moho; new zealand wren; stephens island wren; lyall's wren; ascension crake; st helena crake; hawaiian duck; moa-nalo; dwarf cassowary; northern cassowary; southern cassowary; lesser rhea; greater rhea; puna rhea; brown kiwi; southern brown kiwi; north island brown kiwi`,
    { twist: 'chicken', gem: 'stephens island wren' },
  ),

  rankedPrompt(
    'penguin',
    'Name a penguin',
    `emperor penguin; king penguin; gentoo penguin; adelie penguin; chinstrap penguin; macaroni penguin; rockhopper penguin; southern rockhopper; northern rockhopper; eastern rockhopper; fiordland penguin; snares penguin; erect-crested penguin; yellow-eyed penguin; little penguin; blue penguin; fairy penguin; african penguin; magellanic penguin; humboldt penguin; galapagos penguin; jackass penguin; royal penguin; white-flippered penguin`,
    { twist: 'penguin suit', gem: 'white-flippered penguin' },
  ),

  rankedPrompt(
    'farm-animal',
    'Name a farm animal',
    `cow; pig; sheep; chicken; goat; horse; donkey; duck; goose; turkey; rabbit; llama; alpaca; buffalo; ox; mule; yak; camel; guinea fowl; quail; pheasant; pigeon; honey bee; silkworm; water buffalo; zebu; highland cattle; angus cattle; hereford; holstein; jersey cow; suffolk sheep; merino sheep; hampshire pig; berkshire pig; duroc pig; rhode island red; leghorn chicken; plymouth rock; belgian blue; charolais; limousin; simmental; guernsey cow; ayrshire cow; brown swiss; texas longhorn; santa gertrudis; brahman; nelore; murrah buffalo; sahiwal; gir; kankrej; tharparkar; ravi buffalo; nili-ravi`,
    { twist: 'farm dog', gem: 'nili-ravi' },
  ),

  rankedPrompt(
    'endangered-animal',
    'Name an endangered animal',
    `giant panda; tiger; snow leopard; mountain gorilla; orangutan; sumatran orangutan; bornean orangutan; tapanuli orangutan; black rhino; white rhino; javan rhino; sumatran rhino; african elephant; asian elephant; blue whale; vaquita; north atlantic right whale; amur leopard; siberian tiger; south china tiger; sumatran tiger; malayan tiger; indochinese tiger; cheetah; african wild dog; ethiopian wolf; red wolf; mexican wolf; philippine eagle; california condor; kakapo; kiwikiu; hawaiian crow; florida panther; iberian lynx; saola; gharial; leatherback turtle; hawksbill turtle; green turtle; kemp's ridley; olive ridley; hawaiian monk seal; mediterranean monk seal; steller sea lion; dugong; amazon river dolphin; baiji; ganges river dolphin; indus river dolphin; irrawaddy dolphin; finless porpoise; mountain tapir; bactrian camel; przewalski's horse; addax; scimitar-horned oryx; dama gazelle; hirola; saiga antelope`,
    { gem: 'hirola' },
  ),

  rankedPrompt(
    'venomous-animal',
    'Name a venomous animal',
    `snake; cobra; king cobra; black mamba; rattlesnake; viper; adder; taipan; inland taipan; coral snake; sea snake; death adder; tiger snake; brown snake; boomslang; scorpion; deathstalker; black widow; brown recluse; funnel-web spider; brazilian wandering spider; redback spider; sicarius; stonefish; lionfish; pufferfish; box jellyfish; irukandji; portuguese man o' war; blue-ringed octopus; cone snail; geography cone; platypus; slow loris; gila monster; beaded lizard; komodo dragon; cane toad; poison dart frog; golden poison frog; bullet ant; warrior wasp; tarantula hawk; velvet ant; fire ant; harvester ant; honey bee; wasp; hornet; centipede; giant centipede; scorpion fish; weever fish; stingray; lion's mane jellyfish; sea wasp; mojave rattlesnake; mangrove snake; blue krait; banded krait; many-banded krait; malayan pit viper; gaboon viper; puff adder; rhinoceros viper; saw-scaled viper; carpet viper`,
    { gem: 'saw-scaled viper' },
  ),

  rankedPrompt(
    'nocturnal-animal',
    'Name an animal that is active at night',
    `owl; bat; raccoon; possum; opossum; hedgehog; badger; fox; coyote; wolf; leopard; jaguar; tiger; lion; hyena; aardvark; pangolin; armadillo; anteater; sloth; lemur; tarsier; aye-aye; galago; loris; potto; mouse lemur; kiwi; kakapo; nightjar; nighthawk; whip-poor-will; moth; firefly; cricket; katydid; cicada; frog; toad; salamander; axolotl; gecko; snake; rat; mouse; hamster; gerbil; sugar glider; flying squirrel; kinkajou; coati; genet; civet; mongoose; fennec fox; sand cat; serval; caracal; long-eared owl; barn owl; tawny owl; night monkey; dwarf lemur; springhare; jerboa; dormouse`,
    { twist: 'night owl', gem: 'springhare' },
  ),
]
