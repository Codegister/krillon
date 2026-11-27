import type { Prompt } from './types'
import { makePrompt } from './compact'

/** Places, stones, tongues and villains: more finite sets with long tails. */
export const PROMPTS_8: Prompt[] = [
  makePrompt('country-capital', 'Name a country capital', {
    plankton:
      'paris; london; rome; madrid; berlin; tokyo; beijing; moscow; washington dc|washington; ottawa; canberra; brasilia',
    tooclever:
      'reykjavik; wellington; monaco; vaduz; luxembourg; valletta; san marino; andorra la vella; vatican city; singapore',
    schooler:
      'lisbon; dublin; amsterdam; brussels; bern; vienna; prague; warsaw; budapest; bucharest; sofia; belgrade; zagreb; sarajevo; skopje; tirana; podgorica; ljubljana; bratislava; kyiv|kiev; minsk; vilnius; riga; tallinn; helsinki; stockholm; oslo; copenhagen; athens; ankara; jerusalem; cairo; rabat; algiers; tunis; tripoli; addis ababa; nairobi; buenos aires; mexico city',
    rare:
      'lima; bogota; quito; caracas; santiago; montevideo; asuncion; la paz|sucre; havana; kingston; port-au-prince; santo domingo; san jose; panama city; managua; tegucigalpa; san salvador; guatemala city; belmopan; bridgetown; port of spain; st george\'s; castries; kingstown; roseau; basseterre; st john\'s; nassau; khartoum; juba; kampala; dodoma; lusaka; harare; gaborone; windhoek; maputo; antananarivo; port louis; victoria',
    deepcut:
      'moroni; lilongwe; kigali; bujumbura; kinshasa; brazzaville; libreville; yaounde; malabo; bangui; ndjamena; niamey; ouagadougou; bamako; dakar; banjul; bissau; conakry; monrovia; freetown; yamoussoukro; accra; lome; cotonou; porto-novo; abuja; asmara; djibouti; mogadishu; kabul; tehran; baghdad; damascus; beirut; amman; riyadh; sanaa; muscat; abu dhabi; doha; kuwait city; manama; nicosia; tbilisi; yerevan; baku; ashgabat; tashkent; astana|nur-sultan; bishkek; dushanbe; kathmandu; thimphu; dhaka; colombo|sri jayawardenepura kotte; male; new delhi; islamabad; kuala lumpur; jakarta; bandar seri begawan; manila; bangkok; vientiane; phnom penh; hanoi; naypyidaw; pyongyang; seoul; ulaanbaatar; taipei; port moresby; suva; port vila; honiara; tarawa; palikir; majuro; yaren; funafuti; apia; nukualofa; melekeok',
    pearl: 'ngerulmud',
  }),

  makePrompt('us-state-capital', 'Name a US state capital', {
    plankton:
      'sacramento; austin; albany; boston; harrisburg; springfield; denver; atlanta; nashville; phoenix',
    tooclever: 'montpelier; jefferson city; olympia; concord; augusta',
    schooler:
      'columbus; indianapolis; des moines; lansing; st paul|saint paul; madison; lincoln; topeka; oklahoma city; little rock; baton rouge; jackson; montgomery; tallahassee; columbia south carolina|columbia sc; raleigh; richmond; charleston west virginia|charleston wv; frankfort; honolulu; salem',
    rare:
      'providence; hartford; trenton; dover; annapolis; santa fe; salt lake city; cheyenne; boise; bismarck',
    deepcut: 'pierre; helena; juneau',
    pearl: 'carson city',
  }),

  makePrompt('gemstone', 'Name a gemstone', {
    plankton:
      'diamond; ruby; emerald; sapphire; pearl; amethyst; topaz; opal; garnet; turquoise',
    tooclever:
      'alexandrite; tanzanite; padparadscha; benitoite; painite; jeremejevite; serendibite; poudretteite; taaffeite; musgravite',
    schooler:
      'aquamarine; citrine; peridot; moonstone; labradorite; sunstone; tourmaline; spinel; zircon; kunzite; morganite; heliodor; iolite; andalusite; kyanite; apatite; fluorite; obsidian; onyx; jasper; agate; chalcedony; carnelian; chrysoprase; bloodstone; malachite; lapis lazuli; sodalite; rhodonite; rhodochrosite; amazonite; aventurine; tiger\'s eye; hawk\'s eye; pietersite; charoite; sugilite; larimar; chrysocolla; smithsonite',
    rare:
      'hiddenite; tsavorite; demantoid; spessartine; rhodolite; almandine; pyrope; uvarovite; andradite; grossular; hessonite; clinohumite; sinhalite; kornerupine; enstatite; diopside; chrome diopside; vesuvianite; zoisite; thulite; tremolite; actinolite; nephrite; jadeite; serpentine; bowenite; prehnite; thomsonite; natrolite; scolecite; mesolite; stilbite; heulandite; apophyllite; chabazite; phillipsite; gmelinite; mordenite; analcime; laumontite',
    deepcut:
      'moissanite; cubic zirconia; yttrium aluminum garnet|yag; gadolinium gallium garnet|ggg; strontium titanate; lithium niobate; rutile; sphene|titanite; cassiterite; scheelite; powellite; stolzite; ferberite; hübnerite|hubnerite; descloizite; mottramite; campylite; hedyphane; johnbaumite; svabite; fluorapatite; chlorapatite; hydroxylapatite',
    pearl: 'grandidierite',
  }),

  makePrompt('language', 'Name a language', {
    plankton:
      'english; spanish; french; german; italian; portuguese; russian; japanese; chinese|mandarin; arabic',
    tooclever:
      'esperanto; latin; sanskrit; coptic; aramaic; old church slavonic; gothic; sumerian; akkadian; elamite',
    schooler:
      'hindi; urdu; bengali; punjabi; gujarati; marathi; tamil; telugu; kannada; malayalam; sinhala; nepali; pashto; persian|farsi; turkish; hebrew; greek; dutch; swedish; norwegian; danish; finnish; icelandic; polish; czech; slovak; hungarian; romanian; bulgarian; serbian; croatian; bosnian; slovenian; albanian; macedonian; ukrainian; belarusian; lithuanian; latvian; estonian; georgian; armenian; azerbaijani; kazakh; uzbek; mongolian; korean; vietnamese; thai; lao; khmer; burmese; malay; indonesian; tagalog; swahili; amharic; somali; hausa; yoruba; igbo; zulu; xhosa; afrikaans',
    rare:
      'welsh; irish|gaeilge; scottish gaelic; manx; cornish; breton; basque; catalan; galician; occitan; sardinian; corsican; sicilian; neapolitan; venetian; lombard; piedmontese; ligurian; romansh; ladin; friulian; sami; kven; faroese; greenlandic; inuktitut; inupiaq; aleut; navajo; cherokee; lakota; ojibwe; cree; mohawk; quechua; aymara; guarani; mapudungun; nahuatl; maya|yucatec maya; zapotec; mixtec; otomi; tarahumara; hopi; zuni; apache; comanche; blackfoot',
    deepcut:
      'ainu; ryukyuan; okinawan; wampanoag; massachusett; mohegan; pequot; narragansett; abenaki; penobscot; passamaquoddy; maliseet; mi\'kmaq|micmac; beothuk; yupik; chukchi; koryak; itelmen; nivkh; ket; nenets; selkup; khanty; mansi; udmurt; komi; mari; erzya; moksha; evenki; even; nanai; udege; orok; ulch; negidal; yukaghir; yeniseian; burushaski; votic; ingrian; ludic; seto; voro; livvi; tver karelian',
    pearl: 'livonian',
  }),

  makePrompt('constellation', 'Name a constellation', {
    plankton:
      'orion; ursa major|big dipper; ursa minor|little dipper; cassiopeia; leo; scorpius|scorpio; taurus; gemini; cancer; virgo',
    tooclever: 'pyxis; antlia; norma; circinus; microscopium',
    schooler:
      'andromeda; aquarius; aquila; aries; auriga; boötes|bootes; canis major; canis minor; capricornus; carina; centaurus; cepheus; cetus; columba; corona borealis; corvus; crux|southern cross; cygnus; delphinus; draco; equuleus; eridanus; fornax; hercules; hydra; lepus; libra; lyra; ophiuchus; pegasus; perseus; pisces; sagittarius; serpens; tucana; vela',
    rare:
      'volans; vulpecula; triangulum; triangulum australe; telescopium; sculptor; scutum; sextans; reticulum; puppis; pictor; phoenix; pavo; octans; musca; mensa; lupus; lynx; lacerta; indus; horologium; grus; dorado; corona australis; coma berenices; chamaeleon; caelum; ara; apus',
    deepcut:
      'leo minor; monoceros; piscis austrinus; sagitta; serpens caput; serpens cauda; canes venatici; hydrus; argo navis; nubecula major; nubecula minor; musca borealis; rangifer; tarandus; scepter of brandenburg; gladii electorales; lilium; cerberus; ramus pomifer; robur carolinum; scutum sobiescianum; leo palatium; felis; turdus solitarius; noctua; psalterium georgianum; apparatus sculptoris; officina typographica; machina electrical; telescopium herschelii; quadrant murae; globus aerostaticus',
    pearl: 'quadrans muralis',
  }),

  makePrompt('mountain', 'Name a mountain', {
    plankton:
      'everest|mount everest; kilimanjaro; denali; mont blanc; matterhorn; fuji|mount fuji; elbrus; vinson massif; puncak jaya; aconcagua',
    tooclever:
      'k2; kangchenjunga; lhotse; makalu; cho oyu; dhaulagiri; manaslu; nanga parbat; annapurna; shishapangma',
    schooler:
      'eiger; jungfrau; monch|mönch; mont rosa; gran paradiso; grossglockner; zugspitze; wildspitze; marmolada; triglav; musala; olympus|mount olympus; etna|mount etna; vesuvius|mount vesuvius; stromboli; teide; mulhacen; aneto; montserrat; table mountain; mount kenya; mount stanley; mount elgon; ras dashen; mount cameroon; mount sinai; ararat|mount ararat; damavand',
    rare:
      'ama dablam; pumori; island peak; mera peak; baruntse; himlung; tilicho peak; thorong peak; cholatse; taboche; lobuche; nirekha; imja tse; kyajo ri; gokyo ri; kala patthar; annapurna south; annapurna ii; annapurna iii; gangapurna; machhapuchhare|fishtail; hiunchuli; dhampus peak; mardi himal; poon hill; sarangkot; mount kinabalu; mount rinjani; mount bromo; mount merapi; mount agung; mount batur; mount rainier; mount shasta; mount hood; mount baker; mount adams; mount st helens; mount whitney; mount elbert; mount massive; mount harvard; mount princeton; mount yale; mount evans; longs peak; pikes peak; mount sneffels; mount wilson; mount wheeler; boundary peak; mount charleston',
    deepcut:
      'ojos del salado; monte pissis; llullaillaco; mercedario; tupungato; broad peak; gasherbrum i; gasherbrum ii; gasherbrum iii; gasherbrum iv; masherbrum; batura sar; rakaposhi; haramosh; malubiting; sherpi kangri; saltoro kangri; kailash; gurla mandhata; namcha barwa; gongga shan; minya konka; siguniang; yulong xueshan; meili xueshan; kawagebo; muztagh ata; kongur; kongur tiube; mustagh tower; khan tengri; pobeda peak; jengish chokusu; ismail samani peak; lenin peak; korzhenevskaya peak; communism peak; revolution peak',
    pearl: 'saser kangri',
  }),

  makePrompt('island', 'Name an island', {
    plankton:
      'greenland; madagascar; borneo; sumatra; java; bali; iceland; ireland; cuba; hawaii',
    tooclever:
      'svalbard; faroe islands; shetland; orkney; hebrides; isle of man; channel islands; azores; madeira; canary islands',
    schooler:
      'sicily; sardinia; corsica; crete; cyprus; malta; rhodes; corfu; santorini; mykonos; majorca; menorca; ibiza; tenerife; gran canaria; lanzarote; fuerteventura; la palma; gomera; hierro; jersey; guernsey; alderney; sark; wight; anglesey; skye; mull; islay; arran; bute; manhattan; long island; staten island; vancouver island; prince edward island; newfoundland; baffin island; ellesmere island; victoria island; banks island; devon island',
    rare:
      'honshu; hokkaido; kyushu; shikoku; okinawa; taiwan; hainan; luzon; mindanao; palawan; cebu; boracay; bohol; samar; negros; panay; leyte; mindoro; masbate; catanduanes; marinduque; romblon; siargao; camiguin; sulu; sulawesi; kalimantan; papua; flores; sumba; timor; lombok; nusa penida; nusa lembongan; gili islands; raja ampat; biak; halmahera; seram; ambon; buru; taliabu; sangihe; talaud; natuna; bangka; belitung; batam; bintan',
    deepcut:
      'kerguelen; marion island; prince edward islands; crozet islands; heard island; mcdonald islands; macquarie island; campbell island; auckland islands; chatham islands; bounty islands; antipodes islands; snares islands; kermadec islands; norfolk island; lord howe island; christmas island; cocos islands; keeling islands; ashmore reef; scott reef; rowley shoals; mermaid reef; ningaloo; shark bay; abrolhos islands; houtman abrolhos; rottnest island; carnac island; phillip island; kangaroo island; fraser island|k\'gari; whitsunday islands; magnetic island; hinchinbrook island; mornington island; tikopia; anuta; rennell; bellona; sikaiana; ontong java; nukumanu; nuguria; vaitupu; nukutoa; pingelap; mokil; kosrae; pohnpei; chuuk; yap; palau; babeldaob; koror; peleliu; anguar; sonsorol; hatohobei',
    pearl: 'takuu',
  }),

  makePrompt('supervillain', 'Name a supervillain', {
    plankton:
      'joker; darth vader; thanos; loki; lex luthor; green goblin; magneto; doctor doom|dr doom; catwoman; harley quinn',
    tooclever:
      'darkseid; apocalypse; sinestro; black adam; reverse-flash|reverse flash; zoom; savitar; godspeed; professor zoom; captain cold',
    schooler:
      'bane; two-face|two face; riddler; penguin; scarecrow; poison ivy; mr freeze|mister freeze; ra\'s al ghul|ras al ghul; talia al ghul; hugo strange; clayface; man-bat; killer croc; deadshot; deathstroke; firefly; hush; ventriloquist; mad hatter; calendar man; kiteman; condiment king; polka-dot man; killer moth; maxie zeus; black mask; court of owls; owlman; red hood; jason todd; harvey dent; victor zsasz; solomon grundy; anti-monitor; mongul; brainiac; general zod; doomsday; parasite; metallo; livewire; toyman; ronan the accuser; nebula; ultron; kang the conqueror; mandarin; red skull; baron zemo; helmut zemo; arnim zola; crossbones; abomination; leader; absorbing man; taskmaster; bullseye; kingpin; tombstone; hammerhead; vulture; doc ock|doctor octopus; sandman; electro; mysterio; kraven the hunter; lizard; rhino; scorpion; chameleon; shocker; prowler; sinister six; venom; carnage; hobgoblin; demogoblin; jack o lantern; morlun; spot',
    rare:
      'atrocitus; larfleeze; starro; despero; ma\'alefa\'ak; malefic; validus; lightning lord; cosmic king; saturn queen; time trapper; imperiex; parallax; cyborg superman; eradicator; ultraman; superwoman; johnny quick; power ring; grid; deathstorm; atomica; sea king; white martian; desaad; granny goodness; steppenwolf; kalibak; virman vundabar; mantis; metron; highfather; orion; mister miracle; big barda; forager; lightray; kanto; lobo; maxima; warworld',
    deepcut:
      'the eraser; the calculator; the cavalier; the cluemaster; crazy quilt; doctor double x; doctor phosphorus; egghead; the fiddler; the gambler; the getaway genius; the griffin; the hangman; the human flame; the jester; the mirror master; the mime; the monocle; the music meister; the olympian; the prankster; the icicle; the rainbow raider; the shark; the signalman; the spinner; the sportsmaster; the ten-eyed man; the terrible trio; the top; the trickster; the turtle; the weather wizard; the wizard; the wrecker; zzzax; the u-foes; the wrecking crew',
    pearl: 'the quiz',
  }),
]
