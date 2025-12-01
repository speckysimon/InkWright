import { PrismaClient } from '../generated/prisma';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create test users
  console.log('Creating users...');
  
  const passwordHash = await bcrypt.hash('password123', 10);

  const user1 = await prisma.user.upsert({
    where: { email: 'william@inkwright.com' },
    update: {},
    create: {
      email: 'william@inkwright.com',
      passwordHash,
      name: 'William Hale',
      role: 'writer',
      subscriptionPlan: 'gold',
      tokensLimit: 150000,
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'izabella@inkwright.com' },
    update: {},
    create: {
      email: 'izabella@inkwright.com',
      passwordHash,
      name: 'Izabella Szőlőssy',
      role: 'writer',
      subscriptionPlan: 'silver',
      tokensLimit: 50000,
    },
  });

  console.log(`✓ Created users: ${user1.name}, ${user2.name}`);

  // Create user settings
  await prisma.userSettings.upsert({
    where: { userId: user1.id },
    update: {},
    create: {
      userId: user1.id,
      preferredLanguage: 'en-GB',
      responseStyle: 'detailed',
      theme: 'dark',
    },
  });

  // Create a series
  console.log('Creating series...');
  const series = await prisma.series.create({
    data: {
      name: 'The Danube Chronicles',
      description: 'Historical fiction trilogy set on the Hungarian frontier in the 16th century',
      userId: user1.id,
    },
  });

  console.log(`✓ Created series: ${series.name}`);

  // Create projects (books in series)
  console.log('Creating projects...');
  
  const project1 = await prisma.project.create({
    data: {
      title: 'Book 1: The Fog Over Komárom',
      description: 'The first book in The Danube Chronicles trilogy',
      userId: user1.id,
      seriesId: series.id,
      bookNumber: 1,
    },
  });

  const project2 = await prisma.project.create({
    data: {
      title: 'Book 2: The Siege',
      description: 'The second book in The Danube Chronicles trilogy',
      userId: user1.id,
      seriesId: series.id,
      bookNumber: 2,
    },
  });

  console.log(`✓ Created projects: ${project1.title}, ${project2.title}`);

  // Create chapters
  console.log('Creating chapters...');
  
  const chapter1 = await prisma.chapter.create({
    data: {
      projectId: project1.id,
      title: 'Chapter 1: The Awakening',
      chapterNumber: 1,
      content: `The fog clung to the Danube like a shroud. Komárom's stone walls rose from the mist, torches flickering along the battlements like distant stars in a grey dawn.

William Hale guided his barge through the treacherous shallows, the fortress looming ahead like a sleeping beast. The river was his road now, had been for six years since he'd left England behind. Six years of carrying grain, wine, and lumber to the frontier fortresses that held the line against the Ottoman tide.

"Easy now," he muttered to himself, adjusting the rudder as the current tried to pull him toward the rocks. The Danube was treacherous here, where it split and coiled around Komárom's foundations.

A horn sounded from the walls. They'd seen him. Good. He'd rather not be mistaken for a Turkish scout in this damned fog.

The barge scraped against the wharf with a hollow thud. William secured the lines with practiced efficiency, his hands moving automatically while his mind was already on the next task. Unload, collect payment, move on. That was the rhythm of his life now.

"You're late, Hale." The voice came from above, sharp as a blade.

William looked up to see Captain Fekete standing on the wharf, arms crossed, face set in its usual scowl. The man had the look of someone who'd been born angry and had spent his life perfecting it.

"The fog," William said simply. No point in elaborate explanations. Fekete wouldn't care.

"The fog," Fekete repeated, his tone mocking. "Always an excuse with you English. Unload quickly. The castellan wants his grain before noon."

William bit back a response. Six years on the frontier had taught him when to speak and when to stay silent. This was a staying silent moment.

He began hauling sacks onto the wharf, his muscles protesting the familiar strain. Each sack was a small fortune in grain, desperately needed by the garrison. The frontier was always hungry, always wanting.

As he worked, he noticed the increased activity on the walls. More soldiers than usual. More tension in the air. Something had changed.

"Trouble?" he asked, nodding toward the battlements.

Fekete's scowl deepened. "Ottoman scouts. Three days ago. They're watching us."

William paused, a sack of grain balanced on his shoulder. "How many?"

"Enough." Fekete spat on the ground. "Mind your business, Englishman. Deliver your grain and leave. This is frontier business."

But William had learned to read the signs. The extra guards, the nervous energy, the way Fekete's hand kept drifting to his sword hilt. This wasn't just routine vigilance.

This was fear.

And on the Danube frontier, fear meant only one thing: the Ottomans were coming.`,
      wordCount: 456,
      status: 'polished',
      highestScore: 9.4,
      lastScore: 9.4,
      currentVersion: 3,
    },
  });

  const chapter2 = await prisma.chapter.create({
    data: {
      projectId: project1.id,
      title: 'Chapter 2: The Iron Lady of Pat',
      chapterNumber: 2,
      content: `The ride to Pat took William three hours, following the river road southeast through country that grew more dangerous with each passing mile.

He'd heard of Izabella Szőlőssy before he met her. Everyone on the frontier had. "The Iron Lady of Pat," they called her, though never to her face. A noblewoman who managed her own estate, trained with weapons, and refused to remarry despite pressure from every direction.

The Szőlőssy manor rose from the riverside like a statement of defiance. Not grand, but solid. Built to last, built to resist.

William found her in the orchard, supervising the harvest with the same intensity a general might bring to a battle. She turned as he approached, and he was struck by the sharpness in her eyes. This was a woman who missed nothing.

"William Hale," she said. Not a question. She knew who he was.

"Lady Szőlőssy." He inclined his head respectfully.

"Just Izabella." She wiped her hands on her apron, a gesture so practical it made him smile. "You bring news from Komárom?"

"Ottoman scouts. Three days ago."

Her expression didn't change, but something shifted in her posture. A tightening, a readiness. "How many?"

"Fekete wouldn't say. But enough to worry him, and that man doesn't worry easily."

Izabella nodded slowly, her gaze drifting toward the river. "They're testing us. Seeing how we respond. How prepared we are."

"And are we? Prepared?"

She looked at him then, really looked at him, and he saw the weight she carried. The responsibility for this land, these people, this fragile peace.

"We're never prepared enough," she said quietly. "But we endure. We always endure."

A child's voice called from the manor. Izabella's expression softened, just for a moment, before the iron returned.

"My daughter, Lúcia. She's ten now. Old enough to understand what's coming." She paused. "Too young to have to."

William understood. The frontier took childhood away too soon.

"I need to ask you something," Izabella said, her voice dropping. "Fekete has been... difficult lately. Demanding more taxes, more grain, more everything. But the protection he promises? It grows thinner by the day."

"You think he's corrupt?"

"I think he's afraid. And afraid men make dangerous choices." She met his eyes. "I need someone I can trust. Someone who moves between the fortresses, who sees things, hears things. Someone who isn't bound by the usual chains of loyalty and fear."

"You're asking me to spy."

"I'm asking you to keep your eyes open. And to tell me what you see."

William considered this. It was dangerous. It was probably foolish. It would certainly complicate his life.

But he looked at this woman, standing in her orchard, carrying the weight of her people's survival, and he knew his answer.

"I'll do it," he said.

Izabella smiled then, a real smile that transformed her face. "Good. Then we have work to do."`,
      wordCount: 512,
      status: 'edited',
      lastScore: 8.7,
      currentVersion: 2,
    },
  });

  const chapter3 = await prisma.chapter.create({
    data: {
      projectId: project1.id,
      title: 'Chapter 3: Betrayal at Dawn',
      chapterNumber: 3,
      content: `The attack came at dawn, as William had feared it would.

He was on the river when the first screams reached him, carried on the morning mist. Pat was burning.

William drove the barge toward shore with desperate strength, his mind racing. Izabella. Lúcia. The villagers who'd welcomed him, fed him, trusted him.

The scene that greeted him was chaos. Ottoman raiders, a dozen of them, moving through the village with brutal efficiency. But something was wrong. They knew exactly where to strike, which buildings held grain, which families had valuables worth taking.

Someone had told them.

William grabbed his crossbow and moved toward the manor. He found Izabella in the courtyard, her short blade already bloody, three raiders dead at her feet. She was protecting the doorway where her children sheltered inside.

"About time, Englishman," she gasped, parrying another attack.

William's bolt took the raider in the chest. "Better late than never."

They fought side by side, and William understood why they called her the Iron Lady. She moved with deadly efficiency, no wasted motion, no hesitation. This was a woman who'd been preparing for this moment her entire life.

The raiders broke and ran when the village militia finally arrived. But the damage was done. Three dead, a dozen wounded, half the harvest stolen or burned.

And William had seen something that made his blood run cold.

"Fekete's men were here," he told Izabella as they surveyed the damage. "I saw their tracks. They were watching, but they didn't help."

Izabella's face went very still. "You're certain?"

"I'm certain."

She looked toward Komárom, visible in the distance, and her expression hardened into something terrible.

"Then we know who betrayed us," she said quietly. "And we know what we have to do."

William felt the weight of that moment. They were crossing a line. Once crossed, there would be no going back.

"Are you with me?" Izabella asked.

William thought of the dead villagers, the burning homes, the children who'd lost parents today. He thought of Fekete's smug face, his casual cruelty, his corruption.

"I'm with you," he said.

"Good." Izabella's hand found his, squeezed once. "Because this is just the beginning."`,
      wordCount: 398,
      status: 'draft',
      currentVersion: 1,
    },
  });

  console.log(`✓ Created ${3} chapters`);

  // Create chapter versions
  await prisma.chapterVersion.create({
    data: {
      chapterId: chapter1.id,
      versionNumber: 1,
      content: 'Initial draft content...',
      wordCount: 350,
      status: 'draft',
      score: 7.2,
      changeNote: 'Initial draft',
    },
  });

  await prisma.chapterVersion.create({
    data: {
      chapterId: chapter1.id,
      versionNumber: 2,
      content: 'Revised content with better pacing...',
      wordCount: 420,
      status: 'edited',
      score: 8.5,
      changeNote: 'Improved pacing and dialogue',
    },
  });

  // Create series-wide characters
  console.log('Creating characters...');
  
  const william = await prisma.character.create({
    data: {
      seriesId: series.id,
      userId: user1.id,
      name: 'William Hale',
      summary: 'English bargeman on the Danube frontier, pragmatic and wary',
      fullProfile: `William Hale is a 49-year-old English bargeman who has spent six years on the Danube frontier. Pragmatic, wary, and skilled at reading dangerous situations, he serves as a vital link between the frontier fortresses. His past in England remains mysterious, but his competence and reliability have earned him respect among the frontier communities.`,
      structuredData: JSON.stringify({
        age: 49,
        origin: 'England',
        occupation: 'Bargeman',
        traits: ['pragmatic', 'wary', 'reliable', 'observant'],
        skills: ['river navigation', 'crossbow', 'reading situations'],
      }),
      metadata: JSON.stringify({
        age: 49,
        gender: 'male',
        role: 'protagonist',
        traits: ['pragmatic', 'wary', 'skilled'],
      }),
    },
  });

  const izabella = await prisma.character.create({
    data: {
      seriesId: series.id,
      userId: user1.id,
      name: 'Izabella Szőlőssy',
      summary: 'Hungarian noblewoman, estate manager, and covert fighter - the Iron Lady of Pat',
      fullProfile: `Izabella Szőlőssy, 43, is a Hungarian noblewoman who defies convention. Born to minor border nobility, she was secretly trained in combat and now manages the Szőlőssy estate with fierce independence. Known as "the Iron Lady of Pat," she is fiercely protective of her land and people, quick-tempered but unshakeably loyal. A widow with two children, she carries the weight of frontier survival on her shoulders.`,
      structuredData: JSON.stringify({
        age: 43,
        origin: 'Patince, Hungary',
        occupation: 'Estate Manager',
        traits: ['independent', 'fierce', 'protective', 'choleric'],
        skills: ['short-blade fighting', 'estate management', 'horsemanship'],
        family: ['Lúcia (daughter, 10)', 'Máté (son, 7)'],
      }),
      metadata: JSON.stringify({
        age: 43,
        gender: 'female',
        role: 'deuteragonist',
        traits: ['fierce', 'independent', 'protective'],
      }),
    },
  });

  console.log(`✓ Created characters: ${william.name}, ${izabella.name}`);

  // Create series-wide locations
  console.log('Creating locations...');
  
  const komarom = await prisma.location.create({
    data: {
      seriesId: series.id,
      userId: user1.id,
      name: 'Komárom Fortress',
      summary: 'Critical Habsburg frontier strongpoint on the Danube, chronically underfunded but vital',
      fullProfile: `Komárom Fortress is a critical Habsburg defensive node on the Danube frontier in 1550. Rising from river mist like a stubborn stone beast, it serves as powder depot, supply hub, and final refuge. The fortress is chronically underfunded and over-taxed, staffed by Hungarians, Germans, and mercenaries. Under corrupt leadership, it has become both shield and threat to surrounding villages.`,
      metadata: JSON.stringify({
        type: 'fortress',
        climate: 'temperate',
        significance: 'strategic military strongpoint',
        population: '1500-2000',
      }),
    },
  });

  const pat = await prisma.location.create({
    data: {
      seriesId: series.id,
      userId: user1.id,
      name: 'Pat (Patince)',
      summary: 'Small hamlet on the Danube, home to the Szőlőssy estate',
      fullProfile: `Pat (Patince) is a small hamlet on the Danube frontier, dominated by the Szőlőssy manor and estate. The village sits in dangerous territory, subject to both Ottoman raids and exploitation by Komárom's corrupt officials. Its people are hardy frontier folk, led by Izabella Szőlőssy, who has earned their fierce loyalty through fair treatment and personal sacrifice.`,
      metadata: JSON.stringify({
        type: 'hamlet',
        climate: 'temperate',
        significance: 'agricultural settlement',
        population: '200-300',
      }),
    },
  });

  console.log(`✓ Created locations: ${komarom.name}, ${pat.name}`);

  // Create Quick Drafts
  console.log('Creating quick drafts...');
  
  await prisma.quickDraft.create({
    data: {
      projectId: project1.id,
      userId: user1.id,
      title: 'Chapter 4 Outline',
      content: `Opening: William returns to Komárom to confront Fekete
- Tension builds as he gathers evidence
- Discovers Fekete's deal with Ottoman scouts
- Must decide: report to higher authorities or take action himself

Middle: Izabella arrives with militia
- Confrontation in the fortress courtyard
- Fekete tries to arrest them both
- Garrison soldiers must choose sides

Climax: The truth comes out
- Evidence presented publicly
- Fekete's betrayal exposed
- Garrison turns against him

Resolution: New order established
- Fekete removed from command
- William and Izabella become unlikely leaders
- But Ottoman threat still looms`,
      wordCount: 112,
      tags: JSON.stringify(['chapter-4', 'outline', 'confrontation']),
    },
  });

  // Create Ideas
  console.log('Creating ideas...');
  
  await prisma.idea.create({
    data: {
      seriesId: series.id,
      userId: user1.id,
      title: 'Fekete\'s Motivation',
      description: 'Why does Fekete betray his own people? Not just greed - he believes the Ottoman Empire will win, and he\'s positioning himself for survival. He sees collaboration as pragmatism, not betrayal. This makes him more complex than a simple villain.',
      type: 'character',
      priority: 'high',
      status: 'new',
      tags: JSON.stringify(['fekete', 'villain', 'motivation']),
    },
  });

  await prisma.idea.create({
    data: {
      projectId: project1.id,
      userId: user1.id,
      title: 'River Battle Scene',
      description: 'Ottoman raiders attack William\'s barge on the river. He must use the current, rocks, and his knowledge of the Danube to survive. Could be a great action sequence showing his river skills.',
      type: 'scene',
      priority: 'medium',
      status: 'new',
      tags: JSON.stringify(['action', 'river', 'william']),
    },
  });

  console.log('✓ Created quick drafts and ideas');

  console.log('🎉 Seed completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`- Users: 2`);
  console.log(`- Series: 1`);
  console.log(`- Projects: 2`);
  console.log(`- Chapters: 3`);
  console.log(`- Characters: 2`);
  console.log(`- Locations: 2`);
  console.log(`- Quick Drafts: 1`);
  console.log(`- Ideas: 2`);
  console.log('\n🔐 Test Login:');
  console.log(`Email: william@inkwright.com`);
  console.log(`Password: password123`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
