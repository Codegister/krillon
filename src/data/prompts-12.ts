import type { Prompt } from './types'
import { rankedPrompt } from './compact'

/** History and the people who fill it. Name lists work especially well with
 * the letter variants: "Name a US president starting with T" is a real
 * question with a real answer bank. */
export const PROMPTS_12: Prompt[] = [
  rankedPrompt(
    'us-president',
    'Name a US president',
    `george washington|washington; john adams; thomas jefferson|jefferson; james madison; james monroe; john quincy adams; andrew jackson; martin van buren; william henry harrison; john tyler; james k polk; zachary taylor; millard fillmore; franklin pierce; james buchanan; abraham lincoln|lincoln; andrew johnson; ulysses s grant|grant; rutherford b hayes; james garfield; chester arthur; grover cleveland; benjamin harrison; william mckinley; theodore roosevelt|teddy roosevelt; william howard taft; woodrow wilson; warren g harding; calvin coolidge; herbert hoover; franklin d roosevelt|fdr; harry truman; dwight eisenhower|eisenhower; john f kennedy|jfk; lyndon b johnson|lbj; richard nixon|nixon; gerald ford; jimmy carter; ronald reagan|reagan; george h w bush; bill clinton|clinton; george w bush; barack obama|obama; donald trump|trump; joe biden|biden`,
    { gem: 'chester arthur' },
  ),

  rankedPrompt(
    'uk-prime-minister',
    'Name a British prime minister',
    `winston churchill|churchill; margaret thatcher|thatcher; tony blair|blair; david cameron|cameron; theresa may|may; boris johnson|boris; liz truss|truss; rishi sunak|sunak; keir starmer|starmer; gordon brown|brown; john major|major; harold wilson|wilson; edward heath|heath; james callaghan|callaghan; clement attlee|attlee; anthony eden|eden; harold macmillan|macmillan; alec douglas-home; neville chamberlain|chamberlain; stanley baldwin|baldwin; ramsay macdonald|macdonald; andrew bonar law|bonar law; david lloyd george|lloyd george; herbert asquith|asquith; henry campbell-bannerman; arthur balfour|balfour; lord salisbury|salisbury; william gladstone|gladstone; benjamin disraeli|disraeli; lord palmerston|palmerston; earl of aberdeen|aberdeen; earl of derby|derby; lord john russell|russell; robert peel|peel; viscount melbourne|melbourne; earl grey|grey; duke of wellington|wellington; viscount goderich; george canning; robert jenkinson; spencer perceval; william grenville; henry addington; william pitt the younger|pitt the younger`,
    { gem: 'spencer perceval' },
  ),

  rankedPrompt(
    'roman-emperor',
    'Name a Roman emperor',
    `augustus|octavian; tiberius; caligula; claudius; nero; galba; otho; vitellius; vespasian; titus; domitian; nerva; trajan; hadrian; antoninus pius; marcus aurelius; lucius verus; commodus; pertinax; didius julianus; septimius severus; caracalla; geta; macrinus; elagabalus; severus alexander; maximinus thrax; gordian i; gordian ii; pupienus; balbinus; gordian iii; philip the arab; decius; trebonianus gallus; aemilian; valerian; gallienus; claudius gothicus; quintillus; aurelian; tacitus; florianus; probus; carus; carinus; numerian; diocletian; maximian; constantius chlorus; galerius; severus ii; maxentius; constantine|constantine the great; licinius; constantius ii; julian; jovian; valentinian i; valens; gratian; theodosius i; honorius; arcadius`,
    { gem: 'pupienus' },
  ),

  rankedPrompt(
    'greek-god',
    'Name a Greek god',
    `zeus; hera; poseidon; demeter; athena; apollo; artemis; ares; aphrodite; hephaestus; hermes; hestia; dionysus; hades; persephone; iris; eris; nike; hecate; helios; selene; eos; pan; asclepius; heracles|hercules; prometheus; atlas; cronus; rhea; uranus; gaia; nyx; hypnos; thanatos; morpheus; nemesis; tyche; triton; proteus; thetis; oceanus; tethys; hyperion; theia; mnemosyne; themis; coeus; phoebe; iapetus; crius; eurybia; astraeus; pallas; styx; charon; perses; asteria; leto; metis; dione`,
    { gem: 'eurybia' },
  ),

  rankedPrompt(
    'norse-god',
    'Name a Norse god',
    `odin; thor; loki; freyja; freyr; njord; tyr; heimdall; baldr; hodr; frigg; idunn; bragi; sif; ullr; skadi; vidar; vali; forseti; aegir; ran; mimir; urd; verdandi; skuld; hel; fenrir; jormungandr; sleipnir; huginn; muninn; yggdrasil; surtr; thrym; thjazi; gerd; sigyn; angrboda; vili; ve; hoenir; lodur; kvasir; andvari; fafnir; regin`,
    { gem: 'kvasir' },
  ),

  rankedPrompt(
    'egyptian-god',
    'Name an Egyptian god',
    `ra|re; amun|amon; osiris; isis; horus; set; anubis; thoth; bastet; sekhmet; hathor; ptah; sobek; nut; geb; shu; tefnut; nephthys; wadjet; nekhbet; khnum; khonsu; mut; montu; sopdu; anuket; satet; bes; taweret; heqet; khepri; aten; apep|apophis; maat; ammit; wepwawet; duamutef; hapy; imsety; qebehsenuef; serqet; neith; renenutet; meskhenet; shai; babi; min; nefertem; maahes; iah`,
    { gem: 'qebehsenuef' },
  ),

  rankedPrompt(
    'explorer',
    'Name an explorer',
    `christopher columbus|columbus; ferdinand magellan|magellan; vasco da gama; marco polo; zheng he; ibn battuta; lewis and clark; sacagawea; ernest shackleton|shackleton; robert scott; roald amundsen|amundsen; fridtjof nansen; robert peary; james cook|captain cook; abel tasman; francis drake; john cabot; jacques cartier; henry hudson; samuel de champlain; lasalle; coronado; hernando de soto; francisco pizarro; hernan cortes; vasco nunez de balboa; juan ponce de leon; giovanni da verrazzano; amerigo vespucci; bartolomeu dias; pedro alvares cabral; louis antoine de bougainville; jean-francois de la perouse; william bligh; george vancouver; john franklin; james clark ross; william parry; robert mcclure; adolf erik nordenskiold; umberto nobile; richard evelyn byrd; edmund hillary; tenzing norgay; david livingstone; henry morton stanley; richard francis burton; john hanning speke; samuel baker; mungo park; heinrich barth; gustav nachtigal; gerhard rohlfs; emin pasha; pierre savorgnan de brazza; jean-baptiste marchand; fernand foureau; jean-baptiste charcot; knud rasmussen; otto sverdrup; thor heyerdahl; jacques cousteau; auguste piccard; jacques piccard; robert ballard; steve fossett; richard branson; amelia earhart; charles lindbergh; wiley post; luis vaez de torres`,
    { gem: 'luis vaez de torres' },
  ),

  rankedPrompt(
    'inventor',
    'Name an inventor',
    `thomas edison|edison; nikola tesla|tesla; alexander graham bell|bell; guglielmo marconi|marconi; wright brothers; henry ford; karl benz; rudolf diesel; nikolaus otto; james watt; george stephenson; richard trevithick; robert fulton; eli whitney; elias howe; isaac singer; cyrus mccormick; samuel morse; edwin land; george eastman; charles goodyear; john dunlop; alfred nobel; richard gatling; hiram maxim; samuel colt; oliver winchester; mikhail kalashnikov; john browning; paul mauser; leonardo da vinci; johannes gutenberg; william caxton; benjamin franklin; charles babbage; ada lovelace; herman hollerith; alan turing; william shockley; john bardeen; walter brattain; jack kilby; robert noyce; gordon moore; vint cerf; bob kahn; tim berners-lee; steve jobs; steve wozniak; bill gates; paul allen; michael dell; philo farnsworth; john wesley hyatt`,
    { gem: 'john wesley hyatt' },
  ),

  rankedPrompt(
    'scientist',
    'Name a scientist',
    `isaac newton|newton; albert einstein|einstein; charles darwin|darwin; galileo galilei|galileo; nicolaus copernicus|copernicus; johannes kepler; tycho brahe; christiaan huygens; robert hooke; robert boyle; michael faraday; james clerk maxwell; max planck; niels bohr; werner heisenberg; erwin schrodinger; paul dirac; wolfgang pauli; max born; marie curie|curie; ernest rutherford; j j thomson; james chadwick; enrico fermi; robert oppenheimer; richard feynman; stephen hawking; roger penrose; edwin hubble; georges lemaitre; george gamow; steven weinberg; abdus salam; sheldon glashow; peter higgs; carl sagan; ludwig boltzmann; sadi carnot; james joule; lord kelvin; anders celsius; daniel fahrenheit; andre-marie ampere; alessandro volta; georg ohm; charles-augustin de coulomb; carl friedrich gauss; leonhard euler; bernhard riemann; david hilbert; henri poincare; emmy noether; srinivasa ramanujan; g h hardy; alan turing; kurt godel; georg cantor; augustin-louis cauchy; joseph fourier; pierre-simon laplace; joseph-louis lagrange; william rowan hamilton; daniel bernoulli; blaise pascal; rene descartes; gottfried leibniz; francis bacon; antoine lavoisier; joseph priestley; john dalton; amedeo avogadro; dmitri mendeleev; linus pauling; james watson; francis crick; rosalind franklin; carl linnaeus; gregor mendel; louis pasteur; robert koch; alexander fleming; jonas salk; albert sabin; edward jenner; joseph lister; william harvey; andreas vesalius; hippocrates; galen; ptolemy; archimedes; pythagoras; euclid; thales; aristotle; plato; socrates; johann balmer`,
    { gem: 'johann balmer' },
  ),

  rankedPrompt(
    'composer',
    'Name a composer',
    `johann sebastian bach|bach; wolfgang amadeus mozart|mozart; ludwig van beethoven|beethoven; joseph haydn|haydn; george frideric Handel|handel; antonio vivaldi|vivaldi; franz schubert|schubert; robert schumann|schumann; johannes brahms|brahms; frederic chopin|chopin; franz liszt|liszt; richard wagner|wagner; giuseppe verdi|verdi; giacomo puccini|puccini; gioachino rossini|rossini; gaetano donizetti; vincenzo bellini; felix mendelssohn|mendelssohn; gustav mahler|mahler; anton bruckner; richard strauss; pyotr ilyich tchaikovsky|tchaikovsky; modest mussorgsky; nikolai rimsky-korsakov; alexander borodin; sergei rachmaninoff|rachmaninoff; igor stravinsky|stravinsky; sergei prokofiev|prokofiev; dmitri shostakovich|shostakovich; edvard grieg|grieg; jean sibelius|sibelius; antonin dvorak|dvorak; bedrich smetana; leos janacek; bela bartok; zoltan kodaly; claude debussy|debussy; maurice ravel|ravel; erik satie; gabriel faure; camille saint-saens; hector berlioz|berlioz; cesar franck; georges bizet|bizet; jules massenet; charles gounod; jacques offenbach; henry purcell; edward elgar|elgar; ralph vaughan williams; gustav holst; benjamin britten|britten; william walton; samuel barber; aaron copland|copland; george gershwin|gershwin; leonard bernstein|bernstein; charles ives; philip glass; steve reich; john cage; karlheinz stockhausen; pierre boulez; olivier messiaen; gyorgy ligeti; krzysztof penderecki; henryk gorecki; arvo part; john tavener; eric whitacre; john williams; hans zimmer; ennio morricone; joe hisaishi; hildegard von bingen; fanny mendelssohn; clara schumann; kaija saariaho`,
    { gem: 'kaija saariaho' },
  ),

  rankedPrompt(
    'painter',
    'Name a painter',
    `leonardo da vinci|da vinci; michelangelo; raphael; sandro botticelli|botticelli; titian; caravaggio; diego velazquez|velazquez; el greco; francisco goya|goya; rembrandt; johannes vermeer|vermeer; peter paul rubens|rubens; anthony van dyck; pieter bruegel; hieronymus bosch; albrecht durer; hans holbein; j m w turner|turner; john constable; thomas gainsborough; joshua reynolds; william blake; claude monet|monet; edouard manet|manet; pierre-auguste renoir|renoir; edgar degas; camille pissarro; paul cezanne|cezanne; vincent van gogh|van gogh; paul gauguin|gauguin; henri de toulouse-lautrec; georges seurat; henri matisse|matisse; pablo picasso|picasso; georges braque; salvador dali|dali; joan miro; wassily kandinsky|kandinsky; paul klee; piet mondrian|mondrian; kazimir malevich; jackson pollock; mark rothko; andy warhol|warhol; roy lichtenstein; edward hopper; georgia o'keeffe; frida kahlo|kahlo; diego rivera; david alfaro siqueiros; edvard munch|munch; gustav klimt|klimt; egon schiele; rene magritte; max ernst; marc chagall; amedeo modigliani; francis bacon; lucian freud; david hockney; jean-michel basquiat; keith haring; yayoi kusama; takashi murakami; katsushika hokusai|hokusai; hiroshige; kitagawa utamaro; qi baishi; zhang daqian; fernando botero; rufino tamayo; rachel ruysch`,
    { gem: 'rachel ruysch' },
  ),

  rankedPrompt(
    'writer',
    'Name a writer',
    `william shakespeare|shakespeare; charles dickens|dickens; jane austen|austen; mark twain; ernest hemingway|hemingway; george orwell|orwell; leo tolstoy|tolstoy; fyodor dostoevsky|dostoevsky; anton chekhov|chekhov; nikolai gogol; alexander pushkin; franz kafka|kafka; johann wolfgang von goethe|goethe; dante alighieri|dante; homer; virgil; ovid; miguel de cervantes|cervantes; marcel proust|proust; gustave flaubert; honore de balzac; victor hugo; emile zola; albert camus|camus; jean-paul sartre; voltaire; jean-jacques rousseau; moliere; jean racine; virginia woolf|woolf; james joyce|joyce; oscar wilde|wilde; george bernard shaw; rudyard kipling; joseph conrad; thomas hardy; t s eliot; w b yeats; samuel beckett|beckett; vladimir nabokov|nabokov; aleksandr solzhenitsyn; mikhail bulgakov; jorge luis borges|borges; gabriel garcia marquez; julio cortazar; mario vargas llosa; isabel allende; pablo neruda; octavio paz; carlos fuentes; juan rulfo; fernando pessoa; jose saramago; joaquim machado de assis; jorge amado; clarice lispector; chinua achebe; wole soyinka; ngugi wa thiong'o; j m coetzee; nadine gordimer; doris lessing; v s naipaul; salman rushdie; jhumpa lahiri; arundhati roy; rabindranath tagore; haruki murakami; yasunari kawabata; yukio mishima; junichiro tanizaki; natsume soseki; mo yan; lu xun; cao xueqin; wu cheng'en; li bai; du fu; matsuo basho; sei shonagon; murasaki shikibu; sappho; christine de pizan`,
    { gem: 'christine de pizan' },
  ),

  rankedPrompt(
    'philosopher',
    'Name a philosopher',
    `socrates; plato; aristotle; pythagoras; heraclitus; parmenides; democritus; epicurus; zeno; diogenes; seneca; epictetus; marcus aurelius; plotinus; augustine; thomas aquinas; anselm; william of ockham; francis bacon; rene descartes|descartes; baruch spinoza; gottfried leibniz; john locke; david hume; george berkeley; immanuel kant|kant; georg hegel|hegel; arthur schopenhauer; friedrich nietzsche|nietzsche; soren kierkegaard; karl marx; john stuart mill; jeremy bentham; auguste comte; ludwig wittgenstein; bertrand russell; g e moore; alfred north whitehead; martin heidegger; jean-paul sartre; simone de beauvoir; albert camus; maurice merleau-ponty; jacques derrida; michel foucault; gilles deleuze; felix guattari; jurgen habermas; john rawls; robert nozick; martha nussbaum; peter singer; slavoj zizek; noam chomsky; simone weil; emmanuel levinas; hannah arendt; walter benjamin; theodor adorno; max horkheimer; herbert marcuse; john dewey; william james; charles sanders peirce; ralph waldo emerson; henry david thoreau; confucius; laozi; zhuangzi; mencius; xunzi; mozi; nagarjuna; adi shankara; ramanuja; ibn sina|avicenna; ibn rushd|averroes; al-ghazali; maimonides; jan patocka`,
    { gem: 'jan patocka' },
  ),

  rankedPrompt(
    'ancient-civilization',
    'Name an ancient civilization',
    `egypt; mesopotamia; sumer; babylon; assyria; akkad; persia; greece; rome; carthage; minoan; mycenaean; etruscan; celts; phoenicia; indus valley; maurya; gupta; han; shang; zhou; qin; olmec; maya; aztec; inca; moche; nazca; tiwanaku; zapotec; toltec; mississippian; pueblo; adena; hopewell; hittite; urartu; elam; medes; scythians; sarmatians; parthians; kushan; chavin; wari; caral; natufian; catalhoyuk; gobekli tepe; jomon; yayoi; kofun; funan; chenla; srivijaya; majapahit; khmer; pagan`,
    { gem: 'caral' },
  ),

  rankedPrompt(
    'empire',
    'Name an empire',
    `roman empire; british empire; mongol empire; ottoman empire; persian empire; byzantine empire; holy roman empire; russian empire; spanish empire; portuguese empire; french empire; dutch empire; austro-hungarian empire; german empire; japanese empire; qing empire; han empire; tang empire; song empire; ming empire; yuan empire; mughal empire; maurya empire; gupta empire; delhi sultanate; sikh empire; maratha empire; vijayanagara empire; chola empire; pallava empire; khmer empire; srivijaya empire; majapahit empire; pagan empire; inca empire; aztec empire; maya empire; toltec empire; olmec empire; mali empire; songhai empire; ghana empire; kanem empire; bornu empire; ethiopian empire; aksumite empire; nubian empire; kushite empire; babylonian empire; assyrian empire; akkadian empire; hittite empire; scythian empire; parthian empire; sassanian empire; seleucid empire; ptolemaic empire; macedonian empire; carthaginian empire; athenian empire; spartan empire; tibetan empire; uyghur khaganate; xiongnu empire; gokturk empire; jurchen empire; manchu empire`,
    { gem: 'kanem empire' },
  ),

  rankedPrompt(
    'battle',
    'Name a famous battle',
    `waterloo; gettysburg; hastings; stalingrad; normandy|d-day; midway; trafalgar; austerlitz; cannae; thermopylae; marathon; salamis; actium; zama; tours; manzikert; hattin; agincourt; crecy; poitiers; vienna; lepanto; yorktown; saratoga; bunker hill; lexington and concord; antietam; vicksburg; somme; verdun; ypres; gallipoli; jutland; kursk; berlin; el alamein; tobruk; monte cassino; bulge; okinawa; iwo jima; coral sea; leyte gulf; tsushima; sekigahara; nagashino; okehazama; red cliffs; changping; maling; gaixia; fei river; talas; ankara; nicopolis; kosovo; mohacs; varna; pavia; blenheim; ramillies; malplaquet; fontenoy; rossbach; leuthen; borodino; leipzig; friedland; wagram; jena; ulm; badajoz; siege of constantinople; siege of vienna; siege of malta; siege of acre; battle of didgori`,
    { gem: 'battle of didgori' },
  ),
]
