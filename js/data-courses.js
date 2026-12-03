/* flowhouse education — curriculum
   Lesson tuples: [title, description, minutes]
   review:true marks technical / anatomy / safety / assessment content that is draft awaiting Sam's review. */
window.FH = window.FH || {};

FH.courses = [
{
  id: 'flowformer', code: 'FF', title: 'FlowFormer Teacher Training', short: 'FlowFormer',
  tone: 'walnut', status: 'Enrolling', level: 'Foundational certification', hours: 120,
  format: 'Online academy + in-studio practicum', next: 'July 2027 cohort',
  image: 'img/site/ed-workout-hero.jpg',
  serif: 'The flagship.',
  tagline: 'The complete education in the Flowhouse Method on the FlowFormer — from equipment and anatomy to the art of holding a room.',
  intro: 'FlowFormer Teacher Training is the foundation of every Flowhouse instructor. Over twelve chapters you will learn the machine as well as you know your own body, understand the anatomy behind each movement, build a 50-minute signature class from first principles and develop a teaching voice that is unmistakably yours. The online academy is paired with in-studio observation, practice teaching and mentorship, so knowledge becomes instinct before you ever take the front of the room.',
  who: 'Movement professionals and dedicated practitioners who want to teach the Flowhouse Method — whether joining the Flowhouse team, teaching at a partner studio, or bringing the FlowFormer to a new community.',
  outcomes: ['Teach a complete 50-minute signature FlowFormer class with confidence and precision','Set up, adjust and maintain the FlowFormer safely for every exercise','Apply functional anatomy to exercise selection, cueing and modification','Sequence classes that balance intensity, muscle groups and time under tension','Cue clearly through voice, demonstration and consented tactile feedback','Hold space for mixed-ability groups and deliver the Flowhouse hospitality experience'],
  includes: ['12 chapters, 129 lessons','The FlowFormer Instructor Manual (digital)','40 hours of in-studio observation and practice teaching','Mentorship with a Flowhouse lead instructor','Written, practical and programming assessments','Certificate of completion'],
  chapters: [
  { t: 'Welcome to Flowhouse', i: 'Before the springs and the sequences, there is the why. This chapter introduces the academy, the people behind it, and the standard we hold ourselves to as Flowhouse instructors.', l: [
    ['Welcome to the academy','A personal welcome from Sam, a tour of how the academy works and what the next months of training will ask of you.',8],
    ['Introduction to the training','How the twelve chapters, studio hours, mentorship and assessments fit together, and how to pace yourself through them.',12],
    ['The Flowhouse philosophy','Intentional movement, quiet strength and genuine hospitality — the three ideas every decision at Flowhouse returns to.',14],
    ['History and inspiration','From classical Pilates and Lagree-style resistance training to a coastal studio in Rehoboth Beach: where the Flowhouse Method comes from.',16],
    ['The role of an instructor','An instructor is part coach, part host and part guardian of the room. We define each role and how they overlap.',12],
    ['Professional expectations','Punctuality, preparation, presentation, communication and the small professional habits that build trust with clients and colleagues.',10]
  ]},
  { t: 'The Flowhouse Method', i: 'The Flowhouse Method is a contemporary approach to reformer training that blends Pilates precision with strength-focused, slow and controlled movement. This chapter defines its principles so you can feel them in every class you teach.', review: true, l: [
    ['Principles of movement','The six principles that shape every Flowhouse exercise: control, length, breath, alignment, tension and intention.',18],
    ['Intentional movement','Why every repetition has a purpose, and how to teach clients to move with attention rather than momentum.',12],
    ['Breath and control','Lateral thoracic breathing and how breath organizes effort, tempo and the quality of each transition.',15],
    ['Alignment','Stacking joints, finding neutral and maintaining long lines under the load of the springs.',16],
    ['Time under tension','Slow tempos, holds and pulses: how sustained tension builds strength and endurance without impact.',14],
    ['Mind-body connection','Teaching interoception: helping clients notice, adjust and own their movement.',10],
    ['Contemporary Pilates and strength','Where the method borrows from classical Pilates, where it departs, and how strength training principles fit in.',14],
    ['The signature Flowhouse experience','Lighting, music, pacing and presence — how the method feels from the client\'s side of the carriage.',10]
  ]},
  { t: 'Meet the FlowFormer', i: 'The FlowFormer is a custom reformer built for the way we teach. Learn every part of it, how it responds under load, and how to set it up and care for it so every client trains safely.', review: true, l: [
    ['Equipment anatomy','A guided walk around the machine: frame, carriage, front and back platforms, high bars, rails and spring bay.',14],
    ['Equipment terminology','The shared language of the FlowFormer so your cues are instantly understood by every client.',10],
    ['Spring resistance','How each spring changes load, why lighter is not always easier, and how to choose resistance with intention.',18],
    ['Carriage mechanics','How the carriage travels, where it wants to return, and how instability becomes a training tool.',12],
    ['Footbar positioning','Footbar heights and angles for footwork, planks and standing work.',8],
    ['Platforms and platform extenders','Using the front and back platforms for standing, kneeling and plank work, and when to add an extender.',10],
    ['Straps and handles','Strap lengths, handle grips and safe loading for arms-in-straps and feet-in-straps work.',12],
    ['Long box','Placement, orientation and the long box repertoire for prone and seated work.',10],
    ['Jumpboard','Setting up the jumpboard and teaching low-impact cardio on the FlowFormer.',9],
    ['Overhead bungee system','How the overhead bungees load the body differently to springs, and where they belong in a class.',11],
    ['Accessories and props','Weights, balls, bands and rings — what we use, when, and why we use them sparingly.',8],
    ['Equipment setup','The pre-class setup checklist and how to reset the room between classes in under five minutes.',10],
    ['Equipment safety and maintenance','Daily, weekly and monthly checks, recognizing wear, and what to do when equipment needs attention.',14]
  ]},
  { t: 'Functional Anatomy', i: 'Anatomy is what turns a sequence of exercises into intelligent teaching. This chapter builds a working knowledge of the body in motion — enough to explain, observe and adapt with confidence, without stepping outside scope.', review: true, l: [
    ['Anatomical terminology','Directional and positional language: anterior, posterior, medial, lateral, proximal, distal and more.',12],
    ['Anatomical position','The reference point for describing every movement and joint action.',6],
    ['Planes of movement','Sagittal, frontal and transverse planes and how they shape a balanced class.',12],
    ['The skeletal system','The axial and appendicular skeleton and the bony landmarks instructors cue from.',16],
    ['The muscular system','Muscle types, actions and the major muscle groups worked on the FlowFormer.',18],
    ['Joint actions','Flexion, extension, abduction, adduction, rotation and circumduction, demonstrated on the machine.',14],
    ['The spine','Regions, curves and the movements of the spine, and how to teach articulation safely.',16],
    ['The core','Deep and superficial core muscles, intra-abdominal pressure and what “engage your core” really means.',16],
    ['The pelvis','Neutral, anterior and posterior tilt, and the pelvis as the bridge between spine and legs.',12],
    ['The hips','Hip joint structure, the gluteal complex and hip mobility for lunges and standing work.',14],
    ['The shoulder complex','The glenohumeral joint, scapular movement and why shoulder stability comes first.',16],
    ['The knees','Knee mechanics, tracking and loading in lunges and footwork.',11],
    ['The ankles and feet','Foot position, ankle mobility and the role of the feet in balance on a moving carriage.',10],
    ['Breathing mechanics','The diaphragm, rib cage movement and the relationship between breath and core pressure.',12],
    ['Functional biomechanics','Levers, load and force — why small changes in position change everything.',15]
  ]},
  { t: 'Foundations of Movement', i: 'The building blocks underneath every exercise. Master these foundations and you can teach, progress and modify anything in the movement vocabulary.', review: true, l: [
    ['Neutral alignment','Finding and teaching neutral spine and pelvis in every body position.',12],
    ['Spinal articulation','Moving the spine one segment at a time: roll-downs, curls and bridges.',12],
    ['Core stabilization','Creating a stable center so the limbs can move with power and control.',14],
    ['Pelvic stability','Keeping the pelvis quiet in single-leg, lunge and side-lying work.',11],
    ['Scapular stability','Setting the shoulder blades for planks, arms in straps and weight-bearing work.',12],
    ['Balance','Training balance on an unstable carriage and progressing it safely.',10],
    ['Proprioception','Body awareness, and the cues that help clients feel where they are in space.',9],
    ['Mobility and stability','Why we need both, and how to recognize which a client needs more of.',12],
    ['Movement compensations','Common substitutions the body makes and how to see them early.',14],
    ['Foundational movement patterns','Squat, hinge, lunge, push, pull, rotate and brace — the patterns behind the vocabulary.',15]
  ]},
  { t: 'The Movement Vocabulary', i: 'The Flowhouse repertoire, organized by category. Each lesson introduces a family of exercises with setup, execution, cueing and progressions, and links directly to the Movement Library.', review: true, l: [
    ['Arrival and mobility','How we open class: gentle mobility that warms the spine and hips and brings attention into the room.',10],
    ['Center core','Kneeling crunch, jack rabbit, seated ab crunch and the anti-extension work that defines our core blocks.',16],
    ['Footwork','Seated and supine leg press work to warm the legs and introduce spring resistance.',10],
    ['Lower body','The structure of a lower-body block and how to move between lunges, standing and glute work on one side.',14],
    ['Glute-focused movement','Scooter kick, donkey kick, spider kick and fire hydrant: isolating the gluteal complex.',14],
    ['Standing exercises','Squats, skating and outer-thigh work with both feet on the machine.',12],
    ['Lunges','Floor, platform, carriage, lateral, power and split lunges — the heart of our lower-body work.',18],
    ['Kneeling exercises','Kneeling on the carriage: stability, setup and the kneeling repertoire.',10],
    ['Supine exercises','Bridges, hamstring curls and supine work with the spine supported.',10],
    ['Prone exercises','Prone work on the long box and how to protect the low back.',9],
    ['Side-lying exercises','Side-lying leg press, clamshell, frog and tricep taps.',11],
    ['Plank variations','High plank, high bar planking, body saw, wheelbarrow and push-ups.',16],
    ['Obliques','Side plank, twisted saw, oblique twist, seated chop and oblique mermaid.',15],
    ['Upper body','Facing front and facing back: serve a tray, shoulder press, chest expansion, high row and more.',16],
    ['Arms in straps','Seated and kneeling strap work for the arms, shoulders and back.',12],
    ['Feet in straps','Feet-in-straps work for the hips, hamstrings and inner thighs.',11],
    ['Bungee work','Using the overhead bungees for upper-body and core variations.',10],
    ['Long box exercises','Pulling straps, short box series and long box variations.',11],
    ['Integrated full-body movements','Combination movements that link the upper and lower body.',12],
    ['Core close','The final core block: a short, focused finish before the stretch.',9],
    ['Stretch and recovery','Mermaid release, thread the needle, lunge stretches and how to land a class.',11]
  ]},
  { t: 'Programming & Sequencing', i: 'A great class is designed. This chapter teaches the architecture of the signature 50-minute FlowFormer class and the decisions behind exercise order, spring changes and intensity.', review: true, l: [
    ['The signature FlowFormer class structure','Arrival and mobility, center core, lower body left and right, obliques, upper body, core close and stretch.',18],
    ['Exercise selection','Choosing exercises that serve the block, the room and the intention of the class.',14],
    ['Spring sequencing','Ordering exercises so spring changes are minimal, logical and safe.',14],
    ['Transitions','Moving clients between positions smoothly so the class never loses momentum.',12],
    ['Time under tension','Programming tempo, holds and pulses across a full class.',11],
    ['Balancing muscle groups','Pairing and opposing muscle groups across the class.',10],
    ['Managing intensity','Building to peaks, offering recovery and reading fatigue.',12],
    ['Class progression','How to progress a class week to week without losing the room.',10],
    ['Programming for mixed abilities','Building one class that challenges experienced clients and welcomes beginners.',14],
    ['Foundation programming','The Intro class: teaching the machine, the language and the essentials.',12],
    ['Signature programming','The full signature class at tempo, with every block in place.',12],
    ['Sample class sequences','Three annotated sample classes to study, teach and adapt.',20],
    ['Creating a complete 50-minute class','Your capstone programming exercise: build, time and annotate a full class.',25]
  ]},
  { t: 'The Art of Teaching', i: 'Teaching is a craft. This chapter covers the skills that turn knowledge into an experience clients return to: cueing, presence, pacing and connection.', l: [
    ['Verbal cueing','Clear, concise, layered cues: what to say, when to say it and what to leave out.',16],
    ['Visual demonstrations','When to demonstrate, where to stand and how to demonstrate without losing the room.',10],
    ['Tactile cueing and consent','How and when to offer hands-on cues, and how to ask for and respect consent every time.',12],
    ['Voice and projection','Using your voice as an instrument: volume, tone, warmth and rest.',10],
    ['Musicality','Working with the music without being ruled by it.',11],
    ['Counting','Counting reps, holds and transitions so clients always know where they are.',8],
    ['Pacing','Keeping the class on time while letting each block breathe.',10],
    ['Instructor presence','Confidence, stillness and attention — what presence looks like at the front of the room.',10],
    ['Reading the room','Noticing energy, fatigue and confusion, and adjusting in real time.',11],
    ['Creating connection','Names, eye contact and the small gestures that make clients feel seen.',9],
    ['Offering modifications','Offering options without singling anyone out.',10],
    ['Managing group classes','Late arrivals, full rooms, mixed levels and the unexpected.',11],
    ['Developing an authentic teaching voice','Finding your style within the method.',12]
  ]},
  { t: 'Safety & Special Populations', i: 'Every body that steps onto the FlowFormer deserves a safe class. This chapter covers scope of practice, screening and considerations for common conditions and life stages. All guidance here is draft content awaiting Sam\'s review with qualified healthcare advisors.', review: true, l: [
    ['Scope of practice','What instructors can and cannot advise on, and why staying in scope protects clients and you.',12],
    ['Client screening','Health questionnaires, pre-class check-ins and what to do with the information.',10],
    ['Pregnancy considerations','General considerations for prenatal clients, always alongside guidance from their healthcare provider.',14],
    ['Postpartum considerations','Returning to the reformer after birth: pacing, core and pelvic floor awareness.',12],
    ['Osteoporosis','Movements to approach with care and how to offer safer alternatives.',11],
    ['Knee considerations','Adapting lunges, kneeling and footwork for sensitive knees.',10],
    ['Hip considerations','Range of motion, hip replacements and adapting hip-focused work.',10],
    ['Shoulder considerations','Adapting planks, straps and overhead work for shoulder sensitivity.',10],
    ['Wrist considerations','Offering forearm and high bar alternatives for wrist sensitivity.',8],
    ['Spinal considerations','Flexion, extension and rotation for clients with back concerns.',12],
    ['Hypermobility','Teaching stability and end-range control to hypermobile clients.',9],
    ['Older adults','Balance, transitions on and off the machine, and confidence building.',10],
    ['Beginners','The first five classes: what beginners need from you.',9],
    ['Recognizing when to refer to a healthcare professional','Red flags and how to refer kindly and clearly.',9],
    ['Emergency procedures','The studio emergency plan, first aid and incident reporting.',11]
  ]},
  { t: 'The Flowhouse Experience', i: 'Clients remember how a class made them feel. This chapter is about hospitality — the warmth, care and consistency that make Flowhouse feel like home.', l: [
    ['Hospitality','What hospitality means at Flowhouse, from the front desk to the final stretch.',10],
    ['Creating a welcoming environment','Lighting, music, temperature and the first thirty seconds of every class.',9],
    ['The first-time client experience','The Intro journey: greeting, orientation and follow-up.',12],
    ['Building client relationships','Remembering names, goals and stories, and building trust over time.',9],
    ['Professional boundaries','Warmth with clear boundaries, online and in the studio.',10],
    ['Studio etiquette','The standards we hold for ourselves and gently ask of clients.',7],
    ['Creating an inclusive environment','Language, options and attitudes that make every body welcome.',11],
    ['Cultivating community','Events, milestones and the moments that make a studio a community.',8],
    ['The art of holding space','Steadiness and care for the room, especially on hard days.',10]
  ]},
  { t: 'Practice Teaching & Mentorship', i: 'Knowledge becomes teaching through practice. This chapter guides your observation hours, practice teaching and mentorship conversations, with logs and reflections to track your growth.', l: [
    ['Class observation','How to observe a class like an instructor rather than a client.',9],
    ['Observation logs','What to record in your observation log and how to use it.',7],
    ['Self-practice','Taking class as a student and studying the method in your own body.',8],
    ['Practice teaching','Teaching friends, colleagues and practice classes, and what to focus on first.',12],
    ['Programming assignments','Submitting your sequences for mentor feedback.',8],
    ['Instructor reflection','Writing about your teaching to accelerate growth.',8],
    ['Receiving feedback','Listening, asking questions and applying feedback without losing your confidence.',9],
    ['Mentorship','How mentorship works at Flowhouse and how to make the most of it.',9],
    ['Teaching development','Setting goals for your first six months on the schedule.',8]
  ]},
  { t: 'Final Assessment', i: 'The final assessment confirms you are ready to teach the Flowhouse Method. Each component is outlined here, along with the evaluation rubric and the requirements for completion. Assessment criteria are draft content awaiting Sam\'s review.', review: true, l: [
    ['Written examination','The format, scope and preparation for the written exam.',10],
    ['Anatomy assessment','Demonstrating applied anatomy knowledge on the FlowFormer.',8],
    ['Equipment knowledge assessment','Setup, springs, safety and maintenance, assessed in the studio.',8],
    ['Programming assignment','Submitting a complete, annotated 50-minute class.',10],
    ['Practical teaching assessment','Teaching a full class to a live room, observed by a lead instructor.',12],
    ['Evaluation rubric','How each component is scored and what “ready to teach” looks like.',10],
    ['Training completion requirements','Hours, logs, assessments and the steps to certification.',7],
    ['Certificate of completion','Receiving your certificate and what happens next.',4],
    ['Continuing education pathway','Your first year after certification and the continuing education that follows.',6]
  ]}
  ]
},
{
  id: 'flowbarre', code: 'FB', title: 'FlowBarre Teacher Training', short: 'FlowBarre',
  tone: 'blush', status: 'Enrolling', level: 'Foundational certification', hours: 60,
  format: 'Online academy + two-day intensive', next: 'Spring 2027 intensive', image: 'img/site/ed-tezza-3712.jpg',
  serif: 'Grace, under tension.',
  tagline: 'Precise, musical, small-range barre work rooted in the Lotte Berk tradition and taught the Flowhouse way.',
  intro: 'FlowBarre Teacher Training brings the discipline of classical barre into the Flowhouse Method. You will study its history, build a precise vocabulary of positions and movements, and learn to lead a musical, sculpting class that leaves clients shaking and smiling in equal measure.',
  who: 'Instructors and experienced barre practitioners ready to teach FlowBarre at Flowhouse or a partner studio.',
  outcomes: ['Teach a complete FlowBarre class to music','Cue foundational barre positions with precision','Program warm-up, thigh, seat and core blocks','Offer modifications at the barre and on the mat'],
  includes: ['21 chapters, 63 lessons','The FlowBarre Teacher Training Manual','Two-day in-studio intensive','Practical teaching assessment'],
  chapters: [
    { t:'History of barre and the Lotte Berk method', i:'Barre begins in a London basement studio in 1959. We trace the lineage that shapes FlowBarre today.', l:[['Lotte Berk and the London studio','The dancer who combined ballet, rehabilitation and attitude into a new kind of class.'],['From London to New York','How the method travelled and evolved into the modern barre class.'],['What FlowBarre keeps, and what it changes','The traditions we honor and where FlowBarre steps forward.']]},
    { t:'The FlowBarre philosophy', i:'Small movements, deep focus and music as a partner.', l:[['Small range, big effect','Why isometric holds and tiny pulses build real strength.'],['Music as structure','How the playlist shapes tempo, mood and transitions.'],['The FlowBarre client','Who comes to FlowBarre and what they are looking for.']]},
    { t:'Functional anatomy', i:'Anatomy for the barre: the hips, thighs, seat and core.', review:true, l:[['The hip and thigh','Muscles of the hip and thigh most worked at the barre.'],['The seat','The gluteal complex in turnout and parallel.'],['Anatomy of a plié','Joint actions in the plié and how to load them safely.']]},
    { t:'Posture and alignment', i:'Lifted, long and quietly strong.', review:true, l:[['Barre posture','Stacking ribs over pelvis and lengthening through the crown.'],['Tuck, neutral and the pelvis','A modern view on tucking and when we use it.'],['Alignment at the barre','How far to stand, how to hold on and why it matters.']]},
    { t:'Barre terminology', i:'The language of the barre, from first position to relevé.', l:[['Positions of the feet','First, second, parallel and the FlowBarre variations.'],['Movement terms','Plié, relevé, pulse, tuck and hold.'],['Speaking the language simply','Translating terminology for clients who have never danced.']]},
    { t:'Foundational barre positions', i:'The positions every FlowBarre exercise starts from.', review:true, l:[['Parallel and first position','Setup and cueing for the two foundational stances.'],['Wide second and chair','Building strength in turnout and in chair.'],['Fold-over and kneeling positions','Seat work positions at and away from the barre.']]},
    { t:'Movement vocabulary', i:'The FlowBarre repertoire, block by block.', review:true, l:[['Building the vocabulary','How exercises are grouped and named.'],['Signature FlowBarre movements','The movements clients come back for.'],['Adding variations','Creating variety without adding complexity.']]},
    { t:'Warm-up', i:'Raising heat, finding posture and setting the tone.', l:[['Structure of the warm-up','Mobility, heat and a first taste of the burn.'],['Planks and push-ups','Upper-body heat in the opening minutes.'],['Setting intention','The first words of class and what they promise.']]},
    { t:'Upper-body work', i:'Light weights, high repetitions and precise form.', l:[['Arms with light weights','Biceps, triceps and shoulders with one to three pounds.'],['Posture under fatigue','Keeping the shoulders down as the arms burn.'],['Upper-body sequencing','Ordering upper-body work for maximum effect.']]},
    { t:'Thigh work', i:'The signature FlowBarre burn.', l:[['Thigh work in parallel','Relevé, pliés and pulses in parallel.'],['Thigh work in turnout','First and second position thigh sequences.'],['Stretching the thighs','Releasing the quadriceps after the work.']]},
    { t:'Seat work', i:'Precise glute work at and away from the barre.', l:[['Standing seat','Seat work facing the barre.'],['Fold-over','Seat work with the torso folded over the barre.'],['Seat on the mat','Kneeling and all-fours seat variations.']]},
    { t:'Standing core', i:'Core work on two feet.', l:[['Standing curls','Curling the spine while standing.'],['Rotation at the barre','Oblique work with the barre for support.'],['Balance and core','Single-leg balance as core work.']]},
    { t:'Floor core', i:'The closing core sequence on the mat.', l:[['Curl sequences','Building a curl series that layers difficulty.'],['Obliques on the mat','Rotation and side work on the floor.'],['Back extension','Balancing flexion with extension.']]},
    { t:'Stretching', i:'Landing the class with care.', l:[['The closing stretch','Structure and pacing of the final stretch.'],['Stretching between blocks','Short releases after each block.'],['Words for the last minute','How to close class with presence.']]},
    { t:'Props and resistance', i:'Balls, bands, loops and light weights.', l:[['The ball','Squeezes, support and stability with the small ball.'],['Bands and loops','Adding resistance to thigh and seat work.'],['Weights','Choosing the right weight for barre work.']]},
    { t:'Musicality', i:'Teaching on the beat.', l:[['Finding the beat','Counting music and matching tempo to movement.'],['Building playlists','Curating playlists that support class structure.'],['Changing tempo','Half-time, double-time and holds to music.']]},
    { t:'Cueing', i:'Clear, calm and precise.', l:[['Layered cueing','Position first, then movement, then refinement.'],['Cueing to music','Timing cues so clients move together.'],['Imagery in barre','Images that help clients find the movement.']]},
    { t:'Programming and sequencing', i:'Designing the 45-minute FlowBarre class.', review:true, l:[['Class architecture','The structure of a FlowBarre class.'],['Sequencing thigh and seat','Ordering lower-body work for flow and fatigue.'],['Sample FlowBarre class','A complete annotated class.']]},
    { t:'Modifications and safety', i:'A safe class for every body.', review:true, l:[['Knees at the barre','Adapting pliés and kneeling work.'],['Low back care','Tucks, folds and floor work for sensitive backs.'],['Prenatal barre','General considerations alongside healthcare guidance.']]},
    { t:'Practice teaching', i:'Teaching your first FlowBarre classes.', l:[['Teaching a block','Practice teaching a single block with feedback.'],['Teaching a full class','Your first complete class.'],['Reflection and feedback','Learning from every class you teach.']]},
    { t:'Final assessment', i:'Written, practical and programming assessment.', review:true, l:[['Written assessment','Format and preparation.'],['Practical teaching assessment','Teaching a full class, observed.'],['Completion and certificate','Requirements and next steps.']]}
  ]
},
{
  id: 'yin', code: 'RY', title: 'Reformer Yin Training', short: 'Reformer Yin',
  tone: 'stone', status: 'Enrolling', level: 'Specialist certification', hours: 30,
  format: 'Online academy + one-day workshop', next: 'Autumn 2027 workshop', image: 'img/site/ed-tezza-4735.jpg',
  serif: 'The practice of stillness.',
  tagline: 'Slow, supported and deeply restorative reformer work that teaches the body, and the instructor, to be still.',
  intro: 'Reformer Yin uses the FlowFormer as a support rather than a challenge. Long-held, supported positions, slow breath and quiet guidance invite the nervous system to downshift. This training teaches you to set up, sequence and hold a restorative space with confidence and care.',
  who: 'Certified instructors who want to teach restorative, recovery-focused classes.',
  outcomes: ['Lead a complete 50-minute Reformer Yin class','Set up supported positions with springs and props','Use voice, silence and pacing to hold space','Adapt holds for comfort and safety'],
  includes: ['17 chapters, 51 lessons','The Reformer Yin Instructor Manual','One-day in-studio workshop','Practical teaching assessment'],
  chapters: [
    { t:'The philosophy of restorative movement', i:'Why rest is a practice, not an absence.', l:[['Yin and yang in movement','Balancing effort with surrender.'],['Recovery as training','Where restorative work belongs in a weekly routine.'],['The Reformer Yin client','Who needs this class and why they come.']]},
    { t:'Foundations of Yin', i:'The roots of Yin practice and how they translate to the reformer.', l:[['Origins of Yin','A brief history of Yin practice.'],['Three tenets','Find an edge, be still, hold with time.'],['From mat to reformer','How the reformer changes Yin.']]},
    { t:'Intentional stillness', i:'Teaching clients to stop.', l:[['The discomfort of stillness','Why stillness is hard and how to make it accessible.'],['Holding times','How long to hold and why.'],['Coming out of a hold','Transitions with care.']]},
    { t:'Breath and relaxation', i:'Breath as the anchor.', l:[['Slow breathing','Lengthening the exhale.'],['Cueing breath','Language that slows the room.'],['Silence','When to stop talking.']]},
    { t:'Nervous system education', i:'A plain-language introduction to rest and regulation.', review:true, l:[['Rest and digest','The parasympathetic response in simple terms.'],['Signs of downshifting','What a regulated room looks like.'],['Staying in scope','Supporting wellbeing without making clinical claims.']]},
    { t:'Fascia and connective tissue', i:'What long holds ask of the body.', review:true, l:[['What is fascia?','An instructor-level introduction.'],['Loading connective tissue','Gentle, sustained load.'],['Myths and evidence','What we can and cannot claim.']]},
    { t:'Mobility and flexibility', i:'Range of motion, safely.', review:true, l:[['Mobility versus flexibility','Active and passive range.'],['The edge','Teaching clients to find their edge without pain.'],['Hypermobile clients','Supporting rather than stretching.']]},
    { t:'Reformer setup', i:'The yellow spring and the quiet room.', review:true, l:[['Spring settings for Yin','Light springs and why they support stillness.'],['Room setup','Lighting, temperature and sound.'],['Safety checks','Securing the carriage for long holds.']]},
    { t:'Supported positioning', i:'Using the machine to hold the body.', l:[['Supine supports','Supported supine shapes.'],['Seated supports','Seated holds with props.'],['Prone and side-lying supports','Comfort in every position.']]},
    { t:'Movement vocabulary', i:'The Reformer Yin repertoire.', review:true, l:[['Hip openers','Supported hip shapes on the carriage.'],['Spinal shapes','Gentle flexion, extension and rotation.'],['Shoulder and chest releases','Opening the upper body.']]},
    { t:'Props and equipment', i:'Bolsters, blocks, blankets and eye pillows.', l:[['Props we use','The Reformer Yin prop kit.'],['Prop placement','Placing props for real support.'],['Hygiene and care','Keeping props clean and inviting.']]},
    { t:'Sequencing', i:'A slow arc from arrival to rest.', review:true, l:[['Class arc','Arrival, opening, depth and rest.'],['Pairing shapes','Counter-poses and transitions.'],['Sample class','An annotated Reformer Yin class.']]},
    { t:'Holding space', i:'Presence without performance.', l:[['Your voice in a quiet room','Tone, pace and volume.'],['Moving around the room','Presence without disturbing.'],['Emotional release','Responding with care.']]},
    { t:'Creating the restorative experience', i:'Every detail matters in a quiet room.', l:[['Arrival','The first five minutes.'],['Music and silence','Choosing sound.'],['The final rest','Ending class gently.']]},
    { t:'Safety and modifications', i:'Comfort is the goal.', review:true, l:[['Pregnancy in Reformer Yin','General considerations alongside healthcare guidance.'],['Joint sensitivity','Adapting holds for knees, hips and shoulders.'],['Getting on and off the reformer','Safe transitions after long holds.']]},
    { t:'Practice teaching', i:'Teaching your first Reformer Yin class.', l:[['Teaching three shapes','A short practice sequence.'],['Teaching a full class','Your first complete class.'],['Reflection','What the quiet taught you.']]},
    { t:'Final assessment', i:'Written and practical assessment.', review:true, l:[['Written assessment','Format and preparation.'],['Practical assessment','Leading a full class, observed.'],['Completion','Requirements and certificate.']]}
  ]
},
{
  id: 'flowbarre-x', code: 'BX', title: 'FlowBarre X Training', short: 'FlowBarre X',
  tone: 'oxblood', status: 'In development', level: 'Specialist certification', hours: 40,
  format: 'Online academy + in-studio practicum', next: 'Launching late 2027', image: 'img/site/ed-tezza-7995.jpg',
  serif: 'Strength, set to music.',
  tagline: 'Barre precision meets progressive resistance training: heavier weights, foundational patterns and real strength.',
  intro: 'FlowBarre X takes the musicality of barre and adds the principles of strength training. This training covers resistance training foundations, progressive overload and the major movement patterns, so you can lead a class that builds measurable strength without losing the FlowBarre feel.',
  who: 'FlowBarre instructors ready to teach a strength-focused format.',
  outcomes: ['Teach squat, hinge, lunge, push and pull patterns safely','Guide weight selection and progressive overload','Program a FlowBarre X class that balances strength and endurance','Manage intensity in a group setting'],
  includes: ['20 chapters, 60 lessons','FlowBarre X Instructor Manual (in development)','In-studio practicum','Practical assessment'],
  chapters: [
    { t:'The FlowBarre X method', i:'What makes FlowBarre X its own format.', l:[['Introducing FlowBarre X','Barre meets strength.'],['The FlowBarre X class','Structure and feel.'],['Who it is for','The client and the instructor.']]},
    { t:'Foundations of resistance training', i:'The science of getting stronger.', review:true, l:[['How muscles adapt','Stimulus, recovery and adaptation.'],['Load and volume','Sets, reps and weight.'],['Rest and recovery','Programming recovery.']]},
    { t:'Functional anatomy', i:'Anatomy for strength work.', review:true, l:[['Prime movers','The muscles behind each pattern.'],['Stabilizers','Supporting strength.'],['Joint loading','Loading joints safely.']]},
    { t:'Equipment and weight selection', i:'Choosing the right load.', l:[['Dumbbells and kettlebells','What we use.'],['Choosing weight','Helping clients choose well.'],['Equipment safety','Handling and storing weights.']]},
    { t:'Progressive overload', i:'Getting stronger week by week.', review:true, l:[['What is progressive overload?','Principles and methods.'],['Progressing in a group class','Individual progress in a shared room.'],['Tracking progress','Simple tools for clients.']]},
    { t:'Strength training principles', i:'Specificity, overload and recovery.', review:true, l:[['Specificity','Train what you want to improve.'],['Tempo','Lifting and lowering with control.'],['Rep ranges','Strength, hypertrophy and endurance.']]},
    { t:'Foundational movement patterns', i:'The seven patterns.', review:true, l:[['Pattern overview','Squat, hinge, lunge, push, pull, carry, rotate.'],['Assessing patterns','Quick movement screens.'],['Teaching patterns','From bodyweight to load.']]},
    { t:'Squat patterns', i:'Goblet, sumo and split squats.', review:true, l:[['Squat mechanics','Depth, knees and spine.'],['Squat variations','Choosing the right squat.'],['Cueing the squat','Simple, effective cues.']]},
    { t:'Hinge patterns', i:'Deadlifts and good mornings.', review:true, l:[['Hinge mechanics','Hips back, spine long.'],['Hinge variations','Romanian and single-leg deadlifts.'],['Cueing the hinge','Finding the hinge.']]},
    { t:'Lunge patterns', i:'Forward, reverse and lateral lunges.', review:true, l:[['Lunge mechanics','Alignment and loading.'],['Lunge variations','Static, walking and lateral.'],['Cueing the lunge','Stability and depth.']]},
    { t:'Push and pull patterns', i:'Presses and rows.', review:true, l:[['Push mechanics','Presses and push-ups.'],['Pull mechanics','Rows and pulls.'],['Balancing push and pull','Programming for the shoulders.']]},
    { t:'Upper-body strength', i:'Building strong arms, shoulders and back.', l:[['Upper-body sequences','Building blocks.'],['Shoulder health','Stability before load.'],['Finishers','Barre-style finishers after strength.']]},
    { t:'Lower-body strength', i:'Building strong legs and glutes.', l:[['Lower-body sequences','Building blocks.'],['Glutes under load','Heavier glute work.'],['Barre finishers','Pulses after strength.']]},
    { t:'Core stability', i:'Bracing and anti-movement.', review:true, l:[['Bracing','Breath and bracing under load.'],['Anti-rotation','Resisting rotation.'],['Carries','Loaded carries in class.']]},
    { t:'Programming', i:'Designing the FlowBarre X class.', review:true, l:[['Class architecture','Strength blocks and barre blocks.'],['Weekly programming','Rotating focus across the week.'],['Sample class','An annotated class.']]},
    { t:'Intensity management', i:'Effort, rest and RPE.', l:[['Rate of perceived exertion','Teaching effort.'],['Rest intervals','Structuring rest.'],['Reading fatigue','When to scale.']]},
    { t:'Musicality', i:'Strength to a beat.', l:[['Tempo and lifting','Matching tempo to load.'],['Playlists','Music for strength.'],['Silence','When the music should drop.']]},
    { t:'Modifications and safety', i:'Safe strength for every body.', review:true, l:[['Scaling load','Lighter, bodyweight and supported options.'],['Joint considerations','Knees, shoulders and back.'],['Safety in a full room','Space, weights and transitions.']]},
    { t:'Practice teaching', i:'Teaching your first FlowBarre X classes.', l:[['Teaching a pattern','Practice teaching one pattern.'],['Teaching a full class','Your first class.'],['Reflection','Feedback and growth.']]},
    { t:'Final assessment', i:'Written and practical assessment.', review:true, l:[['Written assessment','Format and preparation.'],['Practical assessment','Teaching a full class.'],['Completion','Requirements and certificate.']]}
  ]
},
{
  id: 'fusion', code: 'FX', title: 'FlowFormer x Barre Fusion', short: 'Fusion',
  tone: 'clay', status: 'Waitlist', level: 'Advanced specialist', hours: 24,
  format: 'Online academy + practicum', next: 'Waitlist open for 2027', image: 'img/site/ed-tezza-4146.jpg',
  serif: 'Two disciplines, one class.',
  tagline: 'The best of the FlowFormer and FlowBarre combined into one seamless, intelligently paced class.',
  intro: 'Fusion asks instructors to move fluently between the FlowFormer and the barre. This advanced training teaches the architecture of a fusion class, efficient equipment transitions and the art of balancing resistance and endurance in a single, seamless experience.',
  who: 'Instructors certified in both FlowFormer and FlowBarre.',
  outcomes: ['Design a complete Fusion class','Lead efficient transitions between equipment','Balance resistance work with endurance work','Teach Fusion to mixed-ability groups'],
  includes: ['13 chapters, 39 lessons','The Fusion Instructor Guide','Practicum','Practical assessment'],
  chapters: [
    { t:'Introduction to Fusion', i:'Why Fusion works.', l:[['What is Fusion?','The format and its promise.'],['The Fusion client','Who chooses Fusion.'],['Prerequisites','What you need before this training.']]},
    { t:'Combining movement modalities', i:'Reformer and barre in conversation.', l:[['Complementary strengths','What each modality offers.'],['Avoiding redundancy','Letting each part do its job.'],['Flow between modalities','Creating a single arc.']]},
    { t:'Class architecture', i:'Structuring a Fusion class.', review:true, l:[['The Fusion blocks','Block structure.'],['Timing','Minutes per block.'],['Opening and closing','Where class begins and lands.']]},
    { t:'Equipment transitions', i:'Moving a room efficiently.', l:[['Transition planning','Planning moves in advance.'],['Cueing transitions','Calm, clear direction.'],['Safety in transitions','Springs, straps and space.']]},
    { t:'Movement vocabulary', i:'The Fusion repertoire.', review:true, l:[['Reformer selections','Exercises that suit Fusion.'],['Barre selections','Barre work that suits Fusion.'],['Bridging movements','Movements that link the two.']]},
    { t:'Programming principles', i:'Designing intelligent Fusion classes.', review:true, l:[['Selecting blocks','Choosing what to include.'],['Muscle balance','Across modalities.'],['Variety and consistency','Keeping it fresh and familiar.']]},
    { t:'Balancing resistance and endurance', i:'Springs and pulses.', review:true, l:[['Resistance blocks','Spring-loaded strength.'],['Endurance blocks','High-rep barre work.'],['Pairing blocks','Sequencing for balance.']]},
    { t:'Musicality and pacing', i:'One playlist, two worlds.', l:[['Tempo shifts','Matching tempo to modality.'],['Pacing the class','Managing energy across blocks.'],['Playlists for Fusion','Curating the arc.']]},
    { t:'Sample class sequences', i:'Annotated Fusion classes.', l:[['Sample class one','Lower-body emphasis.'],['Sample class two','Upper-body and core emphasis.'],['Sample class three','Full-body Fusion.']]},
    { t:'Teaching methodology', i:'Leading a fusion room.', l:[['Presence across the room','Teaching from two stations.'],['Cueing across modalities','Consistent language.'],['Demonstration','When and where to demonstrate.']]},
    { t:'Modifications', i:'Options across both modalities.', review:true, l:[['Reformer modifications','Fusion-specific options.'],['Barre modifications','Fusion-specific options.'],['Transition modifications','Making transitions accessible.']]},
    { t:'Practice teaching', i:'Teaching Fusion.', l:[['Teaching a block pair','Practice teaching two blocks.'],['Teaching a full class','Your first Fusion class.'],['Reflection','Feedback and growth.']]},
    { t:'Final assessment', i:'Practical and programming assessment.', review:true, l:[['Programming assessment','Submitting a Fusion class.'],['Practical assessment','Teaching a full class.'],['Completion','Requirements and certificate.']]}
  ]
},
{
  id: 'anatomy', code: 'FA', title: 'Functional Anatomy', short: 'Functional Anatomy',
  tone: 'ink', status: 'Enrolling', level: 'Core module, all instructors', hours: 20,
  format: 'Online, self-paced', next: 'Open enrollment', image: 'img/site/ed-tezza-9481.jpg',
  serif: 'Know the body you teach.',
  tagline: 'A standalone anatomy course for movement teachers: clear, applied and connected to every exercise you teach.',
  intro: 'Functional Anatomy is the anatomy course we wish we had when we started teaching. It is visual, applied and always connected back to movement on the FlowFormer and at the barre. Every instructor at Flowhouse completes it, and every lesson links to the Anatomy Library.',
  who: 'Every Flowhouse instructor, and any movement teacher who wants a deeper understanding of the body.',
  outcomes: ['Use anatomical language accurately','Explain the joint actions in any exercise','Recognize common compensations','Connect anatomy to cueing and modification'],
  includes: ['8 chapters, 24 lessons','Links to the Anatomy Library','Chapter knowledge checks','Anatomy assessment'],
  chapters: [
    { t:'The language of anatomy', i:'Terms, positions and planes.', review:true, l:[['Directional terms','Describing location in the body.'],['Planes and axes','Describing movement.'],['Joint actions','Naming movement precisely.']]},
    { t:'The skeleton', i:'The framework of movement.', review:true, l:[['The axial skeleton','Skull, spine, ribs and sternum.'],['The appendicular skeleton','Limbs and girdles.'],['Bony landmarks','What we cue from.']]},
    { t:'Muscles and movement', i:'How muscles create and control movement.', review:true, l:[['Muscle actions','Concentric, eccentric and isometric.'],['Agonists and antagonists','Muscles in partnership.'],['Muscle chains','Integrated movement.']]},
    { t:'The spine and core', i:'The center of every class.', review:true, l:[['Spinal anatomy','Vertebrae, discs and curves.'],['The deep core','Transversus, multifidus, diaphragm and pelvic floor.'],['The superficial core','Rectus abdominis and obliques.']]},
    { t:'The pelvis and hips', i:'The link between spine and legs.', review:true, l:[['Pelvic anatomy','Bones and orientation.'],['Hip joint','Structure and range.'],['The gluteal complex','Maximus, medius and minimus.']]},
    { t:'The shoulder complex', i:'Mobility with stability.', review:true, l:[['Shoulder anatomy','Joints of the shoulder complex.'],['Scapular movement','Elevation, depression, protraction and retraction.'],['The rotator cuff','Small muscles, big role.']]},
    { t:'Knees, ankles and feet', i:'The foundation.', review:true, l:[['The knee','Structure and tracking.'],['The ankle','Mobility and stability.'],['The foot','Arches and balance.']]},
    { t:'Breath and the nervous system', i:'Breathing, regulation and movement.', review:true, l:[['Breathing anatomy','The diaphragm and rib cage.'],['The nervous system in movement','Motor control basics.'],['Breath and the core','Pressure and support.']]}
  ]
},
{
  id: 'continuing', code: 'CE', title: 'Continuing Education', short: 'Continuing Education',
  tone: 'sand', status: 'Open to certified instructors', level: 'Ongoing', hours: 12,
  format: 'Monthly workshops + recordings', next: 'New release every month', image: 'img/site/team-hero-2026.jpg',
  serif: 'Never finished.',
  tagline: 'Monthly workshops, deep dives and new variations that keep your teaching evolving long after certification.',
  intro: 'Certification is the beginning. Continuing Education keeps Flowhouse instructors learning together through monthly workshops, recorded team trainings, anatomy deep dives and new movement variations. Each module counts toward your annual continuing education hours.',
  who: 'All certified Flowhouse instructors and partner-studio instructors.',
  outcomes: ['Complete 12 hours of continuing education each year','Add new variations to your teaching each month','Deepen your anatomy and programming knowledge','Grow alongside the Flowhouse team'],
  includes: ['Monthly workshop and recording','Quarterly anatomy deep dive','Programming inspiration','CE hours tracking'],
  chapters: [
    { t:'Winter 2027: Foundations revisited', i:'A return to the essentials with fresh eyes.', l:[['January workshop: The art of the cue','Refining your cueing with fewer, better words.'],['February deep dive: The shoulder complex','Shoulder stability in planks and straps.'],['March variations: Lunges, revisited','Six new lunge variations for the lower-body block.']]},
    { t:'Spring 2027: Programming', i:'Building more intelligent classes.', l:[['April workshop: Playlists that program','Music as a sequencing tool.'],['May deep dive: The hips','Hip mobility and glute activation.'],['June variations: Oblique blocks','New oblique combinations.']]},
    { t:'Summer 2027: Teaching at scale', i:'Preparing for busy seasons and new studios.', review:true, l:[['July workshop: Teaching a full summer room','Managing full classes with care.'],['August deep dive: Breath','Breathing mechanics for instructors.'],['September variations: Upper body in straps','New strap sequences.']]}
  ]
}
];

/* Draft knowledge-check questions for FlowFormer chapters (awaiting Sam's review) */
FH.quiz = {
  'flowformer-1': [
    {q:'Which three ideas does every Flowhouse decision return to?', o:['Speed, intensity and volume','Intentional movement, quiet strength and genuine hospitality','Flexibility, cardio and balance','Music, lighting and retail'], a:1},
    {q:'An instructor at Flowhouse is described as part coach, part host and part…', o:['Salesperson','Guardian of the room','Choreographer','Receptionist'], a:1},
    {q:'Which of these is a professional expectation covered in this chapter?', o:['Arriving prepared with a planned class','Changing the class format without notice','Teaching from memory only','Skipping the room reset'], a:0}
  ],
  'flowformer-2': [
    {q:'Time under tension primarily builds…', o:['Power through momentum','Strength and endurance without impact','Cardiovascular speed','Passive flexibility'], a:1},
    {q:'Flowhouse teaches which breathing pattern as a default?', o:['Belly breathing only','Lateral thoracic breathing','Breath holding','Mouth-only breathing'], a:1},
    {q:'Intentional movement asks clients to move with…', o:['Momentum','Attention','Maximum speed','Heavy springs'], a:1}
  ],
  'flowformer-3': [
    {q:'Why is a lighter spring not always easier on the FlowFormer?', o:['It is always harder','Less resistance can mean more instability to control','Springs make no difference','Light springs are only for stretching'], a:1},
    {q:'What should happen before every class?', o:['A pre-class setup and safety check','A spring removal','A full maintenance service','Nothing'], a:0},
    {q:'The overhead bungees load the body…', o:['Exactly like springs','Differently to springs','Only for the legs','Only in Reformer Yin'], a:1}
  ],
  'flowformer-7': [
    {q:'Which block follows center core in the signature class?', o:['Upper body','Stretch','Lower body — left','Obliques'], a:2},
    {q:'Good spring sequencing aims to make spring changes…', o:['Frequent and random','Minimal, logical and safe','Only at the end','Unnecessary'], a:1},
    {q:'The signature class runs for…', o:['30 minutes','45 minutes','50 minutes','75 minutes'], a:2}
  ],
  'flowformer-8': [
    {q:'Before offering a tactile cue an instructor must…', o:['Ask for and respect consent','Wait until the end of class','Demonstrate first','Increase the spring'], a:0},
    {q:'Layered cueing usually begins with…', o:['Refinement','Position','Music','Breath only'], a:1},
    {q:'Modifications are best offered…', o:['By singling out one client','To the whole room as options','Only after class','Never'], a:1}
  ]
};
