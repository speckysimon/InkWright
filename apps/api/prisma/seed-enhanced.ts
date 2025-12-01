import { PrismaClient } from '../generated/prisma';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting enhanced seed with The Sharp End project...');

  // Create test user
  console.log('Creating user...');
  
  const passwordHash = await bcrypt.hash('password123', 10);

  const user = await prisma.user.upsert({
    where: { email: 'author@thesharpend.com' },
    update: {},
    create: {
      email: 'author@thesharpend.com',
      passwordHash,
      name: 'Simon OSX',
      role: 'writer',
      subscriptionPlan: 'platinum',
      tokensLimit: 500000,
    },
  });

  console.log(`✓ Created user: ${user.name}`);

  // Create user settings with theme
  await prisma.userSettings.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      preferredLanguage: 'en-GB',
      responseStyle: 'detailed',
      theme: 'dark',
      currentTheme: 'dark',
    },
  });

  // Create project: The Sharp End
  console.log('Creating project...');
  
  const project = await prisma.project.create({
    data: {
      title: 'The Sharp End',
      description: 'A gripping military thriller set in modern conflict zones',
      userId: user.id,
      status: 'active',
    },
  });

  console.log(`✓ Created project: ${project.title}`);

  // Create chapters
  console.log('Creating chapters...');
  
  const prologue = await prisma.chapter.create({
    data: {
      projectId: project.id,
      title: 'Prologue',
      chapterNumber: 0,
      content: `The dust hadn't settled when the first round cracked past his ear.

Miller dropped flat, the Afghan dirt filling his mouth as he pressed himself into the shallow depression. Three meters to his left, Corporal Davies was already returning fire, the sharp bark of his SA80 cutting through the chaos.

"Contact front!" Davies shouted, his voice barely audible over the incoming rounds.

Miller's mind raced through the training, the endless drills that were supposed to prepare you for this moment. But nothing prepared you for the reality of someone actively trying to kill you. The Taliban fighters were dug in somewhere in the compound ahead, invisible behind the mud walls that had stood for centuries.

He rolled to his right, bringing his rifle up, scanning for targets. Movement. A figure in the doorway. Miller fired twice, controlled pairs, just like the range. The figure dropped.

"Moving!" Davies called, already up and sprinting for the next piece of cover.

Miller provided covering fire, his rounds stitching across the compound wall. This was the sharp end—the place where all the politics, all the strategy, all the grand plans came down to young men with rifles, trying to stay alive long enough to complete the mission.

The radio crackled. "Zero Alpha, this is Two-Two. We have casualties. Need immediate casevac."

Miller's stomach dropped. Casualties. That meant someone wasn't going home the way they came in. Maybe not going home at all.

Welcome to Helmand Province. Welcome to the sharp end.`,
      wordCount: 256,
      status: 'published',
      highestScore: 9.6,
      lastScore: 9.6,
      currentVersion: 1,
    },
  });

  const chapter1 = await prisma.chapter.create({
    data: {
      projectId: project.id,
      title: 'Chapter 1: Arrival',
      chapterNumber: 1,
      content: `Six months earlier, Miller had been standing in the rain at RAF Brize Norton, watching the Hercules being loaded with equipment that would keep them alive in Afghanistan.

"First tour?" The voice belonged to a sergeant with a weathered face and eyes that had seen too much.

"Yes, Sergeant." Miller tried to keep the nervousness out of his voice.

"You'll be fine. Just remember your training, listen to your NCOs, and don't do anything stupid." The sergeant paused. "And write letters home. Your mum will worry."

Now, stepping off the plane at Camp Bastion, the heat hit Miller like a physical force. This wasn't the rain-soaked UK he'd left behind. This was a different world entirely—a world of dust, heat, and danger.

The briefing came that evening. Captain Harrison stood at the front of the tent, a map of Helmand Province spread across the table.

"Gentlemen, we're here to provide security for the local population and deny the Taliban freedom of movement. Our area of operations is here"—he tapped the map—"around Sangin. It's been quiet lately, but don't let that fool you. The Taliban are patient. They're watching, waiting for us to make a mistake."

Miller listened intently, trying to memorize every detail. Sangin. He'd heard the name before, usually followed by words like "dangerous" and "kinetic."

"We move out at 0600 tomorrow," Harrison continued. "Get your kit squared away, get some rest. Tomorrow, we go to work."

That night, Miller lay on his cot, listening to the sounds of the base—generators humming, helicopters coming and going, the distant thump of artillery. He thought about home, about his family, about the girl he'd left behind.

Tomorrow, he'd find out what he was really made of.`,
      wordCount: 312,
      status: 'polished',
      highestScore: 9.3,
      lastScore: 9.3,
      currentVersion: 2,
    },
  });

  const chapter2 = await prisma.chapter.create({
    data: {
      projectId: project.id,
      title: 'Chapter 2: First Contact',
      chapterNumber: 2,
      content: `The patrol had been routine for the first two hours. They'd moved through the Green Zone, the fertile strip along the river where the locals grew their crops, checking compounds and talking to villagers.

Then everything changed.

The explosion was massive, the pressure wave knocking Miller off his feet. His ears rang, his vision blurred. IED. Improvised Explosive Device. The Taliban's weapon of choice.

"Man down! Man down!" Someone was shouting.

Miller forced himself up, his training taking over. Check yourself for injuries. Check your weapon. Locate your team.

Private Jenkins was on the ground, his leg twisted at an impossible angle. Blood. Too much blood.

"Medic!" Miller shouted, already moving toward Jenkins.

Doc Williams was there in seconds, his hands moving with practiced efficiency. "I need a tourniquet! Now!"

Miller fumbled for his medical kit, his hands shaking. This was real. This wasn't training. Jenkins was dying right in front of him.

The radio crackled. "Contact! Contact! Multiple enemy fighters, north side of the compound!"

Rounds started cracking overhead. The IED had been the trigger. Now came the ambush.

Davies grabbed Miller's shoulder. "We need to move! Get Jenkins to cover!"

Together, they dragged the wounded soldier behind a wall, Doc Williams working frantically to stop the bleeding. The firefight raged around them, but all Miller could focus on was Jenkins's face, pale and shocked.

"Stay with me, mate," Miller said. "Heli's coming. You're going home."

Jenkins tried to smile. "Tell my mum... tell her I was brave."

"You'll tell her yourself," Miller insisted, but he could see the light fading from Jenkins's eyes.

This was the sharp end. And it was brutal.`,
      wordCount: 298,
      status: 'edited',
      lastScore: 8.8,
      currentVersion: 1,
    },
  });

  const chapter3 = await prisma.chapter.create({
    data: {
      projectId: project.id,
      title: 'Chapter 3: The Aftermath',
      chapterNumber: 3,
      content: `The helicopter took Jenkins away, along with Miller's innocence about what war really meant.

Back at the patrol base, the team sat in silence. No one spoke about what had happened. They didn't need to. They'd all seen it. They'd all felt it.

Captain Harrison found Miller sitting alone, staring at his rifle.

"First casualty is always the hardest," Harrison said quietly.

"Will he make it, sir?"

"I don't know. But you did everything right. You got him to cover, you got the medic to him. That's all you can do."

Miller nodded, but it didn't feel like enough. Nothing felt like enough.

"This is what we signed up for," Harrison continued. "Not the glory, not the medals. This. Taking care of each other when everything goes to hell. Jenkins is alive because you kept your head. Remember that."

That night, Miller wrote a letter home. He didn't mention the IED, didn't mention Jenkins. He wrote about the heat, about the food, about the locals they'd met. He wrote about everything except the truth.

Because the truth was too hard to put into words.

The truth was that he was scared. Scared of dying, scared of letting his team down, scared of becoming the kind of person who could watch someone die and then just carry on.

But that's what soldiers did. They carried on. Because the mission didn't stop for grief, didn't pause for fear.

Tomorrow, they'd patrol again. Tomorrow, they'd face the same dangers. Tomorrow, someone else might not come back.

This was the sharp end. And there was no way out but through.`,
      wordCount: 276,
      status: 'draft',
      currentVersion: 1,
    },
  });

  console.log(`✓ Created 4 chapters`);

  // Create chapter versions for chapter 1
  await prisma.chapterVersion.create({
    data: {
      chapterId: chapter1.id,
      versionNumber: 1,
      content: 'Initial draft of arrival chapter...',
      wordCount: 280,
      status: 'draft',
      score: 7.8,
      changeNote: 'Initial draft',
    },
  });

  // Create characters
  console.log('Creating characters...');
  
  const miller = await prisma.character.create({
    data: {
      projectId: project.id,
      userId: user.id,
      name: 'Private James Miller',
      summary: 'Young British soldier on his first tour in Afghanistan, learning the harsh realities of combat',
      fullProfile: `Private James Miller, 19, is a newly deployed British Army soldier serving with 3 PARA in Helmand Province, Afghanistan. Fresh from training, Miller represents the thousands of young men thrust into the brutal reality of modern warfare. He's intelligent, observant, and trying desperately to live up to the expectations placed on him while grappling with fear, doubt, and the moral complexities of combat.`,
      structuredData: JSON.stringify({
        age: 19,
        rank: 'Private',
        unit: '3 PARA',
        origin: 'Manchester, UK',
        traits: ['observant', 'determined', 'inexperienced', 'empathetic'],
        skills: ['infantry tactics', 'marksmanship', 'first aid'],
        background: 'Joined army at 18, completed basic training at Catterick',
      }),
      metadata: JSON.stringify({
        age: 19,
        gender: 'male',
        role: 'protagonist',
      }),
    },
  });

  const davies = await prisma.character.create({
    data: {
      projectId: project.id,
      userId: user.id,
      name: 'Corporal Tom Davies',
      summary: 'Experienced NCO, Miller\'s section commander and mentor',
      fullProfile: `Corporal Tom Davies, 26, is a seasoned infantry NCO on his third tour in Afghanistan. Battle-hardened but not broken, Davies represents the backbone of the British Army—the experienced NCOs who keep young soldiers alive and missions on track. He's tough, professional, and carries the weight of responsibility for his men with grim determination.`,
      structuredData: JSON.stringify({
        age: 26,
        rank: 'Corporal',
        unit: '3 PARA',
        origin: 'Cardiff, Wales',
        traits: ['experienced', 'protective', 'professional', 'cynical'],
        skills: ['leadership', 'combat tactics', 'survival', 'mentoring'],
        background: 'Three tours in Afghanistan, decorated for valor',
      }),
      metadata: JSON.stringify({
        age: 26,
        gender: 'male',
        role: 'mentor',
      }),
    },
  });

  const harrison = await prisma.character.create({
    data: {
      projectId: project.id,
      userId: user.id,
      name: 'Captain David Harrison',
      summary: 'Company commander, balancing mission objectives with soldier welfare',
      fullProfile: `Captain David Harrison, 28, commands the rifle company operating in Sangin district. A Sandhurst graduate with two previous tours, Harrison embodies the tension between military necessity and human cost. He's intelligent, decisive, and haunted by the decisions that send men into danger.`,
      structuredData: JSON.stringify({
        age: 28,
        rank: 'Captain',
        unit: '3 PARA',
        origin: 'Surrey, UK',
        traits: ['intelligent', 'decisive', 'burdened', 'principled'],
        skills: ['strategy', 'leadership', 'diplomacy', 'tactics'],
        background: 'Sandhurst graduate, two previous tours',
      }),
      metadata: JSON.stringify({
        age: 28,
        gender: 'male',
        role: 'commander',
      }),
    },
  });

  console.log(`✓ Created characters: ${miller.name}, ${davies.name}, ${harrison.name}`);

  // Create locations
  console.log('Creating locations...');
  
  const bastion = await prisma.location.create({
    data: {
      projectId: project.id,
      userId: user.id,
      name: 'Camp Bastion',
      summary: 'Main British military base in Helmand Province',
      fullProfile: `Camp Bastion is the largest British military base in Afghanistan, a sprawling complex of tents, buildings, and fortifications in the desert of Helmand Province. It's a bubble of relative safety in a hostile environment—air-conditioned tents, hot food, internet cafes. But it's also a reminder of the war's scale: the constant flow of helicopters, the field hospital, the memorial wall for the fallen.`,
      metadata: JSON.stringify({
        type: 'military base',
        climate: 'desert',
        significance: 'main logistics and command hub',
        population: '30,000+',
      }),
    },
  });

  const sangin = await prisma.location.create({
    data: {
      projectId: project.id,
      userId: user.id,
      name: 'Sangin District',
      summary: 'One of the most dangerous areas in Helmand Province',
      fullProfile: `Sangin is a district in Helmand Province that has seen some of the fiercest fighting of the Afghan War. A mix of desert, green zone agriculture along the Helmand River, and mud-walled compounds, it's Taliban heartland. Every patrol is dangerous, every compound a potential ambush site. The locals are caught between the Taliban and Coalition forces, trying to survive.`,
      metadata: JSON.stringify({
        type: 'combat zone',
        climate: 'desert with irrigated areas',
        significance: 'key Taliban stronghold',
        population: '~14,000 civilians',
      }),
    },
  });

  console.log(`✓ Created locations: ${bastion.name}, ${sangin.name}`);

  // Create Quick Drafts
  console.log('Creating quick drafts...');
  
  await prisma.quickDraft.create({
    data: {
      projectId: project.id,
      userId: user.id,
      title: 'Chapter 4 Outline - The Patrol',
      content: `Opening: Morning briefing for routine patrol
- Captain Harrison assigns sectors
- Miller paired with Davies again
- Tension in the air after Jenkins

Middle: Patrol through village
- Interactions with locals
- Children asking for sweets
- Elder warns them about Taliban presence
- Miller's internal conflict about the mission

Incident: Discovery
- Find weapons cache in compound
- Must decide: destroy or report?
- Taliban watching from distance
- Moral dilemma about civilian casualties

Climax: Decision point
- Harrison makes the call
- Consequences unfold
- Miller questions everything

Resolution: Return to base
- Debrief
- Miller's worldview shifting
- Setup for next chapter`,
      wordCount: 98,
      tags: JSON.stringify(['chapter-4', 'outline', 'patrol']),
    },
  });

  await prisma.quickDraft.create({
    data: {
      projectId: project.id,
      userId: user.id,
      title: 'Scene: Miller and Davies conversation',
      content: `"You get used to it," Davies said, not looking at Miller.

"To what? Watching people die?"

"To carrying on. To doing the job even when it feels impossible."

Miller stared at the desert horizon. "Does it ever feel worth it?"

Davies was quiet for a long moment. "Ask me when we get home."`,
      wordCount: 56,
      tags: JSON.stringify(['dialogue', 'character-development']),
    },
  });

  console.log('✓ Created quick drafts');

  // Create Ideas
  console.log('Creating ideas...');
  
  await prisma.idea.create({
    data: {
      projectId: project.id,
      userId: user.id,
      title: 'Miller\'s transformation arc',
      description: 'Track Miller\'s journey from naive recruit to hardened soldier. Key moments: first contact, first casualty, first kill, moral crisis, final decision. Show gradual loss of innocence but retention of humanity.',
      type: 'character',
      priority: 'high',
      status: 'in_progress',
      tags: JSON.stringify(['miller', 'character-arc', 'theme']),
    },
  });

  await prisma.idea.create({
    data: {
      projectId: project.id,
      userId: user.id,
      title: 'Ambush scene - Chapter 5',
      description: 'Major set piece: coordinated Taliban ambush on patrol. Multiple casualties, Miller must take command when Davies is wounded. Show chaos of combat, fog of war, split-second decisions with life-or-death consequences.',
      type: 'scene',
      priority: 'urgent',
      status: 'new',
      tags: JSON.stringify(['action', 'climax', 'chapter-5']),
    },
  });

  await prisma.idea.create({
    data: {
      projectId: project.id,
      userId: user.id,
      title: 'Moral complexity theme',
      description: 'Explore the moral ambiguity of modern warfare. Not good vs evil, but difficult choices with no right answers. Civilian casualties, rules of engagement, cultural misunderstandings, the cost of security.',
      type: 'worldbuilding',
      priority: 'high',
      status: 'new',
      tags: JSON.stringify(['theme', 'moral-complexity']),
    },
  });

  console.log('✓ Created ideas');

  // Create AI Analysis for published chapter
  await prisma.aIAnalysis.create({
    data: {
      chapterId: prologue.id,
      userId: user.id,
      tool: 'PROOFING',
      score: 9.6,
      output: JSON.stringify({
        score: 9.6,
        strengths: [
          'Immediate tension and action',
          'Strong sensory details',
          'Effective use of military terminology',
          'Clear character voice'
        ],
        improvements: [
          'Consider expanding the emotional impact',
          'Could add more context about the mission'
        ],
        summary: 'Excellent opening that drops the reader directly into combat. Strong pacing and authentic military voice.'
      }),
      tokensUsed: 1250,
      provider: 'anthropic',
      model: 'claude-sonnet-4',
      cost: 0.015,
    },
  });

  console.log('🎉 Enhanced seed completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`- User: ${user.name} (${user.email})`);
  console.log(`- Project: ${project.title}`);
  console.log(`- Chapters: 4 (1 published, 1 polished, 1 edited, 1 draft)`);
  console.log(`- Characters: 3`);
  console.log(`- Locations: 2`);
  console.log(`- Quick Drafts: 2`);
  console.log(`- Ideas: 3`);
  console.log(`- AI Analyses: 1`);
  console.log('\n🔐 Test Login:');
  console.log(`Email: author@thesharpend.com`);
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
