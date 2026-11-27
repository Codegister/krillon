import type { Prompt } from './types'
import { makePrompt } from './compact'

/** Screen, stage, and the songs people know by heart. */
export const PROMPTS_6: Prompt[] = [
  makePrompt('movie-2010s', 'Name a live-action movie released in the 2010s (1,000+ IMDb votes)', {
    plankton:
      'inception; the avengers; the dark knight rises; interstellar; jurassic world; star wars the force awakens; the hunger games; harry potter and the deathly hallows part 2; skyfall; django unchained; the revenant; joker',
    tooclever:
      'whiplash; drive; blade runner 2049; moonrise kingdom; the grand budapest hotel|grand budapest hotel; nocturnal animals; the neon demon; only god forgives',
    schooler:
      "the social network; black swan; the king's speech; the fighter; true grit; moneyball; the descendants; argo; lincoln; les miserables; 12 years a slave; gravity; american hustle; her; the imitation game; birdman; the theory of everything; spotlight; the big short; the martian; room; la la land; moonlight; hacksaw ridge; hidden figures; dunkirk; get out; lady bird; three billboards outside ebbing missouri; the shape of water; call me by your name; blackkklansman; a star is born; bohemian rhapsody; green book; roma; parasite; once upon a time in hollywood; 1917; knives out",
    rare:
      'the master; a separation; amour; the hunt; locke; nightcrawler; prisoners; sicario; ex machina; hell or high water; arrival; the tree of life; the place beyond the pines; short term 12; fruitvale station; blue ruin; the babadook; it follows; the witch; hereditary; midsommar; gone girl; the girl with the dragon tattoo; warrior; margin call; take shelter; the town; the spectacular now; enemy; under the skin; 99 homes; the big sick; the favourite|the favorite; first reformed',
    deepcut:
      "hard to be a god; a ghost story; the killing of a sacred deer; the lobster; dogtooth; alps; under the silver lake; you were never really here; good time; climax; the congress; the dance of reality; jauja; the assassin; mountains may depart; ash is purest white; long day's journey into night; an elephant sitting still; winter sleep; once upon a time in anatolia; the wild pear tree; force majeure; the square; happy as lazzaro",
    pearl: 'the strange little cat',
  }),

  makePrompt('best-picture', 'Name a movie that won the Best Picture Oscar', {
    plankton:
      "titanic; the godfather; forrest gump; gladiator; the lord of the rings the return of the king|return of the king; the silence of the lambs; schindler's list; braveheart; rocky; casablanca",
    tooclever:
      'moonlight; parasite; everything everywhere all at once|eeaao; oppenheimer; the artist; birdman; spotlight; nomadland',
    schooler:
      'gone with the wind; lawrence of arabia; ben-hur; the sound of music; west side story; the apartment; the sting; the godfather part ii|godfather part ii; one flew over the cuckoo\'s nest; annie hall; the deer hunter; amadeus; platoon; rain man; dances with wolves; unforgiven; the english patient; american beauty; a beautiful mind; chicago; million dollar baby; the departed; no country for old men; slumdog millionaire; the hurt locker; the king\'s speech; argo; 12 years a slave; green book; anora',
    rare:
      "wings; the broadway melody; all quiet on the western front; grand hotel; it happened one night; mutiny on the bounty; the great ziegfeld; the life of emile zola; you can't take it with you; rebecca; how green was my valley; mrs miniver; going my way; the lost weekend; the best years of our lives; gentleman's agreement; hamlet; all the king's men; all about eve; an american in paris; the greatest show on earth; from here to eternity; on the waterfront; marty; around the world in 80 days",
    deepcut:
      'cavalcade; gigi; tom jones; a man for all seasons; in the heat of the night; oliver!; midnight cowboy; patton; the french connection; kramer vs kramer|kramer versus kramer; ordinary people; chariots of fire; gandhi; terms of endearment; out of africa; the last emperor; driving miss daisy; shakespeare in love; crash',
    pearl: 'cimarron',
  }),

  makePrompt('disney-movie', 'Name a Disney animated movie', {
    plankton:
      'frozen; the lion king|lion king; aladdin; beauty and the beast; cinderella; snow white and the seven dwarfs|snow white; the little mermaid; moana; tangled; mulan',
    tooclever:
      'bambi; dumbo; pinocchio; peter pan; the jungle book; sleeping beauty; the hunchback of notre dame; hercules; tarzan; lilo and stitch|lilo & stitch',
    schooler:
      "the princess and the frog; wreck-it ralph|wreck it ralph; zootopia; big hero 6|big hero six; encanto; the aristocats; robin hood; the rescuers; the fox and the hound; the great mouse detective; oliver and company; atlantis the lost empire|atlantis; treasure planet; brother bear; home on the range; chicken little; meet the robinsons; bolt; winnie the pooh",
    rare:
      "fantasia; alice in wonderland; lady and the tramp; 101 dalmatians|one hundred and one dalmatians; the sword in the stone; the many adventures of winnie the pooh; the rescuers down under; dinosaur; the emperor's new groove|emperors new groove; frozen ii|frozen 2",
    deepcut:
      'saludos amigos; the three caballeros; make mine music; fun and fancy free; melody time; the adventures of ichabod and mr toad; the reluctant dragon; song of the south',
    pearl: 'the black cauldron',
  }),

  makePrompt('tv-sitcom', 'Name a sitcom', {
    plankton:
      'friends; the office; seinfeld; the simpsons; how i met your mother; the big bang theory; brooklyn nine-nine; modern family; the fresh prince of bel-air; everybody loves raymond',
    tooclever:
      "arrested development; community; parks and recreation; 30 rock; the good place; rick and morty; bojack horseman; fleabag; ted lasso; schitt's creek",
    schooler:
      'cheers; frasier; will and grace; scrubs; malcolm in the middle; two and a half men; new girl; the mindy project; superstore; the middle; home improvement; full house; family matters; saved by the bell; boy meets world; sabrina the teenage witch; the nanny; roseanne; married with children; the cosby show; the jeffersons; all in the family; mash; happy days; three\'s company',
    rare:
      "the mary tyler moore show; the dick van dyke show; i love lucy; the honeymooners; the andy griffith show; the brady bunch; the partridge family; the wonder years; veep; silicon valley; the it crowd; peep show; the inbetweeners; black books; father ted; derry girls; the thick of it; yes minister; blackadder; faulty towers",
    deepcut:
      'are you being served; keeping up appearances; only fools and horses; the young ones; red dwarf; the league of gentlemen; the mighty boosh; garth marenghi\'s darkplace; nathan barley; extras',
    pearl: 'snuff box',
  }),

  makePrompt('video-game', 'Name a video game', {
    plankton:
      'minecraft; tetris; super mario bros; the legend of zelda; pac-man; fortnite; grand theft auto v; call of duty; pokemon; sonic the hedgehog',
    tooclever:
      'dark souls; elden ring; the witcher 3; red dead redemption 2; half-life; portal; bioshock; hollow knight; celeste; undertale',
    schooler:
      'super mario 64; mario kart; super smash bros; animal crossing; the sims; league of legends; world of warcraft; overwatch; counter-strike; valorant; dota 2; starcraft; diablo; god of war; the last of us; uncharted; horizon zero dawn; spider-man; batman arkham; assassin\'s creed; far cry; battlefield; halo; gears of war; resident evil',
    rare:
      'silent hill; metal gear solid; final fantasy; dragon quest; kingdom hearts; persona; mass effect; fallout; skyrim; oblivion; doom; wolfenstein; quake; bloodborne; sekiro; nier automata; nioh; monster hunter; devil may cry; bayonetta; metroid; castlevania; mega man; kirby; donkey kong; fire emblem; xenoblade; chrono trigger; earthbound; star fox',
    deepcut:
      'pikmin; splatoon; wii sports; guitar hero; rock band; dance dance revolution; beat saber; among us; fall guys; rocket league; apex legends; pubg; escape from tarkov; rust; factorio; satisfactory; rimworld; dwarf fortress; stardew valley; terraria; slay the spire; balatro; kentucky route zero; disco elysium; planescape torment',
    pearl: 'outer wilds',
  }),

  makePrompt('shakespeare-play', 'Name a Shakespeare play', {
    plankton:
      'romeo and juliet; hamlet; macbeth; a midsummer night\'s dream; othello; king lear; the tempest; julius caesar; twelfth night; the merchant of venice',
    tooclever:
      'titus andronicus; troilus and cressida; timon of athens; pericles prince of tyre; the two noble kinsmen',
    schooler:
      'much ado about nothing; as you like it; the taming of the shrew; the comedy of errors; richard iii; henry v; richard ii; antony and cleopatra; the winter\'s tale; measure for measure; love\'s labour\'s lost; the merry wives of windsor',
    rare:
      'henry iv part 1|henry iv part one; henry iv part 2|henry iv part two; henry vi part 1|henry vi part one; henry vi part 2|henry vi part two; henry vi part 3|henry vi part three; henry viii; king john; coriolanus',
    deepcut: 'cymbeline; the two gentlemen of verona',
    pearl: "all's well that ends well",
  }),

  makePrompt('star-wars-character', 'Name a Star Wars character', {
    plankton:
      'luke skywalker; darth vader; princess leia|leia; han solo; yoda; obi-wan kenobi|obi wan kenobi; chewbacca; r2-d2|r2d2; c-3po|c3po; darth maul',
    tooclever:
      'jar jar binks; admiral ackbar; wedge antilles; boba fett; jango fett; mace windu; qui-gon jinn|qui gon jinn; padme amidala|padme; count dooku; general grievous',
    schooler:
      'anakin skywalker; kylo ren; rey; finn; poe dameron; bb-8|bb8; emperor palpatine|palpatine; darth sidious; grand moff tarkin|tarkin; lando calrissian; jabba the hutt; admiral holdo; rose tico; jyn erso; cassian andor; director krennic; maz kanata; snoke; captain phasma; ahsoka tano',
    rare:
      'asajj ventress; savage opress; pre vizsla; bo-katan kryze; cad bane; hondo ohnaka; hera syndulla; kanan jarrus; ezra bridger; sabine wren; zeb orrelios; chopper; grand admiral thrawn|thrawn; agent kallus; the grand inquisitor; fifth brother; seventh sister; reva; cal kestis; cere junda; trilla suduri; merrin; greez; bd-1',
    deepcut:
      'darth bane; darth plagueis; darth revan; darth malak; darth nihilus; darth traya; darth sion; meetra surik; bastila shan; carth onasi; atton rand; visas marr; mission vao; zaalbar; jolee bindo; canderous ordo; brianna; mira; bao-dur; hanharr; goto; t3-m4; hk-47; hk-50; hk-51; hk-55',
    pearl: 'kreia',
  }),

  makePrompt('harry-potter-character', 'Name a Harry Potter character', {
    plankton:
      'harry potter; hermione granger; ron weasley; albus dumbledore|dumbledore; voldemort|tom riddle; rubeus hagrid|hagrid; severus snape|snape; draco malfoy; sirius black; dobby',
    tooclever:
      'neville longbottom; luna lovegood; ginny weasley; fred weasley; george weasley; minerva mcgonagall|mcgonagall; bellatrix lestrange; lucius malfoy; narcissa malfoy; peter pettigrew|wormtail',
    schooler:
      'hedwig; buckbeak; kreacher; alastor moody|mad-eye moody; remus lupin; nymphadora tonks|tonks; kingsley shacklebolt; arthur weasley; molly weasley; percy weasley; charlie weasley; bill weasley; fleur delacour; cedric diggory; cho chang; dean thomas; seamus finnigan; parvati patil; lavender brown',
    rare:
      'quirrell|professor quirrell; gilderoy lockhart|professor lockhart; horace slughorn|professor slughorn; sybill trelawney|professor trelawney; pomona sprout|professor sprout; filius flitwick|professor flitwick; madam pomfrey; madam hooch; argus filch|filch; mrs norris; peeves; the bloody baron; the fat friar; the grey lady; nearly headless nick; the sorting hat; griphook; garrick ollivander|ollivander; mundungus fletcher',
    deepcut:
      'winky; hokey; merope gaunt; marvolo gaunt; morfin gaunt; tom riddle sr; frank bryce; bertha jorkins; barty crouch jr|bartemius crouch jr; barty crouch sr; ludo bagman; cornelius fudge; dolores umbridge; rufus scrimgeour; pius thicknesse; amelia bones; susan bones; hannah abbott; ernie macmillan; justin finch-fletchley; zacharias smith; marietta edgecombe',
    pearl: 'hepzibah smith',
  }),

  makePrompt('movie-soundtrack-song', 'Name a song from a Disney, Pixar, DreamWorks, Illumination, Sony or Blue Sky animated movie', {
    plankton:
      'let it go; hakuna matata; circle of life; a whole new world; under the sea; beauty and the beast; can you feel the love tonight; part of your world; reflection; how far i\'ll go',
    tooclever:
      'you\'ve got a friend in me; remember me; when she loved me; i see the light; almost there; dig a little deeper; friends on the other side; my funny friend and me; i\'m still standing; can\'t stop the feeling',
    schooler:
      'be our guest; gaston; kiss the girl; poor unfortunate souls; colors of the wind; just around the riverbend; go the distance; zero to hero; i won\'t say i\'m in love; a dream is a wish your heart makes; bibbidi bobbidi boo; once upon a dream; when you wish upon a star; heigh-ho; someday my prince will come; whistle while you work; you\'re welcome; shiny; we know the way; do you want to build a snowman; love is an open door; in summer; for the first time in forever; into the unknown; show yourself; all is found',
    rare:
      'strange things; i will go sailing no more; if i didn\'t have you; we belong together; un poco loco; la llorona; everyone knows juanita; the world es mi familia; proud corazon; hallelujah; i\'m a believer; all star; holding out for a hero; livin\' la vida loca; when you believe; deliver us; the plagues; through heaven\'s eyes; el dorado; it\'s tough to be a god; here i am; you can\'t take me; real in rio; hot wings; fly love; pretty bird; sunflower; way up; familia; what\'s up danger',
    deepcut:
      'fairy godmother song; welcome to duloc; the best years of our lives; kung fu fighting; bad; true colors; get back up again; hair up; move your feet; happy; just a cloud away; faith; golden slumbers; the zing; better when i\'m dancin\'; home',
    pearl: 'royal pain',
  }),

  makePrompt('beatles-song', 'Name a Beatles song', {
    plankton:
      'hey jude; let it be; yesterday; come together; here comes the sun; something; help; a hard day\'s night; twist and shout; all you need is love',
    tooclever:
      'revolution 9; wild honey pie; dig a pony; maxwell\'s silver hammer; octopus\'s garden; yellow submarine; when i\'m sixty-four; ob-la-di ob-la-da; rocky raccoon; dear prudence',
    schooler:
      'across the universe; blackbird; norwegian wood; in my life; eleanor rigby; penny lane; strawberry fields forever; lucy in the sky with diamonds; a day in the life; sgt pepper\'s lonely hearts club band; with a little help from my friends; get back; don\'t let me down; the ballad of john and yoko; lady madonna; michelle; girl; ticket to ride; drive my car; paperback writer; rain; now and then; free as a bird; real love',
    rare:
      'i am the walrus; hello goodbye; back in the ussr; while my guitar gently weeps; happiness is a warm gun; i want you she\'s so heavy; here there and everywhere; for no one; got to get you into my life; taxman; love you to; tomorrow never knows; within you without you; blue jay way; only a northern song; it\'s all too much; hey bulldog; the fool on the hill; magical mystery tour; all together now',
    deepcut:
      'you know my name look up the number; christmas time is here again; i me mine; dig it; maggie mae; three cool cats; the sheik of araby; searchin\'; besame mucho; til there was you; please mr postman; roll over beethoven; money; you really got a hold on me; devil in her heart; anna; chains; boys; baby it\'s you; a taste of honey; mr moonlight; p.s. i love you; love me do; please please me; from me to you; she loves you; i want to hold your hand; can\'t buy me love; eight days a week',
    pearl: 'what\'s the new mary jane',
  }),
]
