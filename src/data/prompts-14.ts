import type { Prompt } from './types'
import { rankedPrompt } from './compact'

/** Screen, stage, and the fictional worlds people can name for hours. */
export const PROMPTS_14: Prompt[] = [
  rankedPrompt(
    'pixar-film',
    'Name a Pixar movie',
    `toy story; a bug's life; toy story 2; monsters inc; finding nemo; the incredibles; cars; ratatouille; wall-e; up; toy story 3; cars 2; brave; monsters university; inside out; the good dinosaur; finding dory; cars 3; coco; incredibles 2; toy story 4; onward; soul; luca; turning red; lightyear; elemental; inside out 2`,
    { gem: 'lightyear' },
  ),

  rankedPrompt(
    'studio-ghibli-film',
    'Name a Studio Ghibli movie',
    `nausicaa of the valley of the wind; castle in the sky; my neighbor totoro; grave of the fireflies; kiki's delivery service; only yesterday; porco rosso; ocean waves; pom poko; whisper of the heart; princess mononoke; my neighbors the yamadas; spirited away; the cat returns; howl's moving castle; tales from earthsea; ponyo; the secret world of arrietty; from up on poppy hill; the wind rises; the tale of the princess kaguya; when marnie was there; the red turtle; earwig and the witch; the boy and the heron`,
    { gem: 'ocean waves' },
  ),

  rankedPrompt(
    'horror-film',
    'Name a horror movie',
    `the exorcist; the shining; psycho; halloween; nightmare on elm street; friday the 13th; texas chainsaw massacre; the thing; alien; the silence of the lambs; get out; hereditary; midsommar; the witch; it follows; the babadook; rosemary's baby; the omen; the conjuring; insidious; sinister; paranormal activity; the ring; the grudge; ju-on; audition; suspiria; deep red; phenomena; tenebrae; dawn of the dead; night of the living dead; day of the dead; 28 days later; 28 weeks later; train to busan; the descent; the orphanage; pan's labyrinth; the devil's backbone; rec; the strangers; funny games; the purge; a quiet place; bird box; hush; don't breathe; saw; hostel; martyrs; high tension; the hills have eyes; wrong turn; jeepers creepers; candyman; hellraiser; child's play; annabelle; the nun; the autopsy of jane doe; krampus; trick r treat; the black phone; smile; barbarian; pearl; x; talk to me; the substance`,
    { gem: 'trick r treat' },
  ),

  rankedPrompt(
    'sci-fi-film',
    'Name a science fiction movie',
    `star wars; 2001 a space odyssey; blade runner; blade runner 2049; alien; aliens; the matrix; the terminator; terminator 2; back to the future; e.t.; close encounters; interstellar; gravity; the martian; arrival; contact; district 9; children of men; ex machina; moon; sunshine; event horizon; predator; the thing; jurassic park; westworld; gattaca; minority report; a.i.; i robot; war of the worlds; independence day; starship troopers; dune; dune part two; metropolis; forbidden planet; the day the earth stood still; planet of the apes; escape from new york; soylent green; logan's run; thx 1138; a clockwork orange; brazil; 12 monkeys; la jetee; primer; coherence; timecrimes; looper; edge of tomorrow; source code; inception; tenet; annihilation; under the skin; high life; ad astra; first man; apollo 13; hidden figures; the right stuff; october sky; donnie darko; they live; the fly; videodrome; scanners; akira; ghost in the shell; ready player one; tron; the truman show; pleasantville; wall-e; her`,
    { gem: 'la jetee' },
  ),

  rankedPrompt(
    'comedy-film',
    'Name a comedy movie',
    `groundhog day; the big lebowski; monty python and the holy grail; life of brian; airplane; naked gun; blazing saddles; young frankenstein; annie hall; when harry met sally; sleepless in seattle; bridesmaids; the hangover; superbad; anchorman; step brothers; talladega nights; zoolander; dodgeball; tropic thunder; borat; bruno; the interview; this is spinal tap; best in show; waiting for guffman; a mighty wind; office space; idiocracy; the royal tenenbaums; rushmore; the grand budapest hotel; moonrise kingdom; the french dispatch; isle of dogs; fantastic mr fox; o brother where art thou; fargo; raising arizona; the big short; dr strangelove; some like it hot; the apartment; the odd couple; the graduate; harold and maude; ferris bueller's day off; the breakfast club; weird science; ghostbusters; bill and ted; wayne's world; dumb and dumber; ace ventura; liar liar; the mask; bruce almighty; meet the parents; american pie; there's something about mary; wedding crashers; 40-year-old virgin; knocked up; forgetting sarah marshall; i love you man; role models; game night; booksmart; easy a; mean girls; legally blonde; clueless; 10 things i hate about you`,
    { gem: 'a mighty wind' },
  ),

  rankedPrompt(
    'action-film',
    'Name an action movie',
    `die hard; lethal weapon; mad max; mad max fury road; the road warrior; terminator 2; aliens; predator; commando; rambo; first blood; rocky; rocky iv; top gun; top gun maverick; mission impossible; mission impossible fallout; james bond; casino royale; skyfall; goldfinger; speed; point break; the matrix; john wick; the bourne identity; the bourne ultimatum; the raid; the raid 2; ong-bak; ip man; enter the dragon; police story; hard boiled; face/off; con air; the rock; armageddon; independence day; transformers; fast and furious; fast five; furious 7; the transporter; taken; the equalizer; gladiator; braveheart; 300; troy; the patriot; last of the mohicans; the last samurai; seven samurai; yojimbo; sanjuro; harakiri; thirteen assassins; hero; crouching tiger hidden dragon; house of flying daggers; kung fu hustle; once upon a time in china; drunken master; the killer; a better tomorrow; the man from nowhere; oldboy; lady vengeance; atomic blonde; salt; hanna; la femme nikita; leon the professional; heat; collateral`,
    { gem: 'sanjuro' },
  ),

  rankedPrompt(
    'christmas-film',
    'Name a Christmas movie',
    `home alone; home alone 2; die hard; elf; the grinch; how the grinch stole christmas; a christmas story; it's a wonderful life; miracle on 34th street; white christmas; holiday inn; rudolph the red-nosed reindeer; frosty the snowman; santa claus is comin' to town; the year without a santa claus; a charlie brown christmas; the nightmare before christmas; the santa clause; the santa clause 2; jingle all the way; deck the halls; christmas with the kranks; four christmases; bad santa; office christmas party; love actually; the holiday; last christmas; the family stone; the family man; scrooged; a christmas carol; the muppet christmas carol; mickey's christmas carol; arthur christmas; rise of the guardians; klaus; the polar express; the snowman; a christmas prince; the princess switch; falling for christmas; let it snow; the knight before christmas; single all the way; happiest season; violent night; fatman; krampus; gremlins`,
    { gem: 'the knight before christmas' },
  ),

  rankedPrompt(
    'superhero-film',
    'Name a superhero movie',
    `superman; batman begins; the batman; spider-man; iron man; the avengers; avengers endgame; avengers infinity war; captain america; thor; black panther; doctor strange; guardians of the galaxy; ant-man; captain marvel; black widow; shang-chi; eternals; spider-man no way home; the dark knight; the dark knight rises; wonder woman; aquaman; shazam; suicide squad; birds of prey; justice league; man of steel; batman v superman; green lantern; the flash; blue beetle; deadpool; deadpool 2; logan; x-men; x2; x-men days of future past; x-men first class; the wolverine; fantastic four; blade; hellboy; spawn; the crow; kick-ass; kick-ass 2; watchmen; v for vendetta; sin city; chronicle; super; hancock; mystery men; the incredibles; megamind; venom; venom let there be carnage; morbius; madame web; kraven the hunter; the toxic avenger; darkman; the shadow; the phantom; dick tracy; judge dredd; dredd; robocop`,
    { gem: 'the phantom' },
  ),

  rankedPrompt(
    'film-director',
    'Name a film director',
    `steven spielberg; martin scorsese; alfred hitchcock; stanley kubrick; francis ford coppola; george lucas; ridley scott; james cameron; christopher nolan; david fincher; quentin tarantino; coen brothers; wes anderson; paul thomas anderson; martin mcdonagh; denis villeneuve; bong joon-ho; park chan-wook; wong kar-wai; ang lee; akira kurosawa; hayao miyazaki; satoshi kon; makoto shinkai; isao takahata; yasujiro ozu; kenji mizoguchi; ingmar bergman; federico fellini; sergio leone; pier paolo pasolini; vittorio de sica; roberto rossellini; jean-luc godard; francois truffaut; robert bresson; alain resnais; agnes varda; jacques demy; claude chabrol; louis malle; pedro almodovar; luis bunuel; carlos saura; guillermo del toro; alfonso cuaron; alejandro gonzalez inarritu; robert rodriguez; george miller; peter jackson; jane campion; kathryn bigelow; greta gerwig; jordan peele; spike lee; barry jenkins; ryan coogler; ava duvernay; chloe zhao; tim burton; david lynch; terry gilliam; michael mann; oliver stone; sidney lumet; william friedkin; sam peckinpah; john ford; howard hawks; billy wilder; frank capra; orson welles; john huston; elia kazan`,
    { gem: 'chloe zhao' },
  ),

  rankedPrompt(
    'actor',
    'Name an actor',
    `tom hanks; leonardo dicaprio; brad pitt; robert de niro; al pacino; marlon brando; jack nicholson; dustin hoffman; morgan freeman; denzel washington; samuel l jackson; will smith; johnny depp; tom cruise; bradley cooper; ryan gosling; christian bale; matt damon; ben affleck; george clooney; robert downey jr; chris evans; chris hemsworth; hugh jackman; keanu reeves; nicolas cage; jim carrey; adam sandler; eddie murphy; robin williams; bill murray; steve carell; seth rogen; jack black; owen wilson; ben stiller; vince vaughn; will ferrell; paul rudd; michael cera; jesse eisenberg; andrew garfield; tobey maguire; jake gyllenhaal; joaquin phoenix; jared leto; daniel day-lewis; anthony hopkins; ian mckellen; patrick stewart; gary oldman; ralph fiennes; colin firth; hugh grant; jude law; ewan mcgregor; sean connery; pierce brosnan; daniel craig; michael caine; laurence olivier; richard burton; peter o'toole; alec guinness; gene hackman; clint eastwood; harrison ford; bruce willis; sylvester stallone; arnold schwarzenegger; jean-claude van damme; steven seagal; jackie chan; jet li; donnie yen; tony leung; chow yun-fat; ken watanabe; toshiro mifune; robert redford; paul newman; james dean; sidney poitier`,
    { gem: 'ken watanabe' },
  ),

  rankedPrompt(
    'actress',
    'Name an actress',
    `meryl streep; katharine hepburn; audrey hepburn; ingrid bergman; bette davis; joan crawford; barbara stanwyck; judy garland; marilyn monroe; elizabeth taylor; grace kelly; sophia loren; gina lollobrigida; claudia cardinale; julia roberts; sandra bullock; nicole kidman; cate blanchett; kate winslet; judi dench; maggie smith; helen mirren; emma thompson; jennifer lawrence; emma stone; scarlett johansson; natalie portman; anne hathaway; reese witherspoon; charlize theron; angelina jolie; salma hayek; penelope cruz; marion cotillard; audrey tautou; isabelle huppert; catherine deneuve; juliette binoche; emmanuelle riva; liv ullmann; greta garbo; marlene dietrich; rita hayworth; gene tierney; lauren bacall; glenn close; whoopi goldberg; viola davis; octavia spencer; lupita nyong'o; danai gurira; michelle yeoh; zhang ziyi; gong li; maggie cheung; rinko kikuchi; haruka ayase`,
    { gem: 'emmanuelle riva' },
  ),

  rankedPrompt(
    'tv-drama',
    'Name a TV drama',
    `breaking bad; the sopranos; the wire; mad men; the west wing; house of cards; game of thrones; the crown; downton abbey; succession; better call saul; the americans; homeland; 24; lost; dexter; prison break; sons of anarchy; peaky blinders; boardwalk empire; deadwood; the shield; nypd blue; law and order; csi; ncis; grey's anatomy; er; chicago med; house; the good doctor; new amsterdam; this is us; parenthood; friday night lights; the leftovers; twin peaks; the x-files; fringe; battlestar galactica; star trek; the expanse; the mandalorian; andor; stranger things; the umbrella academy; dark; money heist; narcos; ozark; bloodline; the killing; broadchurch; luther; sherlock; doctor who; black mirror; the twilight zone; the handmaid's tale; the man in the high castle; the boys; watchmen; yellowstone; 1883; 1923; the last of us; shogun; the bear; severance; slow horses`,
    { gem: 'bloodline' },
  ),

  rankedPrompt(
    'tv-cartoon',
    'Name a cartoon',
    `the simpsons; south park; family guy; futurama; rick and morty; bob's burgers; king of the hill; beavis and butt-head; daria; archer; bojack horseman; adventure time; regular show; gravity falls; steven universe; phineas and ferb; spongebob squarepants; avatar the last airbender; the legend of korra; teen titans; young justice; batman the animated series; x-men the animated series; spider-man the animated series; justice league unlimited; static shock; ben 10; samurai jack; powerpuff girls; dexter's laboratory; johnny bravo; courage the cowardly dog; ed edd n eddy; fosters home for imaginary friends; chowder; the marvelous misadventures of flapjack; over the garden wall; we bare bears; the amazing world of gumball; my little pony; transformers; gi joe; he-man; thundercats; voltron; sailor moon; dragon ball; dragon ball z; naruto; one piece; bleach; pokemon; digimon; yugioh; cardcaptors; inuyasha; cowboy bebop; neon genesis evangelion; ghost in the shell; trigun; samurai champloo; fullmetal alchemist; attack on titan; demon slayer; jujutsu kaisen; my hero academia; tokyo ghoul; sword art online; one punch man; mob psycho 100`,
    { gem: 'the marvelous misadventures of flapjack' },
  ),

  rankedPrompt(
    'anime',
    'Name an anime',
    `naruto; one piece; bleach; dragon ball; dragon ball z; dragon ball super; attack on titan; demon slayer; jujutsu kaisen; my hero academia; fullmetal alchemist; fullmetal alchemist brotherhood; death note; code geass; cowboy bebop; neon genesis evangelion; ghost in the shell; akira; spirited away; princess mononoke; my neighbor totoro; howl's moving castle; grave of the fireflies; your name; weathering with you; suzume; a silent voice; wolf children; the girl who leapt through time; paprika; perfect blue; millennium actress; tokyo godfathers; serial experiments lain; steins gate; monster; mushishi; samurai champloo; rurouni kenshin; inuyasha; yu yu hakusho; hunter x hunter; gintama; slam dunk; haikyuu; kuroko's basketball; prince of tennis; initial d; sailor moon; cardcaptor sakura; magic knight rayearth; revolutionary girl utena; puella magi madoka magica; fate zero; fate stay night; sword art online; re zero; konosuba; overlord; one punch man; mob psycho 100; tokyo ghoul; parasyte; psychopass; ergo proxy; texhnolyze; welcome to the nhk; toradora; clannad; your lie in april; anohana; fruits basket; ouran high school host club; spy x family; chainsaw man; vinland saga`,
    { gem: 'texhnolyze' },
  ),

  rankedPrompt(
    'video-game-console',
    'Name a video game console',
    `atari 2600; nes; snes; nintendo 64; gamecube; wii; wii u; nintendo switch; game boy; game boy advance; nintendo ds; nintendo 3ds; playstation; playstation 2; playstation 3; playstation 4; playstation 5; psp; ps vita; xbox; xbox 360; xbox one; xbox series x; xbox series s; sega genesis; sega saturn; dreamcast; game gear; master system; turbografx-16; neo geo; atari 5200; atari 7800; intellivision; colecovision; vectrex; magnavox odyssey; steam deck; oculus quest; meta quest; valve index; htc vive; playdate; analogue pocket; evercade; atari lynx; sega 32x; sega cd; philips cd-i; 3do; atari jaguar; amiga cd32`,
    { gem: 'analogue pocket' },
  ),

  rankedPrompt(
    'video-game-franchise',
    'Name a video game franchise',
    `super mario; the legend of zelda; pokemon; final fantasy; dragon quest; sonic the hedgehog; call of duty; battlefield; halo; gears of war; grand theft auto; red dead; assassin's creed; far cry; watch dogs; tom clancy's rainbow six; ghost recon; splinter cell; resident evil; silent hill; metal gear; castlevania; mega man; street fighter; tekken; mortal kombat; soulcalibur; super smash bros; mario kart; animal crossing; metroid; kirby; donkey kong; star fox; fire emblem; xenoblade; persona; shin megami tensei; kingdom hearts; dragon age; mass effect; baldur's gate; elder scrolls; fallout; the witcher; dark souls; bloodborne; elden ring; sekiro; armored core; monster hunter; devil may cry; bayonetta; nier; drakengard; crash bandicoot; spyro; ratchet and clank; jak and daxter; sly cooper; uncharted; the last of us; god of war; horizon; spider-man; batman arkham; tomb raider; hitman; deus ex; dishonored; bioshock; borderlands; destiny; overwatch; league of legends; dota; world of warcraft; starcraft; diablo; hearthstone; counter-strike; valorant; apex legends; fortnite; pubg; minecraft; terraria; stardew valley; the sims; civilization; total war; age of empires; command and conquer; xcom; football manager; fifa; madden; nba 2k; gran turismo; forza; need for speed; ridge racer; burnout; rock band; guitar hero; just dance; wii sports; ring fit; beat saber`,
    { gem: 'armored core' },
  ),

  rankedPrompt(
    'pokemon-gen-1',
    'Name a first-generation Pokémon',
    `bulbasaur; ivysaur; venusaur; charmander; charmeleon; charizard; squirtle; wartortle; blastoise; caterpie; metapod; butterfree; weedle; kakuna; beedrill; pidgey; pidgeotto; pidgeot; rattata; raticate; spearow; fearow; ekans; arbok; pikachu; raichu; sandshrew; sandslash; nidoran female; nidorina; nidoqueen; nidoran male; nidorino; nidoking; clefairy; clefable; vulpix; ninetales; jigglypuff; wigglytuff; zubat; golbat; oddish; gloom; vileplume; paras; parasect; venonat; venomoth; diglett; dugtrio; meowth; persian; psyduck; golduck; mankey; primeape; growlithe; arcanine; poliwag; poliwhirl; poliwrath; abra; kadabra; alakazam; machop; machoke; machamp; bellsprout; weepinbell; victreebel; tentacool; tentacruel; geodude; graveler; golem; ponyta; rapidash; slowpoke; slowbro; magnemite; magneton; farfetch'd; doduo; dodrio; seel; dewgong; grimer; muk; shellder; cloyster; gastly; haunter; gengar; onix; drowzee; hypno; krabby; kingler; voltorb; electrode; exeggcute; exeggutor; cubone; marowak; hitmonlee; hitmonchan; lickitung; koffing; weezing; rhyhorn; rhydon; chansey; tangela; kangaskhan; horsea; seadra; goldeen; seaking; staryu; starmie; mr mime; scyther; jynx; electabuzz; magmar; pinsir; tauros; magikarp; gyarados; lapras; ditto; eevee; vaporeon; jolteon; flareon; porygon; omanyte; omastar; kabuto; kabutops; aerodactyl; snorlax; articuno; zapdos; moltres; dratini; dragonair; dragonite; mewtwo; mew`,
    { gem: 'mew' },
  ),

  rankedPrompt(
    'chess-opening',
    'Name a chess opening',
    `italian game; sicilian defense; french defense; caro-kann; queen's gambit; king's gambit; ruy lopez; london system; dutch defense; pirc defense; modern defense; alekhine defense; scandinavian defense; petrov defense; philidor defense; nimzo-indian; king's indian; queen's indian; grunfeld; benoni; benko gambit; catalan; english opening; reti opening; trompowsky; vienna game; scotch game; four knights game; evans gambit; danish gambit; king's indian attack; grob; bird's opening; nimzowitsch defense; owen defense; st george defense; hippopotamus; hedgehog; dragon; najdorf; scheveningen; sveshnikov; classical sicilian; accelerated dragon; hyperaccelerated dragon; alapin; c3 sicilian; smith-morra; wing gambit; grand prix attack; colle system; stonewall; larsen opening; polish opening`,
    { gem: 'hyperaccelerated dragon' },
  ),

  rankedPrompt(
    'musical',
    'Name a musical',
    `hamilton; wicked; the lion king; phantom of the opera; les miserables; cats; chicago; cabaret; rent; west side story; the sound of music; my fair lady; fiddler on the roof; south pacific; the king and i; oklahoma; carousel; guys and dolls; damned yankees; company; into the woods; sunday in the park with george; sweeney todd; assassins; pacific overtures; gypsy; funny girl; hello dolly; mame; la cage aux folles; hairspray; hair; grease; bye bye birdie; joseph and the amazing technicolor dreamcoat; jesus christ superstar; evita; sunset boulevard; starlight express; miss saigon; the producers; avenue q; spring awakening; next to normal; dear evan hansen; beetlejuice; mean girls; legally blonde; waitress; kinky boots; matilda; billy elliot; annie; oliver; mary poppins; the wizard of oz; singin' in the rain; top hat; 42nd street; a chorus line; dreamgirls; the color purple; in the heights; tick tick boom; hadestown; moulin rouge; jagged little pill; six; & juliet; everybody's talking about jamie; operation mincemeat; come from away; bandstand; anastasia; frozen; aladdin; beauty and the beast; mamma mia; jersey boys; the book of mormon`,
    { gem: 'operation mincemeat' },
  ),

  rankedPrompt(
    'art-movement',
    'Name an art movement',
    `renaissance; baroque; rococo; neoclassicism; romanticism; realism; impressionism; post-impressionism; pointillism; fauvism; expressionism; cubism; futurism; surrealism; dada; abstract expressionism; pop art; minimalism; conceptual art; op art; photorealism; art nouveau; art deco; bauhaus; de stijl; constructivism; suprematism; vorticism; precisionism; regionalism; social realism; magic realism; symbolism; pre-raphaelite; arts and crafts; jugendstil; vienna secession; flemish primitivism; mannerism; high renaissance; dutch golden age; barbizon school; hudson river school; luminism; tonalism; ashcan school; die brucke; der blaue reiter; orphism; rayonism; situationism; fluxus; land art; performance art; video art; installation art; neo-expressionism; transavantgarde; stuckism; street art; graffiti; lowbrow; ukiyo-e; nihonga; mingei`,
    { gem: 'transavantgarde' },
  ),

  rankedPrompt(
    'novel',
    'Name a novel',
    `don quixote; moby dick; war and peace; crime and punishment; the brothers karamazov; anna karenina; madame bovary; les miserables; the count of monte cristo; the three musketeers; jane eyre; wuthering heights; pride and prejudice; emma; great expectations; oliver twist; a tale of two cities; david copperfield; bleak house; vanity fair; middlemarch; the mill on the floss; silas marner; far from the madding crowd; tess of the d'urbervilles; jude the obscure; the picture of dorian gray; dracula; frankenstein; the strange case of dr jekyll and mr hyde; the time machine; the war of the worlds; 1984; animal farm; brave new world; fahrenheit 451; the catcher in the rye; the great gatsby; to kill a mockingbird; the grapes of wrath; of mice and men; the old man and the sea; for whom the bell tolls; the sun also rises; a farewell to arms; the sound and the fury; as i lay dying; absalom absalom; beloved; the color purple; their eyes were watching god; things fall apart; one hundred years of solitude; love in the time of cholera; the trial; the castle; the metamorphosis; the stranger; the plague; nausea; the little prince; the alchemist; the name of the rose; slaughterhouse-five; catch-22; the hobbit; the lord of the rings; dune; foundation; ender's game; neuromancer; snow crash; the left hand of darkness; the dispossessed; a wizard of earthsea; the once and future king; the chronicles of narnia; his dark materials; harry potter; the hunger games; twilight; the da vinci code; the girl with the dragon tattoo; gone girl; the silence of the lambs; the shining; it; the stand; misery; carrie; the gunslinger; the road; no country for old men; blood meridian`,
    { gem: 'the once and future king' },
  ),

  rankedPrompt(
    'fictional-character',
    'Name a fictional character',
    `sherlock holmes; hercules; achilles; odysseus; beowulf; king arthur; robin hood; dracula; frankenstein's monster; dr jekyll; mr hyde; dorian gray; ebenezer scrooge; oliver twist; david copperfield; jane eyre; elizabeth bennet; mr darcy; heathcliff; jay gatsby; holden caulfield; atticus finch; scout finch; huckleberry finn; tom sawyer; captain ahab; ishmael; don quixote; sancho panza; anna karenina; rodion raskolnikov; prince myshkin; ivan karamazov; howard roark; john galt; winston smith; big brother; gandalf; frodo baggins; samwise gamgee; aragorn; legolas; gimli; gollum; sauron; bilbo baggins; harry potter; hermione granger; ron weasley; dumbledore; voldemort; katniss everdeen; peeta mellark; edward cullen; bella swan; jacob black; lisbeth salander; hannibal lecter; jack torrance; carrie white; pennywise; randall flagg; roland deschain; james bond; indiana jones; luke skywalker; darth vader; leia organa; han solo; yoda; batman; superman; spider-man; wonder woman; wolverine; iron man; captain america; hulk; thor; joker; harley quinn; walter white; jesse pinkman; tony soprano; don draper; hercule poirot; miss marple; jack sparrow; forrest gump; rocky balboa; ellen ripley; marty mcfly; doc brown; beetlejuice; edward scissorhands; willy wonka; mary poppins; peter pan; alice; dorothy gale; the scarecrow; tin man; cowardly lion; wicked witch; santa claus`,
    { gem: 'randall flagg' },
  ),

  rankedPrompt(
    'lotr-character',
    'Name a Lord of the Rings character',
    `frodo; sam; merry; pippin; bilbo; gandalf; aragorn; legolas; gimli; boromir; sauron; saruman; gollum|smeagol; elrond; arwen; galadriel; celeborn; haldir; theoden; eowyn; eomer; grima|wormtongue; denethor; faramir; treebeard; quickbeam; tom bombadil; goldberry; glorfindel; radagast; alatar; pallando; isildur; anarion; elendil; gil-galad; feanor; fingolfin; turin turambar; beren; luthien; hurin; melkor|morgoth; ungoliant; shelob; balrog|durins bane; witch-king; khamul; mouth of sauron; shagrat; gorbag; ugluk; grishnakh; snaga; bill the pony; shadowfax; brego; huan; carcharoth; ancalagon; smaug; gothmog; azog; bolg; thranduil; bard; thorin; balin; dwalin; fili; kili; bifur; bofur; bombur; dori; dain; beorn`,
    { gem: 'carcharoth' },
  ),

  rankedPrompt(
    'mythical-creature',
    'Name a mythical creature',
    `dragon; unicorn; phoenix; griffin; mermaid; merman; centaur; minotaur; satyr; faun; nymph; dryad; naiad; oread; siren; harpy; gorgon; medusa; chimera; hydra; cerberus; pegasus; hippogriff; sphinx; lamia; empusa; banshee; leprechaun; fairy; pixie; sprite; gnome; goblin; troll; ogre; oni; kappa; tengu; kitsune; tanuki; yokai; jorogumo; raijin; fujin; qilin; nian; huli jing; garuda; naga; rakshasa; asura; deva; jinn; ifrit; marid; ghoul; vampire; werewolf; zombie; lich; wight; wraith; specter; ghost; poltergeist; selkie; kelpie; each-uisge; nuckelavee; basilisk; cockatrice; wyvern; salamander; undine; sylph; golem; homunculus; sasquatch; bigfoot; yeti; loch ness monster; chupacabra; mothman; jersey devil; wendigo; skinwalker; thunderbird; jackalope; hodag; snallygaster; squonk; drop bear; bunyip; yowie; taniwha; menehune; nightmarchers; pukwudgie`,
    { gem: 'snallygaster' },
  ),
]
