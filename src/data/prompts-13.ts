import type { Prompt } from './types'
import { rankedPrompt } from './compact'

/** Science and technology: objects, units, particles, and the long tails that
 * make a science round feel like a real quiz rather than a vocabulary test. */
export const PROMPTS_13: Prompt[] = [
  rankedPrompt(
    'planet',
    'Name a planet',
    `mercury; venus; earth; mars; jupiter; saturn; uranus; neptune`,
    { twist: 'pluto', gem: 'neptune' },
  ),

  rankedPrompt(
    'moon',
    'Name a moon',
    `the moon|luna; phobos; deimos; io; europa; ganymede; callisto; titan; enceladus; mimas; tethys; dione; rhea; iapetus; hyperion; phoebe; triton; charon; miranda; ariel; umbriel; titania; oberon; proteus; nereid; amalthea; himalia; elara; pasiphae; sinope; lysithea; carme; ananke; leda; thebe; adrastea; metis; pan; atlas; prometheus; pandora; epimetheus; janus; helene; telesto; calypso; daphnis; larissa; galatea; despina; thalassa; naiad; halimede; psamathe; laomedeia; neso; kerberos; styx; hydra; nix`,
    { gem: 'neso' },
  ),

  rankedPrompt(
    'star',
    'Name a star',
    `the sun|sun; sirius; canopus; arcturus; vega; capella; rigel; procyon; betelgeuse; achernar; hadar; altair; acrux; aldebaran; antares; spica; pollux; fomalhaut; deneb; mimosa; regulus; adhara; castor; gacrux; shaula; bellatrix; elnath; miaplacidus; alnilam; alnair; alioth; dubhe; mirfak; wezen; sargas; kaus australis; avior; alkaid; menkalinan; atria; alhena; peacock; alsephina; mirzam; alphard; polaris; hamal; diadem; nunki; menkent; alpheratz; saiph; denebola; algol; rasalhague; suhail; sadr; gienah; markab; scheat; unukalhai; ankaa; mizar; alcor; thuban; gamma cassiopeiae; eta carinae; pistol star; vy canis majoris; uy scuti; stephenson 2-18; r136a1; proxima centauri; alpha centauri; barnard's star; wolf 359; lalande 21185; sirius b; 51 pegasi; tau ceti; epsilon eridani; trappist-1; kepler-186; tabby's star`,
    { gem: 'stephenson 2-18' },
  ),

  rankedPrompt(
    'galaxy',
    'Name a galaxy',
    `milky way; andromeda; triangulum; whirlpool; sombrero; pinwheel; cigar; bode's galaxy; messier 87; centaurus a; large magellanic cloud; small magellanic cloud; black eye galaxy; sunflower galaxy; tadpole galaxy; antennae galaxies; mice galaxies; cartwheel galaxy; ring galaxy; hoag's object; mayall's object; sculptor galaxy; ngc 1300; ngc 4414; ngc 1566; ngc 6744; ngc 2841; ngc 4565; ngc 891; ngc 253; ngc 5128; messier 81; messier 82; messier 83; messier 101; messier 104; messier 106; messier 49; messier 60; messier 84; messier 86; messier 89; messier 90; messier 95; messier 96; messier 105; messier 110; ic 1101; malin 1; abell 1835; gn-z11; jades-gs-z13-0`,
    { gem: 'malin 1' },
  ),

  rankedPrompt(
    'nebula',
    'Name a nebula',
    `orion nebula; crab nebula; eagle nebula; lagoon nebula; trifid nebula; ring nebula; dumbbell nebula; helix nebula; horsehead nebula; cat's eye nebula; carina nebula; tarantula nebula; rosette nebula; north america nebula; pelican nebula; veil nebula; crescent nebula; bubble nebula; butterfly nebula; owl nebula; eskimo nebula; blinking planetary; little dumbbell; saturn nebula; blue snowball; boomerang nebula; red rectangle nebula; homunculus nebula; eta carinae nebula; flame nebula; monkey head nebula; soul nebula; heart nebula; wizard nebula; cocoon nebula; iris nebula; elephant's trunk nebula; pacman nebula; california nebula; cone nebula; seagull nebula; running chicken nebula; war and peace nebula; cat's paw nebula; prawn nebula; lobster nebula; omega nebula; swan nebula`,
    { gem: 'boomerang nebula' },
  ),

  rankedPrompt(
    'chemical-compound',
    'Name a chemical compound',
    `water; carbon dioxide; sodium chloride; methane; ammonia; glucose; sucrose; ethanol; acetic acid; sulfuric acid; hydrochloric acid; nitric acid; citric acid; sodium bicarbonate; calcium carbonate; hydrogen peroxide; ozone; carbon monoxide; nitrogen dioxide; sulfur dioxide; acetone; benzene; toluene; phenol; glycerol; ethylene glycol; propylene glycol; urea; caffeine; nicotine; aspirin; ibuprofen; paracetamol|acetaminophen; penicillin; insulin; hemoglobin; chlorophyll; dna; rna; atp; adrenaline|epinephrine; dopamine; serotonin; melatonin; testosterone; estrogen; cholesterol; collagen; keratin; cellulose; starch; glycogen; casein; quinine; morphine; codeine; lidocaine; formaldehyde; chloroform; ether; propane; butane; octane; ethylene; propylene; styrene; vinyl chloride; polyethylene; polypropylene; polystyrene; bakelite; kevlar; buckminsterfullerene`,
    { gem: 'buckminsterfullerene' },
  ),

  rankedPrompt(
    'acid',
    'Name an acid',
    `hydrochloric acid; sulfuric acid; nitric acid; acetic acid; citric acid; lactic acid; formic acid; oxalic acid; carbonic acid; phosphoric acid; perchloric acid; hydrofluoric acid; hydrobromic acid; hydriodic acid; nitrous acid; sulfurous acid; pyruvic acid; uric acid; ascorbic acid; acetylsalicylic acid; benzoic acid; fatty acid; amino acid; nucleic acid; tannic acid; malic acid; tartaric acid; folic acid; pantothenic acid; hyaluronic acid; trifluoroacetic acid; picric acid; prussic acid|hydrogen cyanide; gastric acid; oleic acid; stearic acid; palmitic acid; linoleic acid; arachidonic acid; glutamic acid; aspartic acid`,
    { gem: 'trifluoroacetic acid' },
  ),

  rankedPrompt(
    'gas',
    'Name a gas',
    `oxygen; nitrogen; carbon dioxide; hydrogen; helium; neon; argon; krypton; xenon; radon; methane; propane; butane; ammonia; chlorine; fluorine; ozone; carbon monoxide; sulfur dioxide; nitrogen dioxide; nitrous oxide; hydrogen sulfide; ethylene; acetylene; water vapor; natural gas; laughing gas; tear gas; mustard gas; sarin; phosgene`,
    { twist: 'gasoline', gem: 'phosgene' },
  ),

  rankedPrompt(
    'metal',
    'Name a metal',
    `iron; aluminum|aluminium; copper; gold; silver; zinc; lead; tin; nickel; titanium; chromium; magnesium; manganese; cobalt; platinum; palladium; rhodium; mercury; uranium; plutonium; tungsten; molybdenum; vanadium; niobium; tantalum; zirconium; hafnium; beryllium; lithium; sodium; potassium; calcium; cesium; rubidium; strontium; barium; bismuth; antimony; arsenic; cadmium; gallium; indium; thallium; osmium; iridium; ruthenium; rhenium; scandium; yttrium; lanthanum; cerium; neodymium; samarium; europium; gadolinium; terbium; dysprosium; holmium; erbium; thulium; ytterbium; lutetium; technetium; polonium; radium; actinium; thorium; protactinium; neptunium; americium; curium; californium; einsteinium; fermium; mendelevium; nobelium; lawrencium; rutherfordium; dubnium; seaborgium; bohrium; hassium; meitnerium; darmstadtium; roentgenium; copernicium; nihonium; flerovium; moscovium; livermorium; tennessine; oganesson`,
    { twist: 'steel', gem: 'oganesson' },
  ),

  rankedPrompt(
    'mineral',
    'Name a mineral',
    `quartz; feldspar; mica; calcite; dolomite; halite; gypsum; fluorite; apatite; pyrite; chalcopyrite; galena; sphalerite; hematite; magnetite; goethite; limonite; bauxite; cassiterite; wolframite; scheelite; chromite; ilmenite; rutile; corundum; garnet; olivine; pyroxene; amphibole; hornblende; actinolite; tremolite; serpentine; talc; kaolinite; montmorillonite; bentonite; vermiculite; zeolite; barite; celestite; strontianite; witherite; rhodochrosite; rhodonite; malachite; azurite; chrysocolla; turquoise; lapis lazuli; sodalite; lazurite; hauyne; nosean; cancrinite; tourmaline; beryl; topaz; zircon; sphene; titanite; staurolite; kyanite; andalusite; sillimanite; cordierite; epidote; zoisite; clinozoisite; prehnite; pumpellyite; lawsonite; glaucophane; jadeite; nephrite; omphacite; diopside; hedenbergite; augite; enstatite; hypersthene; bronzite; forsterite; fayalite; tephroite; willemite; smithsonite; cerussite; anglesite; crocoite; vanadinite; mimetite; pyromorphite; adamite`,
    { gem: 'adamite' },
  ),

  rankedPrompt(
    'rock',
    'Name a rock',
    `granite; basalt; limestone; sandstone; shale; slate; marble; quartzite; gneiss; schist; phyllite; conglomerate; breccia; chalk; dolomite; chert; flint; obsidian; pumice; scoria; tuff; andesite; rhyolite; dacite; gabbro; diorite; peridotite; dunite; eclogite; migmatite; amphibolite; blueschist; greywacke; arkose; siltstone; mudstone; coal; lignite; bituminous coal; anthracite; ironstone; banded iron formation; laterite; kimberlite; lamproite; carbonatite; syenite; monzonite; trachyte; phonolite; komatiite; anorthosite; troctolite; norite; serpentinite; soapstone; jadeitite`,
    { gem: 'komatiite' },
  ),

  rankedPrompt(
    'fossil',
    'Name a fossil',
    `ammonite; trilobite; dinosaur bone; t rex; velociraptor; archaeopteryx; megalodon tooth; shark tooth; fern; fish; mammoth; mastodon; woolly rhinoceros; sabre-toothed cat; cave bear; amber; coprolite; gastrolith; belemnite; crinoid; brachiopod; bryozoan; coral; sponge; stromatolite; stromatoporoid; graptolite; conodont; foraminifera; radiolarian; diatom; dinoflagellate; pollen; leaf; seed; petrified wood; insect in amber; dragonfly; spider; scorpion; crab; lobster; shrimp; starfish; sea urchin; shell; clam; oyster; snail; nautilus; ichthyosaur; plesiosaur; pterosaur; mosasaur`,
    { gem: 'conodont' },
  ),

  rankedPrompt(
    'human-organ',
    'Name a human organ',
    `brain; heart; lungs; liver; kidney; stomach; intestines; small intestine; large intestine; pancreas; spleen; gallbladder; bladder; skin; eye; ear; nose; tongue; teeth; throat; esophagus; trachea; thyroid; parathyroid; adrenal gland; pituitary gland; pineal gland; hypothalamus; thymus; appendix; tonsil; adenoid; lymph node; bone marrow; spinal cord; nerve; muscle; bone; blood vessel; artery; vein; capillary; uterus; ovary; fallopian tube; testis; prostate; penis; vagina; placenta; diaphragm; rib; sternum; skull; jaw`,
    { gem: 'pineal gland' },
  ),

  rankedPrompt(
    'bone',
    'Name a bone',
    `femur; tibia; fibula; humerus; radius; ulna; skull; jaw; mandible; maxilla; vertebra; spine; pelvis; sternum; rib; clavicle; scapula; patella; calcaneus; talus; navicular; cuboid; cuneiform; metatarsal; phalanx; metacarpal; carpal; tarsal; sacrum; coccyx; ilium; ischium; pubis; zygomatic; temporal; parietal; frontal; occipital; sphenoid; ethmoid; nasal; lacrimal; vomer; palatine; hyoid; malleus; incus; stapes; atlas; axis; manubrium; xiphoid; acromion; coracoid; olecranon; trochlea; capitulum; condyle; epicondyle; greater trochanter; lesser trochanter; linea aspera; medial malleolus; lateral malleolus`,
    { gem: 'vomer' },
  ),

  rankedPrompt(
    'disease',
    'Name a disease',
    `malaria; tuberculosis; cholera; plague; smallpox; measles; mumps; rubella; chickenpox; polio; rabies; tetanus; diphtheria; pertussis; scarlet fever; typhoid; typhus; dysentery; hepatitis; hiv|aids; ebola; marburg; zika; dengue; yellow fever; chikungunya; west nile; lassa fever; meningitis; pneumonia; bronchitis; influenza|flu; covid-19; sars; mers; common cold; strep throat; tonsillitis; sinusitis; gastroenteritis; food poisoning; diabetes; cancer; leukemia; lymphoma; melanoma; asthma; copd; emphysema; cystic fibrosis; sickle cell anemia; hemophilia; thalassemia; hypertension; heart disease; stroke; alzheimer's; parkinson's; multiple sclerosis; epilepsy; schizophrenia; depression; bipolar disorder; ocd; ptsd; anorexia; bulimia; arthritis; osteoporosis; gout; lupus; psoriasis; eczema; celiac disease; crohn's disease; ulcerative colitis; ibs; acid reflux; kidney stone; gallstone; appendicitis; hernia; hemorrhoid; varicose vein; anemia; scurvy; rickets; pellagra; beriberi; goiter; cretinism; elephantiasis; leprosy; anthrax; brucellosis; tularemia; leptospirosis; lyme disease; rocky mountain spotted fever`,
    { gem: 'pellagra' },
  ),

  rankedPrompt(
    'virus',
    'Name a virus',
    `influenza; covid-19|sars-cov-2; hiv; ebola; rabies; measles; mumps; rubella; chickenpox; smallpox; polio; hepatitis a; hepatitis b; hepatitis c; herpes; cytomegalovirus; epstein-barr; varicella-zoster; human papillomavirus|hpv; norovirus; rotavirus; adenovirus; rhinovirus; coronavirus; sars; mers; dengue; zika; yellow fever; west nile; chikungunya; japanese encephalitis; tick-borne encephalitis; lassa; marburg; hantavirus; nipah; hendra; cowpox; monkeypox; vaccinia; bacteriophage; tobacco mosaic virus; potato virus y; tomato spotted wilt virus; citrus tristeza virus; avian influenza; swine flu; bird flu; h5n1; h1n1`,
    { gem: 'citrus tristeza virus' },
  ),

  rankedPrompt(
    'bacteria',
    'Name a bacterium',
    `e coli; salmonella; staphylococcus aureus; streptococcus; listeria; clostridium botulinum; clostridium difficile; bacillus anthracis; mycobacterium tuberculosis; helicobacter pylori; vibrio cholerae; yersinia pestis; bordetella pertussis; neisseria meningitidis; neisseria gonorrhoeae; chlamydia trachomatis; treponema pallidum; borrelia burgdorferi; leptospira; brucella; francisella tularensis; coxiella burnetii; rickettsia; mycoplasma; lactobacillus; bifidobacterium; lactococcus; streptomyces; cyanobacteria; nostoc; anabaena; spirulina; rhizobium; nitrobacter; nitrosomonas; azotobacter; pseudomonas aeruginosa; acinetobacter; klebsiella; enterococcus; bacteroides; firmicutes; proteobacteria; actinobacteria; spirochete; mycobacterium leprae; corynebacterium diphtheriae; haemophilus influenzae; legionella; campylobacter; shigella; proteus; serratia; enterobacter; citrobacter; morganella; providencia; staphylococcus epidermidis; streptococcus pyogenes; streptococcus pneumoniae`,
    { gem: 'francisella tularensis' },
  ),

  rankedPrompt(
    'si-unit',
    'Name an SI unit',
    `metre|meter; kilogram; second; ampere; kelvin; mole; candela; hertz; newton; pascal; joule; watt; coulomb; volt; farad; ohm; siemens; weber; tesla; henry; degree celsius; lumen; lux; becquerel; gray; sievert; katal; radian; steradian`,
    { gem: 'katal' },
  ),

  rankedPrompt(
    'metric-prefix',
    'Name a metric prefix',
    `quetta; ronna; yotta; zetta; exa; peta; tera; giga; mega; kilo; hecto; deca; deci; centi; milli; micro; nano; pico; femto; atto; zepto; yocto; ronto; quecto`,
    { gem: 'quecto' },
  ),

  rankedPrompt(
    'greek-letter',
    'Name a Greek letter',
    `alpha; beta; gamma; delta; epsilon; zeta; eta; theta; iota; kappa; lambda; mu; nu; xi; omicron; pi; rho; sigma; tau; upsilon; phi; chi; psi; omega`,
    { gem: 'omicron' },
  ),

  rankedPrompt(
    'nato-alphabet',
    'Name a NATO phonetic alphabet word',
    `alfa; bravo; charlie; delta; echo; foxtrot; golf; hotel; india; juliett|juliet; kilo; lima; mike; november; oscar; papa; quebec; romeo; sierra; tango; uniform; victor; whiskey; x-ray|xray; yankee; zulu`,
    { gem: 'juliett' },
  ),

  rankedPrompt(
    'amino-acid',
    'Name an amino acid',
    `alanine; arginine; asparagine; aspartic acid; cysteine; glutamic acid; glutamine; glycine; histidine; isoleucine; leucine; lysine; methionine; phenylalanine; proline; serine; threonine; tryptophan; tyrosine; valine; selenocysteine; pyrrolysine`,
    { gem: 'pyrrolysine' },
  ),

  rankedPrompt(
    'cloud-type',
    'Name a cloud type',
    `cirrus; cirrocumulus; cirrostratus; altocumulus; altostratus; nimbostratus; stratocumulus; stratus; cumulus; cumulonimbus; lenticular; mammatus; noctilucent; polar stratospheric; fog; contrail; nacreous; asperitas; fallstreak hole; virga; arcus; pileus; velum; wall cloud; shelf cloud; funnel cloud`,
    { gem: 'asperitas' },
  ),

  rankedPrompt(
    'weather-phenomenon',
    'Name a weather phenomenon',
    `rain; snow; hail; sleet; freezing rain; fog; mist; dew; frost; thunder; lightning; tornado; hurricane|typhoon|cyclone; waterspout; blizzard; drizzle; downpour; monsoon; heatwave; cold snap; drought; flood; rainbow; fogbow; sun dog; halo; aurora; wind; gust; gale; breeze; squall; dust storm; sandstorm; haboob; chinook; foehn; mistral; sirocco; levanter; bora; katabatic wind; anabatic wind; sea breeze; land breeze; trade wind; jet stream; el nino; la nina; indian summer; black ice; rime; graupel`,
    { gem: 'graupel' },
  ),

  rankedPrompt(
    'geological-period',
    'Name a geological period',
    `cambrian; ordovician; silurian; devonian; carboniferous; permian; triassic; jurassic; cretaceous; paleogene; neogene; quaternary; ediacaran; cryogenian; tonian; stenian; ectasian; calymmian; statherian; orosirian; rhyacian; siderian; holocene; pleistocene; pliocene; miocene; oligocene; eocene; paleocene`,
    { gem: 'statherian' },
  ),

  rankedPrompt(
    'subatomic-particle',
    'Name a subatomic particle',
    `electron; proton; neutron; photon; gluon; quark; up quark; down quark; strange quark; charm quark; bottom quark; top quark; lepton; muon; tau; neutrino; electron neutrino; muon neutrino; tau neutrino; boson; w boson; z boson; higgs boson; graviton; pion; kaon; eta meson; rho meson; omega baryon; lambda baryon; sigma baryon; xi baryon; delta baryon; antiproton; antineutron; positron; antimuon`,
    { gem: 'eta meson' },
  ),

  rankedPrompt(
    'renewable-energy',
    'Name a renewable energy source',
    `solar; wind; hydroelectric; geothermal; biomass; tidal; wave; green hydrogen; biogas; landfill gas; municipal waste; wood; biodiesel; ethanol; algae fuel; concentrated solar; offshore wind; onshore wind; pumped hydro; run-of-river hydro; ocean thermal; salinity gradient; osmotic power`,
    { gem: 'salinity gradient' },
  ),
]
