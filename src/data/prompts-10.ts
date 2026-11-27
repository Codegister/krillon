import type { Prompt } from './types'
import { rankedPrompt } from './compact'

/**
 * Food and drink. Every list carries the supermarket staples at the front and
 * the regional, historical and downright odd answers at the back, because a
 * player who knows a real answer should never be told it does not exist.
 */
export const PROMPTS_10: Prompt[] = [
  rankedPrompt(
    'nut',
    'Name a nut',
    `almond; peanut; cashew; walnut; pecan; pistachio; hazelnut; macadamia; brazil nut; pine nut; chestnut; coconut; acorn; kola nut; betel nut; candlenut; hickory; butternut; beechnut; filbert; tiger nut; marcona almond; pili nut; mongongo; nangai; canarium; sapucaia; paradise nut; chufa; breadnut; water chestnut; ginkgo nut`,
    { twist: 'nutmeg', gem: 'nangai' },
  ),

  rankedPrompt(
    'berry',
    'Name a berry',
    `strawberry; blueberry; raspberry; blackberry; cranberry; gooseberry; currant; boysenberry; mulberry; elderberry; lingonberry; cloudberry; huckleberry; salmonberry; thimbleberry; dewberry; loganberry; tayberry; jostaberry; redcurrant; blackcurrant; white currant; bilberry; bearberry; sea buckthorn; aronia; honeyberry; haskap; goji; acai; maqui; wolfberry; barberry; snowberry; beautyberry; wintergreen; partridgeberry`,
    { gem: 'partridgeberry' },
  ),

  rankedPrompt(
    'citrus',
    'Name a citrus fruit',
    `orange; lemon; lime; grapefruit; tangerine; mandarin; clementine; satsuma; kumquat; pomelo; yuzu; bergamot; blood orange; navel orange; valencia orange; seville orange; cara cara orange; finger lime; makrut lime; kaffir lime; persian lime; key lime; meyer lemon; eureka lemon; lisbon lemon; buddha's hand; citron; etrog; tangelo; tangor; oroblanco; sweetie; ugli fruit; calamansi; sudachi; kabosu; hassaku; iyokan; dekopon; sumo citrus`,
    { gem: 'iyokan' },
  ),

  rankedPrompt(
    'tropical-fruit',
    'Name a tropical fruit',
    `banana; pineapple; mango; papaya; coconut; guava; passionfruit; dragonfruit|pitaya; lychee; rambutan; durian; jackfruit; mangosteen; longan; salak; sapodilla; cherimoya; soursop; sweetsop; breadfruit; star apple; tamarind; loquat; plantain; acai; cupuacu; camu camu; jabuticaba; pitanga; acerola; guarana; marula; baobab fruit; monk fruit; sugar apple; custard apple; atemoya; ilama; mamey sapote; canistel; lucuma`,
    { twist: 'tomato', gem: 'ilama' },
  ),

  rankedPrompt(
    'mushroom',
    'Name a mushroom',
    `button mushroom; cremini; portobello; shiitake; oyster mushroom; enoki; shimeji; maitake; chanterelle; morel; truffle; porcini; king bolete; agaricus; lion's mane; reishi; turkey tail; wood ear; cloud ear; straw mushroom; matsutake; hedgehog mushroom; chicken of the woods; hen of the woods; cauliflower mushroom; candy cap; lobster mushroom; black trumpet; fairy ring mushroom; fly agaric; death cap; destroying angel; liberty cap; psilocybe; puffball; giant puffball; stinkhorn; ink cap; shaggy mane; snow fungus; cordyceps; caterpillar fungus; white truffle; black truffle`,
    { twist: 'mushroom cloud', gem: 'caterpillar fungus' },
  ),

  rankedPrompt(
    'herb',
    'Name an herb',
    `basil; parsley; cilantro|coriander; mint; rosemary; thyme; sage; oregano; dill; chives; tarragon; bay leaf; marjoram; savory; lemongrass; lemon balm; lemon verbena; fennel; chervil; lovage; sorrel; watercress; arugula; borage; chamomile; lavender; hyssop; catnip; stevia; epazote; culantro; shiso; perilla; vietnamese mint; thai basil; holy basil; curry leaf; pandan; fenugreek`,
    { gem: 'culantro' },
  ),

  rankedPrompt(
    'spice',
    'Name a spice',
    `pepper; salt; cinnamon; cumin; coriander; turmeric; paprika; chili powder; cayenne; nutmeg; cloves; cardamom; ginger; garlic powder; onion powder; mustard seed; fennel seed; anise; star anise; saffron; sumac; za'atar; harissa; ras el hanout; garam masala; curry powder; five-spice; allspice; juniper; caraway; celery seed; poppy seed; sesame seed; vanilla; mace; fenugreek; asafoetida; galangal; horseradish; wasabi`,
    { twist: 'spice girl', gem: 'asafoetida' },
  ),

  rankedPrompt(
    'grain',
    'Name a grain',
    `wheat; rice; corn|maize; barley; oats; rye; millet; sorghum; quinoa; buckwheat; amaranth; teff; fonio; spelt; farro; emmer; einkorn; kamut; triticale; durum; basmati; jasmine rice; arborio; sushi rice; wild rice; brown rice; white rice; black rice; red rice; sticky rice; glutinous rice; freekeh`,
    { twist: 'grain of sand', gem: 'fonio' },
  ),

  rankedPrompt(
    'legume',
    'Name a legume',
    `bean; lentil; pea; chickpea|garbanzo; soybean; peanut; black bean; kidney bean; pinto bean; navy bean; cannellini; fava bean; lima bean; mung bean; adzuki; edamame; lupin; split pea; black-eyed pea; pigeon pea; cowpea; runner bean; haricot; borlotti; flageolet; black turtle bean; tepary bean; moth bean; bambara groundnut; winged bean; lablab; jack bean; sword bean; velvet bean`,
    { gem: 'bambara groundnut' },
  ),

  rankedPrompt(
    'root-vegetable',
    'Name a root vegetable',
    `carrot; potato; sweet potato; onion; garlic; turnip; parsnip; beet|beetroot; radish; rutabaga; celeriac; kohlrabi; daikon; yam; cassava|yuca; taro; ginger; turmeric; horseradish; jicama; salsify; burdock; lotus root; arrowroot; jerusalem artichoke; oca; ulluco; mashua; yacon; skirret; parsley root; Hamburg parsley`,
    { twist: 'root beer', gem: 'skirret' },
  ),

  rankedPrompt(
    'leafy-green',
    'Name a leafy green',
    `spinach; lettuce; kale; arugula|rocket; chard; collard greens; mustard greens; bok choy; cabbage; romaine; iceberg; butter lettuce; red leaf lettuce; green leaf lettuce; endive; radicchio; watercress; purslane; mizuna; tatsoi; komatsuna; chrysanthemum greens; amaranth greens; beet greens; turnip greens; dandelion greens; nettle; sorrel; lamb's quarters; orach; samphire; sea kale; fiddlehead ferns; pea shoots; sunflower shoots; microgreens`,
    { gem: 'orach' },
  ),

  rankedPrompt(
    'bread',
    'Name a type of bread',
    `white bread; whole wheat; sourdough; rye; pumpernickel; baguette; ciabatta; focaccia; brioche; challah; naan; pita; tortilla; lavash; injera; arepa; cornbread; soda bread; banana bread; zucchini bread; pumpkin bread; multigrain; spelt bread; potato bread; milk bread; shokupan; bagel; bialy; english muffin; crumpet; matzo; crispbread; flatbread; roti; chapati; paratha; puri; bhatura; kulcha`,
    { twist: 'dough', gem: 'bialy' },
  ),

  rankedPrompt(
    'pastry',
    'Name a pastry',
    `croissant; danish; puff pastry; filo|phyllo; choux; shortcrust; tart; eclair; cream puff; profiterole; mille-feuille; napoleon; pain au chocolat; pain aux raisins; almond croissant; cinnamon roll; sticky bun; bear claw; turnover; strudel; baklava; kataifi; cannoli; sfogliatella; zeppole; churro; empanada; samosa; spanakopita; borek; burek; banitsa; khachapuri; pirozhki; cornish pasty; sausage roll; vol-au-vent`,
    { twist: 'pastry chef', gem: 'kataifi' },
  ),

  rankedPrompt(
    'cake',
    'Name a cake',
    `chocolate cake; vanilla cake; red velvet; carrot cake; cheesecake; pound cake; sponge cake; angel food cake; devil's food; black forest; tres leches; tiramisu; opera cake; sachertorte; bundt cake; coffee cake; fruitcake; gingerbread; lemon cake; coconut cake; banana cake; hummingbird cake; german chocolate cake; italian cream cake; pineapple upside-down cake; lava cake; flourless chocolate cake; basque cheesecake; japanese cheesecake; new york cheesecake; ice cream cake; birthday cake; wedding cake; cupcake`,
    { twist: 'cakewalk', gem: 'sacripantina' },
  ),

  rankedPrompt(
    'cookie',
    'Name a cookie',
    `chocolate chip; oatmeal raisin; sugar cookie; peanut butter; snickerdoodle; gingerbread; shortbread; macaroon; macaron; biscotti; fortune cookie; oreo; chocolate sandwich cookie; fig newton; thin mint; samoa; tagalong; do-si-do; trefoil; lemon cooler; peanut butter patty; thanks-a-lot; butter cookie; spritz; thumbprint; linzer cookie; rugelach; hamantaschen; kolache; krumkake; pizzelle; stroopwafel; speculoos; anise cookie; pfeffernusse; lebkuchen; springerle; black and white cookie; whoopie pie`,
    { twist: 'internet cookie', gem: 'krumkake' },
  ),

  rankedPrompt(
    'pie',
    'Name a pie',
    `apple pie; pumpkin pie; pecan pie; key lime pie; lemon meringue; cherry pie; blueberry pie; peach pie; rhubarb pie; strawberry rhubarb; mince pie; shepherd's pie; cottage pie; chicken pot pie; steak and kidney pie; meat pie; pork pie; tourtiere; quiche; banoffee pie; butterscotch pie; chocolate cream pie; coconut cream pie; banana cream pie; chess pie; shoofly pie; derby pie; sweet potato pie; mud pie; grasshopper pie`,
    { twist: 'pie chart', gem: 'shoofly pie' },
  ),

  rankedPrompt(
    'candy',
    'Name a candy',
    `chocolate bar; gummy bear; lollipop; candy cane; caramel; toffee; fudge; nougat; marzipan; licorice; jelly bean; sour patch kids; skittles; m&m's|mms; snickers; twix; kit kat; reese's; hershey's; milky way; three musketeers; butterfinger; baby ruth; almond joy; mounds; york peppermint patty; andes; after eight; toblerone; lindt; kinder bueno; ferrero rocher; raffaello; bounty; galaxy; cadbury dairy milk; flake; crunchie; wispa; maltesers`,
    { twist: 'eye candy', gem: 'after eight' },
  ),

  rankedPrompt(
    'chocolate-bar',
    'Name a chocolate bar',
    `snickers; twix; kit kat; reese's; hershey's; milky way; three musketeers; butterfinger; baby ruth; almond joy; mounds; york peppermint patty; toblerone; kinder bueno; ferrero rocher; bounty; galaxy; cadbury dairy milk; flake; crunchie; wispa; maltesers; aero; coffee crisp; big turk; oh henry; mr big; caramilk; crispy crunch; wonderbar; zero bar; payday; nutrageous; fast break; take 5; whatchamacallit; 100 grand`,
    { gem: 'wonderbar' },
  ),

  rankedPrompt(
    'ice-cream-flavor',
    'Name an ice cream flavor',
    `vanilla; chocolate; strawberry; mint chocolate chip; cookies and cream; rocky road; butter pecan; coffee; caramel; pistachio; peach; cherry; blueberry; raspberry; mango; lemon; coconut; banana; cotton candy; bubblegum; birthday cake; cake batter; cookie dough; salted caramel; chocolate chip; fudge brownie; moose tracks; pralines and cream; rum raisin; eggnog; green tea|matcha; black sesame; red bean; ube; taro; lychee; durian`,
    { gem: 'black sesame' },
  ),

  rankedPrompt(
    'soda',
    'Name a soda',
    `coca-cola|coke; pepsi; sprite; 7up; dr pepper; mountain dew; fanta; schweppes; ginger ale; root beer; cream soda; sarsaparilla; birch beer; cola; orange soda; grape soda; cherry soda; lime soda; club soda; tonic water; sparkling water; seltzer; la croix; perrier; san pellegrino; jarritos; irn-bru; vimto; dandelion and burdock; tizer; rubicon; faygo; moxie; cheerwine; ale-8-one; big red; sun drop; squirt; fresca; tab; surge`,
    { gem: 'moxie' },
  ),

  rankedPrompt(
    'soup',
    'Name a soup',
    `chicken noodle; tomato; minestrone; clam chowder; french onion; potato leek; broccoli cheddar; mushroom; vegetable; beef barley; lentil; split pea; black bean; tortilla; gazpacho; borscht; pho; ramen; miso; tom yum; tom kha; laksa; hot and sour; egg drop; wonton; congee; gumbo; bouillabaisse; cioppino; bisque; vichyssoise; avgolemono; ribollita; pasta e fagioli; wedding soup; scotch broth; cock-a-leekie`,
    { gem: 'cock-a-leekie' },
  ),

  rankedPrompt(
    'salad',
    'Name a salad',
    `caesar; garden; greek; waldorf; cobb; nicoise; chef salad; caprese; potato salad; macaroni salad; coleslaw; egg salad; tuna salad; chicken salad; fruit salad; ambrosia; three-bean; quinoa; kale; spinach; beet; arugula; farro; panzanella; tabbouleh; fattoush; wedge salad; asian slaw; soba salad`,
    { twist: 'salad days', gem: 'panzanella' },
  ),

  rankedPrompt(
    'dumpling',
    'Name a dumpling',
    `pierogi; gyoza; potsticker; jiaozi; wonton; shumai; har gow; baozi; char siu bao; xiaolongbao; dim sum; momo; mandu; pelmeni; varenyky; khinkali; manti; samosa; empanada; tamale; ravioli; tortellini; agnolotti; cappelletti; kreplach; matzah ball; knish; kluski; kopytka; gnocchi; spätzle|spaetzle; nokedli; uszka; kolduny; chebureki; chuchvara`,
    { gem: 'chuchvara' },
  ),

  rankedPrompt(
    'noodle',
    'Name a noodle',
    `ramen; udon; soba; rice noodle; vermicelli; glass noodle; egg noodle; wheat noodle; buckwheat noodle; somen; hiyamugi; instant noodle; cup noodle; linguine; spaghetti; fettuccine; tagliatelle; pappardelle; bucatini; ziti; penne; fusilli; farfalle; orzo; lasagna; pad thai; rice vermicelli; cellophane noodle; bean thread; konjac noodle; shirataki; kelp noodle`,
    { twist: 'pool noodle', gem: 'shirataki' },
  ),

  rankedPrompt(
    'breakfast-food',
    'Name a breakfast food',
    `pancakes; waffles; eggs; bacon; sausage; toast; cereal; oatmeal; grits; hash browns; omelette; scrambled eggs; fried eggs; poached eggs; eggs benedict; french toast; bagel; croissant; muffin; donut; cinnamon roll; yogurt; granola; smoothie; orange juice; coffee; tea; milk; biscuits and gravy; breakfast burrito; breakfast sandwich; avocado toast; shakshuka; huevos rancheros; chilaquiles; congee; idli; dosa; upma`,
    { gem: 'upma' },
  ),

  rankedPrompt(
    'condiment',
    'Name a condiment',
    `ketchup; mustard; mayonnaise; relish; hot sauce; soy sauce; vinegar; barbecue sauce; ranch; sriracha; tabasco; worcestershire sauce; a1 sauce; steak sauce; tartar sauce; horseradish; wasabi; salsa; guacamole; hummus; tzatziki; pesto; aioli; remoulade; chutney; mint sauce; apple sauce; cranberry sauce; gravy; honey mustard; thousand island; blue cheese dressing; french dressing; italian dressing; balsamic vinegar; malt vinegar; fish sauce; oyster sauce; hoisin sauce; teriyaki sauce`,
    { twist: 'condiment packet', gem: 'remoulade' },
  ),

  rankedPrompt(
    'kitchen-utensil',
    'Name a kitchen utensil',
    `spoon; fork; knife; spatula; whisk; ladle; tongs; peeler; grater; colander; strainer; sieve; measuring cup; measuring spoon; mixing bowl; cutting board; rolling pin; wooden spoon; slotted spoon; serving spoon; soup ladle; potato masher; garlic press; can opener; bottle opener; corkscrew; bottle brush; pastry brush; basting brush; scissors; kitchen shears; timer; thermometer; scale; mortar and pestle; mezzaluna; mandoline; zester; microplane; reamer; juicer; apple corer; melon baller; cherry pitter; olive stoner; trussing needle; fish slice; skimmer; spider; chinois; bench scraper; dough scraper`,
    { twist: 'spork', gem: 'chinois' },
  ),

  rankedPrompt(
    'kitchen-appliance',
    'Name a kitchen appliance',
    `refrigerator; freezer; oven; stove; microwave; dishwasher; toaster; toaster oven; blender; food processor; mixer; stand mixer; hand mixer; coffee maker; espresso machine; kettle; electric kettle; rice cooker; slow cooker; pressure cooker; instant pot; air fryer; deep fryer; griddle; waffle maker; panini press; sandwich maker; juicer; ice cream maker; bread maker; yogurt maker; sous vide; dehydrator; vacuum sealer; soda maker; popcorn maker; cotton candy maker`,
    { gem: 'cotton candy maker' },
  ),
]
