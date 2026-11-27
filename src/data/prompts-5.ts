import type { Prompt } from './types'
import { makePrompt } from './compact'

/** Animals, birds, sea life, flowers, and the cities people actually name. */
export const PROMPTS_5: Prompt[] = [
  makePrompt('animal', 'Name an animal', {
    plankton: 'dog; cat; horse; cow; pig; sheep; chicken; elephant; lion; tiger',
    tooclever: 'human; dolphin; whale; penguin; panda; koala; sloth; platypus',
    schooler:
      'bear; wolf; fox; deer; rabbit; mouse; rat; squirrel; monkey; gorilla; chimpanzee|chimp; giraffe; zebra; hippo|hippopotamus; rhino|rhinoceros; kangaroo; camel; llama; goat; donkey; duck; goose; owl; eagle; shark',
    rare:
      'octopus; crocodile; snake; frog; turtle; cheetah; leopard; jaguar; panther; lynx; hyena; jackal; coyote; bison; buffalo; moose; elk; antelope; gazelle; otter; badger; beaver; raccoon; skunk; porcupine; hedgehog; seal; sea lion|sealion; walrus; manatee',
    deepcut:
      'dugong; armadillo; anteater; pangolin; lemur; baboon; orangutan|orangutang; gibbon; mandrill; tapir; okapi; polar bear; grizzly bear|grizzly; axolotl; tarsier; aye-aye; kinkajou; coati; quokka; numbat; bilby; bobcat; wildebeest; warthog; meerkat',
    pearl: 'saiga',
  }),

  makePrompt('bird', 'Name a bird', {
    plankton: 'chicken; duck; goose; turkey; pigeon; parrot; eagle; owl; penguin; flamingo',
    tooclever: 'ostrich; emu; kiwi; dodo; peacock; roadrunner|road runner',
    schooler:
      'hawk; falcon; crow; raven; magpie; sparrow; robin; blue jay|bluejay; cardinal; seagull|sea gull; pelican; swan; heron; stork; woodpecker; hummingbird; toucan; macaw; cockatoo; budgie|budgerigar; canary; finch; dove',
    rare:
      'albatross; puffin; cormorant; osprey; kestrel; vulture; condor; kookaburra; lyrebird|lyre bird; bird of paradise; hoopoe; kingfisher; quail; pheasant; partridge; grouse; ptarmigan; sandpiper; plover; curlew; avocet; ibis',
    deepcut:
      'spoonbill; crane; egret; bittern; shoebill|shoebill stork; hoatzin; kea; takahe; weka; cassowary; secretarybird|secretary bird; harpy eagle; philippine eagle|monkey-eating eagle; resplendent quetzal|quetzal; umbrella bird; cock-of-the-rock; bowerbird; frigatebird|frigate bird; tropicbird; booby; anhinga; jabiru; marabou',
    pearl: 'kakapo',
  }),

  makePrompt('ocean-animal', 'Name an animal that lives in the ocean', {
    plankton: 'shark; dolphin; whale; octopus; squid; crab; lobster; shrimp; jellyfish; sea turtle|turtle',
    tooclever: 'orca|killer whale; great white shark|great white; blue whale; giant squid; anglerfish; colossal squid',
    schooler:
      'seal; sea lion|sealion; walrus; manatee; dugong; sea otter|otter; starfish|sea star; sea urchin; sea cucumber; coral; clownfish|clown fish; salmon; tuna; cod; eel; stingray|sting ray; manta ray|manta; seahorse|sea horse; swordfish|sword fish; marlin; barracuda; herring',
    rare:
      'sardine; anchovy; halibut; flounder; narwhal; beluga|beluga whale; sperm whale; humpback whale|humpback; minke whale; pilot whale; right whale; bowhead whale; porpoise; hammerhead shark|hammerhead; whale shark; tiger shark; bull shark; nurse shark; goblin shark; sawfish|saw fish',
    deepcut:
      'lionfish; stonefish; coelacanth; lungfish; hagfish; lamprey; nautilus|chambered nautilus; cuttlefish; horseshoe crab; krill; vampire squid; giant isopod; yeti crab; mimic octopus; blanket octopus; blue-ringed octopus; mantis shrimp; pistol shrimp; frilled shark; megamouth shark; cookiecutter shark; oarfish; viperfish; fangtooth; gulper eel; blobfish; snailfish; barreleye; hatchetfish; lanternfish; dragonfish; leafy seadragon; weedy seadragon; frogfish; sarcastic fringehead; cusk eel; sea robin; stargazer; cutlassfish; wrymouth; sea anemone; nudibranch|sea slug',
    pearl: 'dumbo octopus',
  }),

  makePrompt('flower', 'Name a flower', {
    plankton: 'rose; tulip; daisy; sunflower; lily; orchid; carnation; dandelion; lavender; poppy',
    tooclever: 'rafflesia|corpse flower; ghost orchid; chocolate cosmos; black bat flower',
    schooler:
      'violet; pansy; peony; hydrangea; azalea; rhododendron; camellia; magnolia; jasmine; lilac; honeysuckle; wisteria; geranium; marigold; chrysanthemum; aster; zinnia; begonia',
    rare:
      'freesia; iris; crocus; hyacinth; daffodil; narcissus; snowdrop; bluebell; foxglove; snapdragon; delphinium; larkspur; columbine; poinsettia; protea; banksia; waratah; kangaroo paw; bird of paradise; heliconia',
    deepcut:
      'ginger lily; canna; gladiolus; ranunculus; anemone; cyclamen; fritillaria; allium; scilla; nerine; agapanthus; alstroemeria; lisianthus; stock; sweet pea; nigella|love-in-a-mist; cosmos; coreopsis; gaillardia; echinacea|coneflower; rudbeckia; kadupul|queen of the night; juliet rose; parrot\'s beak; flame lily|gloriosa; dove orchid; monkey orchid; bee orchid; lady\'s slipper|slipper orchid; jade vine; bleeding heart; obedient plant',
    pearl: 'middlemist red|middlemist camellia',
  }),

  makePrompt('us-city', 'Name a city in the United States', {
    plankton:
      'new york city|nyc; los angeles|la; chicago; houston; phoenix; philadelphia; san antonio; san diego; dallas; san jose',
    tooclever:
      'austin; seattle; denver; boston; miami; nashville; portland; minneapolis; new orleans; las vegas',
    schooler:
      'san francisco; detroit; atlanta; washington dc|washington; baltimore; cleveland; pittsburgh; st louis|saint louis; kansas city; indianapolis; columbus; milwaukee; sacramento; charlotte; raleigh; orlando; tampa; jacksonville; memphis; louisville',
    rare:
      'salt lake city; albuquerque; tucson; omaha; des moines; oklahoma city; tulsa; wichita; little rock; baton rouge; birmingham; richmond; buffalo; rochester; hartford; providence; new haven; boise; spokane; fresno; bakersfield; anaheim; long beach; oakland; berkeley',
    deepcut:
      'bismarck; cheyenne; helena; juneau; montpelier; concord; augusta; annapolis; dover; harrisburg; trenton; springfield; jefferson city; carson city; santa fe; salem; olympia; lansing; madison; st paul|saint paul; tallahassee',
    pearl: 'truth or consequences',
  }),
]
