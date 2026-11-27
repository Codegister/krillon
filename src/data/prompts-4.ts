import type { Prompt } from './types'
import { makePrompt } from './compact'

/**
 * Broad, enumerable categories. These are the prompts where the original's
 * answer bank runs into the hundreds: every country, every element, every
 * common fruit. The compact helper keeps one tier on one line so the lists
 * stay reviewable.
 */
export const PROMPTS_4: Prompt[] = [
  makePrompt('country', 'Name a country', {
    plankton:
      'united states|usa|united states of america|america; united kingdom|uk|great britain|britain; china; india; france; germany; japan; canada; australia; brazil; mexico; italy; spain; russia; south korea|republic of korea',
    tooclever:
      'switzerland; singapore; iceland; luxembourg; monaco; malta; new zealand; ireland; portugal; greece',
    schooler:
      'argentina; chile; colombia; peru; venezuela; ecuador; bolivia; uruguay; paraguay; cuba; jamaica; haiti; dominican republic; guatemala; costa rica; panama; honduras; el salvador; nicaragua; belize; egypt; south africa; nigeria; kenya; ethiopia; morocco; algeria; tunisia; ghana; senegal; tanzania; uganda; zimbabwe; botswana; namibia; mozambique; madagascar; israel; turkey; saudi arabia; united arab emirates|uae; qatar; iran; iraq; pakistan; bangladesh; sri lanka; nepal; thailand; vietnam; malaysia; indonesia; philippines; poland; ukraine; sweden; norway; denmark; finland; austria; belgium; netherlands|holland; czechia|czech republic; hungary; romania; bulgaria; croatia; serbia; slovakia; slovenia',
    rare:
      'afghanistan; syria; lebanon; jordan; yemen; oman; bahrain; kuwait; cyprus; georgia; armenia; azerbaijan; kazakhstan; uzbekistan; turkmenistan; kyrgyzstan; tajikistan; mongolia; laos; cambodia; brunei; myanmar|burma; east timor|timor-leste; palestine; sudan; south sudan; eritrea; djibouti; somalia; rwanda; burundi; democratic republic of the congo|drc|congo kinshasa; republic of the congo|congo brazzaville; central african republic; cameroon; chad; niger; benin; togo; ivory coast|cote d ivoire; liberia; sierra leone; guinea; guinea-bissau; gambia; mali; mauritania; burkina faso; cape verde|cabo verde; sao tome and principe; equatorial guinea; gabon; angola; zambia; malawi; lesotho; eswatini|swaziland; mauritius; seychelles; comoros; north korea|dprk; taiwan',
    deepcut:
      'bahamas; barbados; trinidad and tobago; grenada; saint lucia; saint vincent and the grenadines; antigua and barbuda; saint kitts and nevis; dominica; guyana; suriname; kosovo; montenegro; bosnia and herzegovina; north macedonia|macedonia; albania; estonia; latvia; lithuania; belarus; moldova; andorra; san marino; liechtenstein; vatican city|vatican; maldives; bhutan; papua new guinea; fiji; vanuatu; solomon islands; samoa; tonga; kiribati; palau; micronesia; marshall islands; nauru',
    pearl: 'tuvalu',
  }),

  makePrompt('us-state', 'Name a US state', {
    plankton:
      'california; texas; florida; new york; illinois; pennsylvania; ohio; georgia; michigan; north carolina',
    tooclever: 'alaska; hawaii; colorado; arizona; nevada',
    schooler:
      'washington; oregon; utah; new mexico; montana; idaho; minnesota; wisconsin; iowa; missouri; kansas; nebraska; oklahoma; louisiana; alabama; tennessee; kentucky; indiana; virginia; maryland',
    rare:
      'new jersey; massachusetts; connecticut; south carolina; arkansas; mississippi; west virginia; delaware; maine; new hampshire',
    deepcut: 'vermont; north dakota; south dakota; wyoming',
    pearl: 'rhode island',
  }),

  makePrompt('chemical-element', 'Name a chemical element', {
    plankton:
      'hydrogen|h; helium|he; oxygen|o; carbon|c; nitrogen|n; sodium|na; iron|fe; gold|au; silver|ag; copper|cu; calcium|ca; potassium|k; magnesium|mg; chlorine|cl; sulfur|s|sulphur',
    tooclever:
      'uranium|u; plutonium|pu; mercury|hg; lead|pb; neon|ne; argon|ar; lithium|li; titanium|ti; zinc|zn; nickel|ni',
    schooler:
      'aluminum|al|aluminium; silicon|si; phosphorus|p; iodine|i; bromine|br; fluorine|f; manganese|mn; cobalt|co; chromium|cr; tin|sn; platinum|pt; tungsten|w|wolfram; radon|rn; krypton|kr; xenon|xe; barium|ba; boron|b; arsenic|as; selenium|se; beryllium|be; scandium|sc; vanadium|v; gallium|ga; germanium|ge; rubidium|rb; strontium|sr; zirconium|zr; niobium|nb; molybdenum|mo; cadmium|cd',
    rare:
      'technetium|tc; ruthenium|ru; rhodium|rh; palladium|pd; indium|in; antimony|sb; tellurium|te; cesium|cs|caesium; lanthanum|la; cerium|ce; praseodymium|pr; neodymium|nd; promethium|pm; samarium|sm; europium|eu; gadolinium|gd; terbium|tb; dysprosium|dy; holmium|ho; erbium|er; thulium|tm; ytterbium|yb; lutetium|lu; hafnium|hf; tantalum|ta; rhenium|re; osmium|os; iridium|ir; thallium|tl; bismuth|bi; polonium|po; astatine|at; francium|fr; radium|ra; actinium|ac',
    deepcut:
      'thorium|th; protactinium|pa; neptunium|np; americium|am; curium|cm; berkelium|bk; californium|cf; einsteinium|es; fermium|fm; mendelevium|md; nobelium|no; lawrencium|lr; rutherfordium|rf; dubnium|db; seaborgium|sg; bohrium|bh; hassium|hs; meitnerium|mt; darmstadtium|ds; roentgenium|rg; copernicium|cn; nihonium|nh; flerovium|fl; moscovium|mc; livermorium|lv; tennessine|ts; yttrium|y',
    pearl: 'oganesson|og',
  }),

  makePrompt('fruit', 'Name a fruit', {
    plankton: 'apple; banana; orange; strawberry; grape; watermelon; pineapple; mango; peach; pear',
    tooclever: 'tomato; avocado; coconut; olive; cucumber; pumpkin; bell pepper; eggplant|aubergine',
    schooler:
      'blueberry; raspberry; blackberry; cherry; plum; apricot; nectarine; grapefruit; kiwi; papaya; guava; passionfruit|passion fruit; dragonfruit|dragon fruit; lychee; cantaloupe; honeydew; cranberry; gooseberry; currant; boysenberry; mulberry; persimmon; quince; starfruit|star fruit; plantain',
    rare:
      'rambutan; durian; jackfruit; mangosteen; longan; salak; sapodilla; cherimoya; soursop; sweetsop; breadfruit; star apple; tamarind; loquat; kumquat; yuzu; bergamot; pomelo; blood orange; clementine; tangerine; mandarin; kiwano; feijoa; acai|acai berry',
    deepcut:
      'jujube; sapote; mamey sapote; canistel; lucuma; cupuacu; camu camu; jabuticaba; pitanga; acerola; guarana; marula; baobab fruit; monk fruit; haskap; cloudberry; lingonberry; sea buckthorn; aronia; salal berry',
    pearl: 'miracle fruit',
  }),

  makePrompt('vegetable', 'Name a vegetable', {
    plankton: 'carrot; potato; onion; lettuce; broccoli; cucumber; cabbage; spinach; peas; corn',
    tooclever: 'tomato; avocado; pumpkin; zucchini|courgette; eggplant|aubergine; bell pepper; okra; artichoke',
    schooler:
      'cauliflower; brussels sprouts|brussel sprouts; asparagus; celery; radish; beet|beetroot; turnip; parsnip; sweet potato; squash; green beans; kale; collard greens; swiss chard|chard; leek; scallion|spring onion; shallot; garlic; ginger; fennel; kohlrabi; rutabaga',
    rare:
      'bok choy; watercress; arugula|rocket; endive; radicchio; celeriac; jerusalem artichoke; salsify; burdock; lotus root; bamboo shoot; water chestnut; taro; yam; cassava|yuca|manioc; plantain; bitter melon|bitter gourd; chayote|choko; jicama|yam bean; daikon|daikon radish',
    deepcut:
      'napa cabbage|chinese cabbage; mustard greens; broccolini; romanesco; purple carrot; rainbow chard; oca; ulluco; mashua; yacon; samphire; sea kale; fiddlehead fern|fiddleheads; ramps|wild leek; nopales',
    pearl: 'crosne',
  }),
]
