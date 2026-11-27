import type { Prompt } from './types'
import { rankedPrompt } from './compact'

/** Geography: the finite lists (countries by continent, island nations) plus
 * the physical features people can actually name. */
export const PROMPTS_11: Prompt[] = [
  rankedPrompt(
    'european-country',
    'Name a country in Europe',
    `france; germany; italy; spain; united kingdom|uk; portugal; netherlands|holland; belgium; switzerland; austria; sweden; norway; denmark; finland; ireland; poland; greece; czechia|czech republic; hungary; romania; bulgaria; croatia; serbia; slovakia; slovenia; ukraine; belarus; lithuania; latvia; estonia; iceland; luxembourg; malta; cyprus; albania; bosnia and herzegovina; montenegro; north macedonia|macedonia; kosovo; moldova; andorra; monaco; san marino; liechtenstein; vatican city|vatican; russia`,
    { gem: 'vatican city' },
  ),

  rankedPrompt(
    'african-country',
    'Name a country in Africa',
    `egypt; south africa; nigeria; kenya; morocco; ethiopia; ghana; tanzania; algeria; tunisia; libya; sudan; south sudan; uganda; rwanda; burundi; somalia; djibouti; eritrea; senegal; gambia; guinea; guinea-bissau; sierra leone; liberia; ivory coast|cote d ivoire; mali; burkina faso; niger; chad; cameroon; central african republic; gabon; congo; democratic republic of the congo|drc; equatorial guinea; sao tome and principe; angola; zambia; zimbabwe; malawi; mozambique; madagascar; mauritius; seychelles; comoros; botswana; namibia; lesotho; eswatini|swaziland; mauritania; cape verde|cabo verde`,
    { gem: 'sao tome and principe' },
  ),

  rankedPrompt(
    'asian-country',
    'Name a country in Asia',
    `china; india; japan; south korea; north korea; indonesia; philippines; vietnam; thailand; malaysia; singapore; pakistan; bangladesh; sri lanka; nepal; bhutan; myanmar|burma; cambodia; laos; mongolia; kazakhstan; uzbekistan; turkmenistan; kyrgyzstan; tajikistan; afghanistan; iran; iraq; syria; lebanon; israel; palestine; jordan; saudi arabia; united arab emirates|uae; qatar; bahrain; kuwait; oman; yemen; turkey; georgia; armenia; azerbaijan; cyprus; maldives; brunei; east timor|timor-leste; taiwan`,
    { gem: 'brunei' },
  ),

  rankedPrompt(
    'south-american-country',
    'Name a country in South America',
    `brazil; argentina; colombia; peru; chile; venezuela; ecuador; bolivia; uruguay; paraguay; guyana; suriname`,
    { gem: 'suriname' },
  ),

  rankedPrompt(
    'north-american-country',
    'Name a country in North or Central America or the Caribbean',
    `united states|usa; canada; mexico; cuba; jamaica; haiti; dominican republic; guatemala; belize; honduras; el salvador; nicaragua; costa rica; panama; bahamas; barbados; trinidad and tobago; grenada; saint lucia; saint vincent and the grenadines; antigua and barbuda; saint kitts and nevis; dominica`,
    { gem: 'saint vincent and the grenadines' },
  ),

  rankedPrompt(
    'oceania-country',
    'Name a country in Oceania',
    `australia; new zealand; papua new guinea; fiji; solomon islands; vanuatu; samoa; tonga; kiribati; tuvalu; nauru; palau; micronesia; marshall islands`,
    { gem: 'nauru' },
  ),

  rankedPrompt(
    'island-country',
    'Name an island country',
    `japan; united kingdom|uk; indonesia; philippines; new zealand; ireland; iceland; cuba; jamaica; haiti; dominican republic; madagascar; sri lanka; taiwan; singapore; malta; cyprus; bahrain; maldives; mauritius; seychelles; comoros; cape verde|cabo verde; sao tome and principe; trinidad and tobago; bahamas; barbados; grenada; saint lucia; dominica; antigua and barbuda; saint kitts and nevis; saint vincent and the grenadines; fiji; solomon islands; vanuatu; samoa; tonga; kiribati; tuvalu; nauru; palau; micronesia; marshall islands; papua new guinea; east timor|timor-leste`,
    { gem: 'tuvalu' },
  ),

  rankedPrompt(
    'landlocked-country',
    'Name a landlocked country',
    `switzerland; austria; hungary; czechia|czech republic; slovakia; luxembourg; liechtenstein; andorra; san marino; vatican city|vatican; kosovo; serbia; north macedonia|macedonia; moldova; belarus; armenia; azerbaijan; kazakhstan; uzbekistan; turkmenistan; kyrgyzstan; tajikistan; afghanistan; nepal; bhutan; mongolia; laos; bolivia; paraguay; ethiopia; uganda; rwanda; burundi; south sudan; central african republic; chad; niger; mali; burkina faso; eSwatini|swaziland; lesotho; malawi; zambia; zimbabwe; botswana`,
    { gem: 'lesotho' },
  ),

  rankedPrompt(
    'sea',
    'Name a sea',
    `mediterranean sea; caribbean sea; red sea; black sea; caspian sea; arabian sea; south china sea; east china sea; yellow sea; sea of japan; bering sea; baltic sea; north sea; irish sea; celtic sea; aegean sea; adriatic sea; ionian sea; tyrrhenian sea; ligurian sea; sea of marmara; dead sea; sea of galilee; aral sea; coral sea; tasman sea; timor sea; arafura sea; andaman sea; java sea; banda sea; celebes sea; sulu sea; philippine sea; sea of okhotsk; white sea; barents sea; kara sea; laptev sea; chukchi sea; beaufort sea; ross sea; weddell sea; scotia sea; labrador sea; greenland sea; norwegian sea; sargasso sea; sea of azov; salton sea`,
    { gem: 'salton sea' },
  ),

  rankedPrompt(
    'lake',
    'Name a lake',
    `lake superior; lake michigan; lake huron; lake erie; lake ontario; lake baikal; lake victoria; lake tanganyika; lake malawi; great bear lake; great slave lake; lake winnipeg; lake athabasca; lake titicaca; lake maracaibo; lake geneva; lake constance; lake como; lake garda; lake maggiore; lake balaton; lake ohrid; lake prespa; lake van; lake urmia; lake sevan; lake issyk-kul; lake balkhash; lake ladoga; lake onega; lake peipus; lake vänern; lake vättern; lake mälaren; lake saimaa; lake inari; lake tahoe; crater lake; yellowstone lake; great salt lake; mono lake; pyramid lake; lake nasser; lake kariba; lake volta`,
    { gem: 'lake prespa' },
  ),

  rankedPrompt(
    'mountain-range',
    'Name a mountain range',
    `himalayas; andes; rockies|rocky mountains; alps; pyrenees; urals; caucasus; carpathians; balkans; apennines; atlas mountains; drakensberg; rwenzori; ethiopian highlands; zagros; hindu kush; karakoram; pamirs; tian shan; altai; sayan; kunlun; qinling; western ghats; eastern ghats; aravalli; vindhya; satpura; nilgiri; hengduan; sierra nevada; cascade range; coast mountains; brooks range; alaska range; wrangell mountains; saint elias mountains; appalachians; blue ridge mountains; great smoky mountains; ozarks; ouachita mountains; black hills; bitterroot range; wind river range; teton range; wasatch range; uinta mountains; san juan mountains; sangre de cristo; guadalupe mountains; sierra madre; brazilian highlands; guiana highlands; great dividing range; flinders ranges; snowy mountains; southern alps; scandinavian mountains; dinaric alps; julian alps; tatra mountains; sudetes; ore mountains; harz; black forest; vosges; jura mountains; massif central; cantabrian mountains; sistema central; sierra morena; baetic system; iberian system; pennines; snowdonia; grampians; scottish highlands; lake district`,
    { gem: 'ouachita mountains' },
  ),

  rankedPrompt(
    'desert',
    'Name a desert',
    `sahara; arabian desert; gobi; kalahari; namib; atacama; mojave; sonoran; chihuahuan; great victoria desert; great sandy desert; simpson desert; tanami desert; gibson desert; patagonian desert; sechura desert; monte desert; thar desert; dasht-e kavir; dasht-e lut; karakum; kyzylkum; taklamakan; gurbantunggut; badain jaran; tengger desert; registan desert; negev; sinai desert; rub al khali; nubian desert; bayuda desert; danakil desert; chalbi desert; ogaden; somali desert; antarctic desert; arctic desert`,
    { gem: 'bayuda desert' },
  ),

  rankedPrompt(
    'volcano',
    'Name a volcano',
    `mount vesuvius|vesuvius; mount etna|etna; stromboli; krakatoa; mount st helens; mount fuji|fuji; kilimanjaro; eyjafjallajokull; mauna loa; kilauea; popocatepetl; cotopaxi; chimborazo; mount pinatubo|pinatubo; mount tambora|tambora; mount merapi|merapi; mount semeru|semeru; mount agung|agung; mount batur|batur; mount rinjani|rinjani; taal; mayon; sakurajima; mount aso|aso; mount unzen|unzen; mount erebus|erebus; deception island; santorini; nisyros; vulcano; campi flegrei; yellowstone; long valley caldera; lake taupo; mount ruapehu|ruapehu; mount ngauruhoe|ngauruhoe; mount tongariro|tongariro; white island; ambrym; mount yasur|yasur; piton de la fournaise; mount teide|teide; cumbre vieja; hekla; katla; grimsvotn; bardarbunga; askja; laki`,
    { gem: 'laki' },
  ),

  rankedPrompt(
    'waterfall',
    'Name a waterfall',
    `niagara falls; victoria falls; iguazu falls; angel falls; yosemite falls; kaieteur falls; boyoma falls; khone falls; detian falls; ban gioc falls; huangguoshu falls; jog falls; dudhsagar falls; kunchikal falls; nohkalikai falls; tugela falls; augrabies falls; blue nile falls; murchison falls; rusumo falls; kalambo falls; gullfoss; dettifoss; seljalandsfoss; skogafoss; rhine falls; staubbach falls; trümmelbach falls; krimml falls; vettisfossen; mardalsfossen; ramnefjellsfossen; mongefossen; tyssestrengene; sutherland falls; browne falls; berdansky falls`,
    { gem: 'tyssestrengene' },
  ),

  rankedPrompt(
    'national-park',
    'Name a national park',
    `yellowstone; yosemite; grand canyon; zion; bryce canyon; arches; canyonlands; capitol reef; great smoky mountains; shenandoah; acadia; everglades; biscayne; dry tortugas; joshua tree; death valley; sequoia; kings canyon; redwood; olympic; mount rainier; north cascades; glacier; badlands; theodore roosevelt; wind cave; rocky mountain; grand teton; mesa verde; carlsbad caverns; guadalupe mountains; big bend; hot springs; mammoth cave; voyageurs; isle royale; denali; kenai fjords; lake clark; katmai; wrangell-st elias; glacier bay; gates of the arctic; kobuk valley; haleakala; hawaii volcanoes; serengeti; kilimanjaro; kruger; table mountain; etosha; chobe; okavango delta; mana pools; hwange; virunga; bwindi; amboseli; maasai mara; tsavo; aberdare; fiordland; tongariro; abel tasman; uluru-kata tjuta; kakadu; blue mountains; daintree; great barrier reef; plitvice; durmitor; triglav; hohe tauern; berchtesgaden; saxon switzerland; cinque terre; gran paradiso; abruzzo; donana; ordesa; picos de europa; cairngorms; snowdonia; peak district; lake district; brecon beacons; killarney; connemara`,
    { gem: 'kobuk valley' },
  ),

  rankedPrompt(
    'world-landmark',
    'Name a famous landmark',
    `eiffel tower; statue of liberty; great wall of china; taj mahal; colosseum; pyramids of giza; machu picchu; petra; christ the redeemer; big ben; tower of london; buckingham palace; westminster abbey; st paul's cathedral; stonehenge; edinburgh castle; giant's causeway; cliffs of moher; neuschwanstein; brandenburg gate; cologne cathedral; sagrada familia; alhambra; park guell; versailles; notre dame; louvre; arc de triomphe; mont saint-michel; leaning tower of pisa; duomo; vatican; st peter's basilica; sistine chapel; pompeii; acropolis; parthenon; hagia sophia; blue mosque; cappadocia; ephesus; wailing wall; dome of the rock; burj khalifa; sheikh zayed mosque; palm jumeirah; kaaba; angkor wat; bagan; shwedagon pagoda; golden temple; hawa mahal; red fort; gateway of india; qutub minar; sigiriya; borobudur; prambanan; ha long bay; mount fuji; kinkaku-ji; fushimi inari; tokyo tower; gyeongbokgung; terracotta army; forbidden city; temple of heaven; potala palace; sydney opera house; harbour bridge; uluru; milford sound; waitomo; hobbiton; teotihuacan; chichen itza; tulum; copan; tikal; nazca lines; iguazu falls; moai; easter island; galapagos islands; grand canyon; niagara falls; golden gate bridge; brooklyn bridge; times square; empire state building; chrysler building; white house; lincoln memorial; washington monument; mount rushmore; hoover dam; alcatraz; hollywood sign`,
    { gem: 'prambanan' },
  ),
]
