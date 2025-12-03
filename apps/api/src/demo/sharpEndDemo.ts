import { PrismaClient } from '../../generated/prisma';

export const SHARP_END_DEMO_KEY = 'sharp-end-demo-project';

const prologueContent = `THE SHARP END
PROLOGUE

Part I: The Architect
September 1995
The Black Dog Quarry, Derbyshire

The drill made a sound like a dentist boring into a rotten molar. A high-pitched, mechanical whine that bounced off the amphitheatre of wet limestone and died in the stagnant air.

Julian Sterling stopped, his thumb hovering over the trigger. He held his breath, waiting for the echo to fade, waiting to hear if anyone was walking the perimeter fence above.

Silence. Just the drip of water from the overhang, hitting the rusted carcass of a crushed Morris Minor on the quarry floor. Plink. Plink. Plink.

Jules exhaled, a plume of white vapour ghosting from his lips. It was unseasonably cold for September, the kind of damp chill that settles in the marrow and refuses to leave. He wiped a smear of white dust from his cheek with the back of a gloved hand. His heart was hammering against his ribs, a frantic, bird-like rhythm that had nothing to do with exertion and everything to do with shame.

He looked up at the wall.

To the uninitiated, the quarry was an eyesore—a jagged scar in the rolling green of the Peak District, hidden behind a veil of hawthorn and barbed wire. It was a place where industry had chewed up the earth and spat it out. The rock was "choss"—loose, unstable, liable to explode if you looked at it wrong. It was a cathedral of rot.

But to Jules, it was the only place left where he could still be a god.

"Come on," he whispered, his voice cracking. "Just get it done."

He was twenty-two years old, the Captain of the University of Sheffield Climbing Club, a man whose name was whispered in the Hallamshire Arms with a mixture of envy and reverence. He drove a VW van, wore sponsorship-level Gore-Tex, and had a jawline that could cut glass. He was the golden boy.

He was also finished.`;

const chapter1Content = `THE SHARP END
CHAPTER ONE: FRICTION

October 1995
Stanage Edge, The Peak District

The Ford Transit minibus smelled of wet dog, stale lager, and the specific, sweet-rot scent of unwashed synthetic fleece.

Liam sat in the back, his knees pressed against the rusted metal of the wheel arch, vibrating in time with the engine. The window was fogged up with condensation from twelve hungover students, but through the smeary glass, he could see the world turning grey. The sprawling, post-industrial grime of Sheffield had given way to the bleak, open expanse of the moors.

"Turn it up!" someone shouted from the front.

The driver—a second-year with dreadlocks and pupils like pinpricks—cranked the volume knob. Common People by Pulp blared out of the blown speakers, the synth line fighting a losing battle against the rattle of the suspension.

Liam closed his eyes. His head was throbbing. He wasn't used to drinking Stones Bitter, and he certainly wasn't used to drinking six pints of it on a Friday night while Julian Sterling held court, dissecting the ethics of retro-bolting with the fervor of a preacher.

"You alright, fresher?"

Liam opened his eyes. Gaz was sitting opposite him. The Trad purist looked exactly the same as he had in the pub: military surplus jumper, heavy eyelids, an expression of mild disgust. He was eating a cold tin of rice pudding with a spoon he'd pulled from his pocket.

"Fine," Liam lied. "Just tired."

"Nervous," Gaz corrected. He scraped the bottom of the tin. "You should be. The grit is greasy today. Conditions are garbage."`;

const chapter2Content = `THE SHARP END
CHAPTER TWO: RAZOR'S EDGE

November 1995
Dinorwic Slate Quarries, North Wales

If the Peak District was a fortress, North Wales was a graveyard.

The minibus rattled into the pass of Llanberis under a sky that looked like a bruised knuckle. To the left, the Snowdon massif was buried in cloud. To the right, the Dinorwic slate quarries tore open the side of the mountain—a terrifying, vertical labyrinth of grey terraces, rusted chains, and scree slopes that hissed like snakes when the wind hit them.

"It looks like Mordor," Liam said, pressing his forehead against the cold glass.

"It's better than Mordor," Gaz muttered from the seat behind him. "Mordor didn't have a chippy."

Gaz was in a foul mood. The heater in the van had died somewhere near Chester, and for the last two hours, the only warmth had come from the friction of their collective shivering and the incandescent rage of the driver trying to navigate the A55 in driving rain.

Jules, however, was electric. He sat in the front passenger seat, turning round to address the huddled masses in the back, a road map spread over his knees like a battle plan.

"Right," Jules shouted, his voice cracking with caffeine energy. "Forget the weather. Slate dries instantly. It's hydrophobic. We're going to the Australia Level. I want to look at Coming Up For Air. Classic E6. Bold. Technical. Beautiful."`;

const chapter3Content = `THE SHARP END
CHAPTER THREE: PLASTIC & DUST

December 1995
The Foundry Climbing Centre, Sheffield

The Foundry didn't smell like the outdoors. It smelled of fibreglass resin, athlete's foot powder, and the burning electrical ozone of the industrial heaters that hung from the ceiling like dormant bombs.

It was a converted steelworks, a cavernous brick cathedral dedicated to the new religion of plastic pulling. In 1995, this was the epicentre of UK training. The walls were plywood, coated in textured paint, covered in bright, neon-coloured resin holds that looked like psychedelic sweeties.

Techno thumped from the speakers—The Prodigy, aggressive and repetitive.

Liam hung by his fingertips from a green overhanging problem, his arms shaking. The "pump" was agonizing. His forearms felt like they had been injected with concrete. The lactic acid burned so hot it felt like his veins were glowing.

"Breathe, fresher!" Sarah shouted from the mat below. "Heel hook! Use your heel!"

Liam threw his right leg up, hooking his heel over a yellow blob of plastic. He pulled. His hamstring cramped, a sharp knot of pain, but he locked his arm and reached for the final hold.

He slapped it. Held it. Dropped.`;

const getWordCount = (content: string) => content.trim().split(/\s+/).filter(Boolean).length;

const demoProject = {
  title: 'The Sharp End — Demo Project',
  description:
    'Follow Liam Walker through the University of Sheffield Climbing Club in this noir climbing thriller. Explore chapters, references, characters, and locations pre-loaded for you.',
};

const demoChapters = [
  {
    title: 'Prologue',
    chapterNumber: 0,
    content: prologueContent,
    status: 'polished',
    highestScore: 9.2,
    lastScore: 9.2,
  },
  {
    title: 'Chapter 1: Friction',
    chapterNumber: 1,
    content: chapter1Content,
    status: 'edited',
    lastScore: 8.8,
    highestScore: null,
  },
  {
    title: "Chapter 2: Razor's Edge",
    chapterNumber: 2,
    content: chapter2Content,
    status: 'edited',
    lastScore: 8.5,
    highestScore: null,
  },
  {
    title: 'Chapter 3: Plastic & Dust',
    chapterNumber: 3,
    content: chapter3Content,
    status: 'draft',
    lastScore: null,
    highestScore: null,
  },
];

const demoCharacters = [
  {
    name: 'Liam Walker',
    summary: 'First-year student from Leeds. Working-class, observant, and newly obsessed with climbing.',
    fullProfile:
      "Liam is an outsider craving belonging. Quiet, watchful, and gifted on the wall, he becomes the witness to Jules Sterling's rise and fall.",
    structuredData: {
      age: 19,
      origin: 'Leeds',
      traits: ['observant', 'introverted', 'loyal'],
      skills: ['natural climber', 'perception', 'endurance'],
    },
    metadata: {
      role: 'protagonist',
      archetype: 'The Witness',
    },
  },
  {
    name: 'Julian "Jules" Sterling',
    summary: 'Charismatic Captain of the climbing club. Brilliant, brittle, and terrified of irrelevance.',
    fullProfile:
      "Jules performs invincibility but hides a crumbling confidence. He will bend ethics to cement his legend.",
    structuredData: {
      age: 22,
      origin: 'Surrey',
      traits: ['charismatic', 'manipulative', 'perfectionist'],
      skills: ['leadership', 'technical climbing'],
    },
    metadata: {
      role: 'catalyst',
      archetype: 'Fallen Idol',
    },
  },
  {
    name: 'Gareth "Gaz"',
    summary: 'Trad purist who treats climbing as a moral code. Gruff but principled.',
    fullProfile:
      'Gaz rejects hype and sponsorship, preferring suffering and purity. He becomes the conscience Liam needs.',
    structuredData: {
      age: 24,
      origin: 'Unknown',
      traits: ['abrasive', 'ethical', 'fearless'],
      skills: ['trad climbing', 'mentorship'],
    },
    metadata: {
      role: 'mentor',
      archetype: 'The Purist',
    },
  },
  {
    name: 'Sarah Jenkins',
    summary: 'Gear Secretary and engineering student. The pragmatic brains of the club.',
    fullProfile:
      "Sarah keeps the club running with spreadsheets, tape, and sheer will. She sees through Jules' charm.",
    structuredData: {
      age: 21,
      origin: 'Bristol',
      traits: ['analytical', 'protective', 'witty'],
      skills: ['engineering', 'rope rescue', 'instruction'],
    },
    metadata: {
      role: 'truth teller',
      archetype: 'The Architect',
    },
  },
];

const demoLocations = [
  {
    name: 'The Hallamshire Arms ("The Pit")',
    summary: 'Dark Sheffield pub that serves as USCC HQ.',
    fullProfile:
      'Walls stained with nicotine, jukebox locked to Britpop, and a noticeboard layered with route topos. The Pit is where routes are debated and reputations built.',
    metadata: {
      type: 'pub',
      location: 'Crookes, Sheffield',
      significance: 'Club HQ',
    },
  },
  {
    name: 'Stanage Edge',
    summary: 'Four-mile gritstone escarpment — the heart of British trad.',
    fullProfile:
      'Rough gritstone, screaming winds, and queues beneath the classics. Stanage is the crucible where Liam proves he belongs.',
    metadata: {
      type: 'crag',
      location: 'Peak District',
      significance: 'First big test for Liam',
    },
  },
  {
    name: 'The Shelter Stone',
    summary: 'Highland bivvy cave. Freezing, legendary, and ultimately fatal for Jules.',
    fullProfile:
      'An ice-lashed boulder cave that hums with wind. No tourists, no safety net — only commitment.',
    metadata: {
      type: 'mountain bivvy',
      location: 'Cairngorms',
      significance: 'Climax location',
    },
  },
  {
    name: 'The Black Dog Quarry',
    summary: "Illicit limestone quarry housing Jules' secret project.",
    fullProfile:
      "A skeletal ruin of industry with bolted lines Jules will do anything to claim. The crime scene for the chiseled hold.",
    metadata: {
      type: 'quarry',
      location: 'Stoney Middleton',
      significance: 'Mystery catalyst',
    },
  },
];

const demoReferences = [
  {
    fileName: 'story-outline.md',
    fileUrl: '/references/story-outline.md',
    fileSize: 1800,
    category: 'story_canon',
    parsedText: `The Sharp End - Story Outline

Genre: Historical Fiction / Mystery / Noir
Setting: University of Sheffield Climbing Club, 1995-1996
Atmosphere: Britpop, damp fleece, ethical debates over bolts

Core Conflict:
Trad ethics vs. ego. Jules chips a hold to secure his place in climbing lore, then dies during a winter ascent. Liam must decide whether to expose him.

Themes:
- Friction (physical + social)
- Legacy vs. truth
- Working-class hunger vs. privileged entitlement`,
  },
  {
    fileName: 'style-guide.md',
    fileUrl: '/references/style-guide.md',
    fileSize: 1400,
    category: 'style_guide',
    parsedText: `The Sharp End - Style Guide

Tone: Noir climbing thriller. Present-tense immediacy with tactile sensory detail.

Lexicon:
- Grit, choss, runout, RP, whipper
- Britpop soundtrack references (Pulp, Oasis, Massive Attack)

POV:
- Mostly Liam, tight limited.
- Occasional third-person glimpses for Jules (unreliable).

Formatting:
- Use scene headers for major location shifts.
- Keep dialogue punchy; characters speak in Sheffield slang where appropriate.`,
  },
];

export async function ensureSharpEndDemoProject(prisma: PrismaClient, userId: string) {
  const existing = await prisma.project.findFirst({
    where: { userId, demoProjectKey: SHARP_END_DEMO_KEY },
  });

  if (existing) {
    return existing;
  }

  return prisma.$transaction(async (tx) => {
    const project = await tx.project.create({
      data: {
        userId,
        title: demoProject.title,
        description: demoProject.description,
        status: 'active',
        demoProjectKey: SHARP_END_DEMO_KEY,
      },
    });

    for (const chapter of demoChapters) {
      await tx.chapter.create({
        data: {
          projectId: project.id,
          title: chapter.title,
          chapterNumber: chapter.chapterNumber,
          content: chapter.content,
          wordCount: getWordCount(chapter.content),
          status: chapter.status,
          highestScore: chapter.highestScore ?? undefined,
          lastScore: chapter.lastScore ?? undefined,
          currentVersion: 1,
        },
      });
    }

    for (const character of demoCharacters) {
      await tx.character.create({
        data: {
          userId,
          projectId: project.id,
          name: character.name,
          summary: character.summary,
          fullProfile: character.fullProfile,
          structuredData: JSON.stringify(character.structuredData),
          metadata: JSON.stringify(character.metadata),
        },
      });
    }

    for (const location of demoLocations) {
      await tx.location.create({
        data: {
          userId,
          projectId: project.id,
          name: location.name,
          summary: location.summary,
          fullProfile: location.fullProfile,
          metadata: JSON.stringify(location.metadata),
        },
      });
    }

    for (const reference of demoReferences) {
      await tx.reference.create({
        data: {
          projectId: project.id,
          fileName: reference.fileName,
          fileUrl: reference.fileUrl,
          fileSize: reference.fileSize,
          category: reference.category,
          parsedText: reference.parsedText,
        },
      });
    }

    return project;
  });
}
