/* flowbarre 100-hour Teacher Training — Module 05 (built from the manual's exercise library) and Modules 06–12. */
(function(FH){
const C = FH.cert, M = FH.certM;
const EX = {}; (FH.fbExercises||[]).forEach(e => EX[e.id] = e);
C.EX = EX;

/* Curtsy is in the BFA exercise bank but not in the flowbarre manual. Draft for founder review. */
C.draftEx = {
 'curtsy-lunge': {id:'curtsy-lunge', name:'Curtsy Lunge at the Barre', draft:true, code:'Draft', page:null,
  lede:'Facing the barre, one leg steps diagonally behind the other and both knees bend, like a curtsy. It loads the seat, especially the outer hip, and the front thigh.',
  equipment:'Barre; optional small ball under the back knee as a range marker', focus:'Gluteus medius and maximus, quadriceps, adductors; pelvic control',
  reps:'full range · 8 half range · 8 pulses at the bottom · 8 counts hold, then switch sides',
  setup:['Face the barre, hands resting lightly on it, feet hip-width and parallel.','Stand tall: pelvis level, ribs over the pelvis, shoulders down.','Shift the weight into the left foot.'],
  execution:['Step the right foot diagonally back behind the left, landing on the ball of the foot.','Bend both knees to lower an inch or a few inches; the front knee stays over the second toe.','Press through the front heel to rise, keeping the back foot where it is.','Move to half range, then pulses at the bottom, then a short hold.','Step the back foot home and repeat on the second side.'],
  breath:['Inhale to lower.','Exhale to rise.'],
  cues:['Hips stay square to the barre.','Front knee over the second toe.','Lower straight down, not forward.','Press the floor away with the front heel.'],
  alignment:['Hips square to the barre','Front knee tracking over the second toe','Torso upright, ribs over pelvis'],
  compensations:['Hips twist open toward the back leg — make the step smaller and square the hips.','Front knee drops inward — reduce the depth and cue the knee toward the little toe.','Torso pitches forward — lighten the hands and lift the chest.','Back knee drops to the floor — shorten the range.'],
  regressions:['Take a smaller step and stay higher.','Keep both hands on the barre.','Replace with a static split-stance lunge.'],
  progressions:['Add pulses and a long hold at the bottom.','From the bottom, sweep the back leg out to the side (curtsy to side lift).','Lift the front heel into relevé for the hold.'],
  safety:['Knee pain: stay higher, or replace with a split-stance lunge.','Hip replacement: avoid crossing the leg behind the midline unless the client’s surgeon or physiotherapist has cleared it; posterior-approach precautions often restrict adduction past midline.','Balance concerns: both hands on the barre, small step.'],
  primary:['Gluteus medius','Gluteus maximus','Quadriceps'], secondary:['Adductors','Hamstrings','Calves','Obliques'],
  beat:'Full range on two counts each way, then pulses on every beat.', flow:'Follows the Lunge Series naturally, already in split stance at the barre.', ballerina:'Torso tall like a révérence, the curtsy at the end of a ballet class.', holistic:'Soft face, steady breath through the pulses.', photos:[]}
};
const getEx = (id) => EX[id] || C.draftEx[id];

/* ---------- Module 05: one lesson per BFA exercise bank entry ---------- */
const exLessons = [];
exLessons.push({id:'m05-intro', t:'How to use the exercise library', min:30,
  obj:['Read a library page: setup, execution, muscles, alignment, mistakes, cueing, modifications, progressions and safety','Understand how the BFA exercise bank maps to flowbarre exercises'],
  b:[['The library','The flowbarre manual teaches 77 exercises in eleven sections (Part 7, pp170–348). This module teaches the exercises in the BFA exercise bank, grouped as they appear in class: warm-up, upper body, thighs, seat, core, mobility and stretches, and cool-down. Where the BFA names a family (“chair”, “standing glutes”), the lesson teaches our main version and lists the related flowbarre versions.'],
     ['Every page, the same order','Setup, execution, muscles worked, alignment, common mistakes, cueing with P.E.A.C.E. R&R, modifications, progressions and safety. Learn the page in this order and you will be able to teach any exercise in the library.'],
     ['Feel it first','Take every exercise in your own body before you watch the video a second time. Then cue it out loud to music.']],
  refs:['7.1 p170','11.4 p431','11.5 p432'], take:['Same order on every page','The BFA bank maps to flowbarre names'],
  kc:[['In what order are library pages taught?',['Cues first','Setup, execution, muscles, alignment, mistakes, cueing, modifications, progressions, safety','Safety only','Any order'],1,'']],
  vid:{len:'5 min', pts:['How a library page is organized','Mapping the BFA bank','Read, feel, cue']}});
C.bank.forEach((b, i) => {
  const ids = b.ex.length ? b.ex : ['curtsy-lunge'];
  const e = getEx(ids[0]); if (!e) return;
  const others = ids.slice(1).map(getEx).filter(Boolean);
  const pages = ids.map(getEx).filter(x=>x&&x.page).map(x=>x.code+' p'+x.page);
  const peace = [
    ['Position', (e.setup||[]).slice(0,2).join(' ')],
    ['Exercise name', 'This is '+e.name+'.'],
    ['Action', (e.execution||[])[0]||''],
    ['Concept', (e.cues||[])[0]||''],
    ['Explanation', [(e.breath||[])[0], e.beat].filter(Boolean).join(' ')],
    ['Return', 'Come back to the starting position with control.'],
    ['Repeat', 'Eight more from here; I’ll count you down.']
  ];
  exLessons.push({id:'m05-'+(b.ex[0]||'curtsy-lunge'), t:(e.name.toLowerCase().includes(b.bfa.toLowerCase().split(/[ /]/)[0])?e.name:b.bfa.replace(/^./,c=>c.toUpperCase())+' · '+e.name),
    min: b.g==='cool'||b.g==='warm' ? 25 : 25, group:b.g, bank:b, exId:e.id, draft:!!e.draft,
    review: !!e.draft,
    obj:['Set up, perform and demonstrate '+e.name+' with correct alignment','Name the muscles worked and the common mistakes','Cue it with P.E.A.C.E. R&R and offer a modification and a progression'],
    ex:e, others, peace, refs: pages.length?pages:['Draft · not yet in the manual'],
    take:[ (e.alignment||[])[0], (e.cues||[])[0], (e.safety||[])[0] ].filter(Boolean),
    kc: buildKc(e),
    asg: {kind:'text', t:'Cue it out loud', d:'Record yourself cueing '+e.name+' with P.E.A.C.E. R&R to music (one set, about 90 seconds). Write the cue that felt most natural.'},
    vid:{len: b.g==='warm'||b.g==='cool' ? '6–8 min' : '4–6 min', pts:['Setup, front and side views','Full range, half range, pulses and hold to music','Two common mistakes and the fix','One modification and one progression','P.E.A.C.E. R&R cue sequence'], ex:ids, eq:e.equipment||e.props||'Barre', setup: /mat|supine|prone|kneel|seated|side/i.test((e.props||'')+(e.equipment||'')) ? 'Mat, camera low at side angle' : 'Barre, camera at side angle plus one front pass'}
  });
});
function buildKc(e){
  const q=[];
  const prim=(e.primary||[]);
  if (prim.length) {
    const wrong=['Biceps brachii','Soleus','Rhomboids','Pectoralis major','Hamstrings','Quadriceps','Gluteus maximus','Rectus abdominis','Triceps brachii','Deltoid'].filter(m=>!prim.some(p=>p.toLowerCase().includes(m.toLowerCase().split(' ')[0])));
    const opts=[prim[0], wrong[0], wrong[3], wrong[6]];
    q.push(['Which is a primary muscle in '+e.name+'?', opts, 0, 'Primary muscles: '+prim.join(', ')+'.']);
  }
  if ((e.compensations||[]).length) {
    const c=e.compensations[0].split(/ — /);
    q.push(['Common mistake: “'+c[0]+'” What is the fix?', [c[1]||'Shorten the range and reset alignment','Go faster to finish the set','Add a heavier weight','Ignore it'], 0, '']);
  }
  return q;
}
/* Mobility: stretches after each section */
const mob = C.stretches.filter(s=>s.after!=='Cool-down').map(s => {
  const list=s.ex.map(getEx).filter(Boolean);
  return {id:'m05-stretch-'+s.after.toLowerCase().replace(/[^a-z0-9]+/g,'-'), t:'Stretches after '+s.after.toLowerCase(), min:30, group:'mob', stretchSet:list,
    obj:['Teach the stretches that release the '+s.after.toLowerCase()+' block','Give the second side the same time as the first'],
    b:[['Why stretch here','Every lower-body block in flowbarre ends with a stretch that releases the muscles just worked (manual 5.10). It is a pause with a purpose: breathe, release and reset alignment before the next block.'],
       ['The stretches', list.map(x=>x.name+' — '+x.lede).join(' ')]],
    refs:list.map(x=>x.code+' p'+x.page), take:['A stretch grows out of the work it releases','Same time on both sides'],
    kc:[['A stretch between blocks should feel…',['Painful','Like mild, comfortable tension','Like nothing','Like a strong pull at end range'],1,'']],
    vid:{len:'5–7 min', pts:list.map(x=>x.name), ex:s.ex, eq:'Barre, mat', setup:'Side angle'}};
});
/* Order: warm, upper, thigh, seat, core, mobility, cool */
const ordered = [exLessons[0], ...['warm','upper','thigh','seat','core'].flatMap(g=>exLessons.filter(l=>l.group===g)), ...mob, ...exLessons.filter(l=>l.group==='cool')];

M('05','m05','The Exercise Library',
 'Every exercise in the BFA exercise bank, taught the flowbarre way, with the stretches that follow each section.','lib', ordered, {grouped:true});

/* ---------- Module 06 ---------- */
M('06','m06','Musicality and Sequencing',
 'The beat, the phrase and the playlist, and how to put a balanced 45-minute flowbarre class together.','mus',[
 {id:'m06-beat', t:'The beat and the phrase', min:50,
  obj:['Find the downbeat and count 8-count phrases','Start sets and changes at the top of a phrase'],
  b:[['Why music matters','In barre, music does real work. A steady beat keeps a room moving together, helps clients sustain effort and gives you a structure for counting, timing and transitions. Moving on the beat is assessed in the BFA practical exam.'],
     ['Beats and phrases','Most popular music is built in phrases of eight beats, grouped into sections of four phrases (32 counts). The first beat of a phrase, the “one”, often has a stronger accent. Listen for drum hits, a new vocal line or a change in the bass.'],
     ['Using the phrase','Start a new set at the top of a phrase and change range or position at a new phrase. Give the room a lead-in: “and five, six, seven, eight”. When changes land on the phrase, the class feels effortless and clients can anticipate what comes next.'],
     ['Practice','Put on any song and clap the beat. Count to eight over and over until you can feel the “one” without counting. Then march to it, then plié to it.']],
  refs:['2.5 p46','5.3 p126','9.2 p385'], take:['Phrases of 8, sections of 32','Change on the one'],
  kc:[['How many beats are in a typical phrase of popular music?',['Four','Six','Eight','Twelve'],2,''],
      ['When is the best moment to change position?',['Anywhere mid-phrase','At the top of a new phrase','Only between songs','When the teacher remembers'],1,'']],
  asg:{kind:'text', t:'Phrase map', d:'Choose one song. Write its BPM and map its first 64 counts: where each phrase starts and where the sections change.'},
  vid:{len:'8 min', pts:['Finding the beat','Counting phrases','Lead-ins','Demonstrate a set starting on the one'], eq:'Barre, speaker', setup:'Music audible on camera'}},
 {id:'m06-tempo', t:'Tempo, BPM and building a playlist', min:50,
  obj:['Choose tempos for each block','Build a 45-minute playlist that supports the class arc'],
  b:[['Tempo by block','Starting points from the manual: Arrival & Activation 115–125 BPM; Upper Body 120–130; Thigh Series 125–132; Seat & Posterior Chain 120–130; Core & Obliques 110–125; Release & Restore 60–90 or no clear beat. Choose tempo for the work, not just the mood.'],
     ['Building the playlist','Songs that run into each other with no long silences. A change of track marks a change of block. Volume loud enough to carry energy and quiet enough for every client to hear you; turn it down for complex setups and the final stretch.'],
     ['Licensing','Group fitness classes are public performances. Studios need appropriate music licensing (for example through a licensed fitness-music service or performing-rights licenses). Confirm your studio’s arrangement before building playlists for class.']],
  refs:['2.5 p46','6.6 p155','11.6 p433'], take:['Tempo for the work','If clients cannot hear you, the music is too loud'],
  kc:[['A typical starting tempo for the Thigh Series is…',['60–90 BPM','100–110 BPM','125–132 BPM','150+ BPM'],2,'6.6.']],
  asg:{kind:'upload', t:'Build a class playlist', d:'Build a 45-minute playlist block by block. List each track, its BPM and the block it serves.'},
  vid:{len:'7 min', pts:['Tempo table','Transitions between tracks','Volume','Music licensing basics']}},
 {id:'m06-counting', t:'Counting and cueing to music', min:50,
  obj:['Count the room in and out of sets','Switch between counting and coaching'],
  b:[['Count, then coach','Count the first phrase to set the tempo, switch to coaching cues, then return to the count for the last eight and for every transition. You do not need to count every repetition.'],
     ['Announcing changes','Announce tempo and range changes a phrase before they happen, in the same words each time: “Doubles in four — three, two, one, slow it down.”'],
     ['Holds','Count holds down out loud, usually over four or eight counts, so clients know exactly when it ends. Counting down is one of the kindest things you can do in a hard set.']],
  refs:['5.6 p133','9.2 p385'], take:['Count the first eight and the last eight','Announce changes a phrase ahead'],
  kc:[['When should you return to counting during a set?',['Never','Only at the start','For the last eight and every transition','Every repetition'],2,'']],
  vid:{len:'6 min', pts:['Count, coach, count','Announcing changes','Counting holds down'], ex:['parallel-thigh','standing-seat-in-profile'], eq:'Barre, music'}},
 {id:'m06-arc', t:'The 45-minute class: seven blocks', min:50,
  obj:['Name the seven blocks and their purpose','Explain why the order works'],
  b:[['Seven blocks','Arrival & Activation, Upper Body, Thigh Series, Seat & Posterior Chain, Core & Obliques, the Final Series and Release & Restore. Each working block takes one region to fatigue through small, controlled ranges, releases it with a short stretch and flows into the next.'],
     ['Why this order','Warm-up first to raise temperature and rehearse positions. Upper body early, while posture is fresh. Thighs while attention is high. Seat after thighs, carrying the class to the floor. Core on the mat as heart rate comes down. The Final Series of back work balances the forward curl of the C-curve. Release & Restore last, ending in stillness.'],
     ['How this meets the BFA structure','The BFA practical requires a dynamic warm-up through all planes, upper body for all major muscle groups, thighs and glutes, core including a curl and round back, a stretch after each section and a full-body final stretch. The seven-block flowbarre class covers every one of these.']],
  refs:['6.1 p144','6.2 p147','6.3 p149','6.4 p151'], take:['Seven blocks, one arc','Stretch after every lower-body block'],
  kc:[['Why does the Final Series of back work follow core?',['To raise heart rate','To balance the forward curl of the C-curve','To stretch the calves','It is optional'],1,'6.1.'],
      ['Which is required in the BFA practical core section?',['Plank only','Curl / C-curve and round back','Side plank','Back dancing'],1,'BFA exercise bank.']],
  vid:{len:'9 min', pts:['The seven blocks','Why this order','Mapping to the BFA required sections']}},
 {id:'m06-sequence', t:'Sequencing and class balance', min:50,
  obj:['Sequence exercises so no muscle group is overworked or neglected','Plan transitions that keep the room moving'],
  b:[['Balance','Check every class against a simple list: biceps, triceps, shoulders, chest and back in the upper body; front, inner and back of thigh; glutes in extension and abduction; abdominals in flexion and rotation; back extensors. Class balance is one of the six categories in the BFA practical.'],
     ['Transitions','Plan the route between exercises so clients are already in place for the next one. Avoid carrying the room from mat to barre and back. Put props out before class. Transitions are short and planned; standing around while the teacher thinks is not a stretch.'],
     ['Unilateral and bilateral','Single-leg work builds balance and evens out sides; always give both sides the same work. Bilateral work is easier to teach to a mixed room.'],
     ['Keep it simple','Overly complicated programming is one of the BFA’s common reasons for losing points. One clear idea per set, layered slowly, beats a complicated combination.']],
  refs:['6.5 p153','6.8 p157','6.9 p159','6.10 p160'], take:['Check the balance list every class','Simple beats complicated'],
  kc:[['Which is a BFA reason for point deductions?',['Too simple','Overly complicated programming','Too much music','Stretching after sections'],1,'']],
  vid:{len:'7 min', pts:['The balance checklist','Transition routes','Layering one idea at a time']}},
 {id:'m06-design', t:'Designing a class and teaching levels', min:50,
  obj:['Write a complete class plan','Teach one class to a mixed-level room'],
  b:[['A written plan','For every block: exercises, timings, music, tempo, ranges, a modification and a progression for each exercise, and a reason for each sequencing choice. The plan should land within two minutes of 45.'],
     ['Levels in one room','Teach the middle of the room and offer options up and down. Start everyone in the same base, then offer the progression to those ready for it. Use the same words for options every class so clients learn them.'],
     ['Consistency without sameness','Keep the structure and change the content: rotate exercises within blocks, change the theme, tempo or props. Regulars get variety; first-timers still get a class they can follow.']],
  refs:['6.7 p156','6.12 p162','6.13–6.15 pp163–167','9.9 p395','9.10 p396'], take:['Plan within two minutes of 45','Teach the middle, offer up and down'],
  kc:[['How do you teach a mixed-level room?',['Teach the most advanced client','Teach the middle and offer options up and down','Split the room in half','Only beginner options'],1,'6.7.']],
  dl:['class-plan'], asg:{kind:'upload', t:'Draft class plan', d:'Using the class planning template, write a complete 45-minute class. Your mentor will return comments before Module 11.'}, quiz:'06',
  vid:{len:'8 min', pts:['Walk through a written plan','Levels in one room','Rotating content']}}
]);

/* ---------- Module 07 ---------- */
M('07','m07','The Art of Teaching',
 'Cueing with P.E.A.C.E. R&R, the layers of a cue, visual and tactile cues, consent, and your presence in the room.','cue',[
 {id:'m07-peace', t:'P.E.A.C.E. R&R', min:30,
  obj:['Cue any exercise in the seven-step order','Explain why every flowbarre teacher cues the same way'],
  b:[['The framework','Seven steps, always in the same order: Position, Exercise name, Action, Concept, Explanation, Return, Repeat. It is how every flowbarre teacher introduces an exercise, so a client hears the same clear structure in every class.'],
     ['Parallel Thigh, cued in order','Position: “Face the barre, feet parallel, heels lifted.” Exercise name: “This is Parallel Thigh.” Action: “Bend your knees and lower an inch; lift an inch.” Concept: “Draw the tailbone gently down for a long line.” Explanation: “One pulse per count, ribs over hips.” Return: “Lift back to your starting height.” Repeat: “Eight more from here.”'],
     ['Learn it until it disappears','At first the order feels mechanical. With practice it becomes how you think. Once the room is moving, the layers of a cue tell you what to add next.']],
  refs:['9 p380'], take:['Position, Exercise name, Action, Concept, Explanation, Return, Repeat'],
  kc:[['What comes straight after the Exercise name?',['Concept','Action','Return','Position'],1,''],
      ['Which step names the focus that makes the exercise work?',['Action','Concept','Repeat','Position'],1,'']],
  asg:{kind:'text', t:'Write three P.E.A.C.E. R&R scripts', d:'Write the seven steps for one upper-body, one thigh and one core exercise.'},
  vid:{len:'7 min', pts:['The seven steps','Parallel Thigh cued in order','Common slips: skipping Position, over-explaining'], ex:['parallel-thigh'], eq:'Barre, music'}},
 {id:'m07-layers', t:'The layers of a cue and correcting a room', min:30,
  obj:['Add layers of cueing once the room is moving','Correct the room before the individual'],
  b:[['Layers','Once the room is moving, layer: alignment, then engagement, then breath and tempo, then imagery and intention. Add one layer at a time, and only when the one before has landed.'],
     ['Correct the room first','Give a general correction to the whole room before singling anyone out: “Everyone, check your knees are over your toes.” If one person still needs help, go to them, or use their name kindly and specifically.'],
     ['Say what you want','Positive, specific cues work better than negative ones. “Lengthen the back of the neck” rather than “Don’t crane your neck”. Avoid vague cues such as “engage everything” and misleading ones such as “burn the fat”.']],
  refs:['9.1 p382','9.4 p388','9.6 p391'], take:['One layer at a time','Room first, then individual','Say what you want to see'],
  kc:[['Which cue is best?',['“Don’t arch your back”','“Draw the navel in and lengthen the tailbone down”','“Engage everything”','“Burn it out”'],1,'']],
  vid:{len:'6 min', pts:['Four layers','Room-first correction','Rewriting negative cues']}},
 {id:'m07-vvt', t:'Verbal, visual and tactile cues', min:30,
  obj:['Choose the right type of cue','Demonstrate well and know when to stop demonstrating'],
  b:[['Verbal','The default: clear, specific and available to the whole room at once.'],
     ['Visual','A demonstration, or a gesture showing direction: a hand drawing downward for “drop the shoulders”. Demonstrate a new exercise, then get off the mat or step away from the barre and teach the room by watching it.'],
     ['Tactile','A clear, open-palm touch that gives the client a point to move toward or away from. Used individually, with consent, only when it adds something words cannot. The BFA practical requires both verbal and hands-on corrections.']],
  refs:['2.6 p47','9.3 p386','9.7 p393'], take:['Verbal is the default','Demonstrate, then watch the room'],
  kc:[['When should you use a tactile cue?',['Always','When it adds something words cannot, and with consent','Never','Only with regulars'],1,'2.8, 9.3.']],
  vid:{len:'6 min', pts:['The same correction three ways','When to demonstrate','Where to stand to see the room'], eq:'Barre, participant'}},
 {id:'m07-consent', t:'Consent and hands-on adjustments', min:30,
  obj:['Ask for consent every time in a way that makes no easy','Give safe, professional hands-on adjustments'],
  b:[['Ask every time','Ask before every assist, every time, even with regular clients: consent given last week is not consent today. Ask in a way that makes “no” easy: “Would a hands-on cue help here?” A client may decline or withdraw consent mid-assist; accept it without comment and keep teaching with words. Consent cards or a quiet check-in at the start of class let clients choose privately.'],
     ['Quality of touch','Make your presence known before you touch. Tell the client what you will do. Use an open palm, light and clear, on a safe area such as the upper back, shoulder blade, outer hip or the side of the knee. Give direction, never force: an assist guides awareness and never pushes a client into a deeper position.'],
     ['Where not to touch','Avoid the chest, inner thigh, buttocks and front of the pelvis, and anywhere a client has told you is injured. Do not adjust pregnant clients’ abdomens or apply pressure into a stretch.'],
     ['Examples','Parallel Thigh: a light palm between the shoulder blades to lift the chest. Standing Seat in Profile: a hand resting on the outer hip of the working side to show “square the hips”. Push-ups: a fingertip between the shoulder blades to cue “widen the back”.']],
  refs:['2.8 p50','9.3 p386'], take:['Consent every time','Guide, never force','Open palm, safe areas only'],
  kc:[['A client says yes to an assist, then tenses and says “actually, no”. You…',['Finish the assist quickly','Stop immediately, thank them and continue with words','Ask why','Try again later in the set'],1,'2.8.'],
      ['Which is a safe area for a tactile cue?',['Inner thigh','Upper back between the shoulder blades','Front of the pelvis','Abdomen of a pregnant client'],1,'']],
  asg:{kind:'log', t:'Practice consent-based adjustments', d:'With a willing practice partner, practice asking for consent and giving three adjustments from the lesson. Log 30 minutes as practice teaching.'},
  vid:{len:'8 min', pts:['Asking for consent','Consent cards','Three safe adjustments','Where not to touch','Accepting no'], eq:'Barre, mat, participant', setup:'Participant who has agreed to be filmed; signed release'}},
 {id:'m07-presence', t:'Presence, voice and professionalism', min:30,
  obj:['Use voice, energy and position in the room deliberately','Describe the attributes of a great barre teacher'],
  b:[['Voice','Speak from the diaphragm, at a pitch you can sustain for 45 minutes. Vary pace and volume: lower and slower for setups and stretches, brighter for the last eight. Use a microphone in larger rooms.'],
     ['Energy','Match the room, then lead it. Your energy sets the tone in the first two minutes.'],
     ['Moving through the room','Teach from where you can see everyone, then move. Walk the room during holds so you can see from the side and the back.'],
     ['Professionalism','Arrive early, start and finish on time, know names, speak kindly and specifically, keep personal topics out of class, and never criticize another teacher or method. Presence and professionalism are part of the practical exam.']],
  refs:['2.4 p44','9.5 p390','10.1 p404','10.2 p405'], take:['Lower and slower for setups','See the room from the side and the back'], quiz:'07',
  kc:[['The tone of a class is mostly set…',['In the last block','In the first two minutes','During the stretch','After class'],1,'']],
  vid:{len:'6 min', pts:['Voice','Energy','Where to stand','Professional habits']}}
]);

/* ---------- Module 08 ---------- */
M('08','m08','Modifications and Safety',
 'Screening, scope of practice and the modifications, progressions and contraindications for the clients you will meet.','cue',[
 {id:'m08-screen', t:'Screening, scope and when to refer', min:30, review:true,
  obj:['Screen clients before class','Stay within a fitness professional’s scope of practice'],
  b:[['Before class','Ask every new client, privately: any injuries, surgeries, pregnancy, or conditions you should know about today? Studio intake forms should include health screening and, where appropriate, a medical clearance process (manual 8.2, 8.19; ACSM pre-participation screening).'],
     ['Scope','Barre teachers do not diagnose, treat or rehabilitate injuries, and do not give medical or nutrition advice beyond general guidelines. You can offer a modification, a pain-free option or rest, and suggest the client speaks with a qualified health professional.'],
     ['When to stop and refer','Pain that is sharp, worsens or changes the way someone moves; numbness or tingling; dizziness; chest pain; or anything the client is worried about. Stop, offer rest or an alternative, and refer.'],
     ['Emergency readiness','Know the studio emergency procedure, exits, phone and first-aid kit. Current CPR and first-aid certification is strongly recommended and may be required by your studio (manual 11.3 lists this as a studio decision).']],
  refs:['8.1 p352','8.2 p353','8.17 p373','8.19 p375'], src:['acsmGuide'], take:['Ask privately before class','Offer options, do not diagnose','Know the emergency procedure'],
  kc:[['Which is within a barre teacher’s scope?',['Diagnosing a sprain','Prescribing rehab','Offering a pain-free modification and suggesting a health professional','Recommending supplements'],2,'8.19.']],
  vid:{len:'6 min', pts:['A private check-in script','Scope of practice','Stop and refer','Emergency readiness']}},
 {id:'m08-joints', t:'Knees, back, shoulders, wrists and neck', min:30, review:true,
  obj:['Modify the most common joint complaints','Know the precautions after joint replacement'],
  b:[['Knees','Stay higher in pliés and chairs, keep knees behind the toes and over the second toe, use a ball or block between the thighs, avoid kneeling on a hard surface (fold the mat). After a knee replacement, avoid deep flexion and kneeling unless cleared.'],
     ['Lower back','Keep the pelvis neutral or a gentle tuck, avoid a hard arch in seat work, support the head in core work, shorten levers. After a hip replacement, respect the surgeon’s precautions: posterior-approach precautions commonly restrict deep hip flexion, adduction past midline and internal rotation.'],
     ['Shoulders, wrists and neck','Lower the arms below shoulder height, lighten or drop the weights, work on fists or forearms instead of flat hands, support the head with the hands or a ball in curls. After a shoulder replacement, follow the client’s clearance on overhead and weight-bearing work.']],
  refs:['8.3–8.11 pp355–364'], take:['Higher, shorter, supported','Joint replacement: follow the surgeon’s precautions'],
  kc:[['A client with wrist pain in push-ups. Best option?',['Push through','Forearms or fists, or push-ups at the barre','Add weight','Skip the class'],1,'8.7.'],
      ['Which movement is commonly restricted after a posterior-approach hip replacement?',['Hip extension','Adduction past the midline','Ankle pointing','Shoulder flexion'],1,'8.5.']],
  vid:{len:'8 min', pts:['A modification for each joint','Joint replacements','Demonstrate on knees, wrists, neck'], eq:'Barre, mat, ball, block'}},
 {id:'m08-pregnancy', t:'Pregnancy and postnatal clients', min:30, review:true,
  obj:['Teach pregnant clients safely with appropriate modifications','Recognize warning signs and pelvic floor or abdominal symptoms postnatally'],
  b:[['Pregnancy','For people with uncomplicated pregnancies, regular exercise is recommended (ACOG Committee Opinion 804). Clients should have their care provider’s go-ahead. Modify: feet hip-width, shorter holds, avoid lying flat on the back for long periods after the first trimester, avoid deep twists and full C-curves later in pregnancy, avoid overheating, and keep balance work close to the barre.'],
     ['Stop and refer in pregnancy','Vaginal bleeding, regular painful contractions, fluid leaking, dizziness or fainting, chest pain, shortness of breath before exertion, headache, calf pain or swelling, or muscle weakness affecting balance.'],
     ['Postnatal','Return is gradual and should follow the care provider’s clearance. Watch for doming or coning along the midline in core work, leaking or heaviness. Modify with head-down curls, shorter ranges and exhale on effort, and suggest a pelvic health physiotherapist.']],
  refs:['8.12 p365','8.13 p367'], src:['acog'], take:['Exercise is recommended in uncomplicated pregnancy','Know the stop signs','Postnatal: gradual, cleared, pelvic health referral'],
  kc:[['Which is a sign to stop exercise in pregnancy?',['Mild muscle fatigue','Vaginal bleeding','Feeling warm','Shaking in a hold'],1,'ACOG 804.']],
  vid:{len:'8 min', pts:['Guidelines','Modifications by block','Warning signs','Postnatal return'], setup:'Talking head; modification demos on a non-pregnant demonstrator unless a pregnant participant consents'}},
 {id:'m08-populations', t:'Hypermobility, bone health, older adults and beginners', min:30, review:true,
  obj:['Modify for hypermobility, osteoporosis and balance concerns','Help a deconditioned beginner succeed in class'],
  b:[['Hypermobility','Work in the middle of the range, micro-bend in knees and elbows, cue muscle over stretch.'],
     ['Bone health','For osteoporosis or low bone density, avoid loaded spinal flexion and twisting, such as deep C-curves and seated twists with force; favor neutral spine, back extension and balance work. Follow the client’s clinician’s guidance (manual 8.15; Bone Health & Osteoporosis Foundation).'],
     ['Older adults and balance','Keep the barre close, progress balance slowly, allow extra time for floor transitions, and offer a chair option.'],
     ['Beginners','Fewer reps, shorter holds, more rest, the same base as everyone else. Tell them what will happen next and that shaking is normal.']],
  refs:['8.14 p369','8.15 p370','8.16 p372','8.18 p374'], src:['nof'], take:['Osteoporosis: avoid loaded flexion and twisting','Beginners: same base, less volume'],
  kc:[['Which is generally avoided for clients with osteoporosis?',['Back extension','Loaded spinal flexion with twisting','Balance at the barre','Standing seat work'],1,'8.15.']],
  vid:{len:'7 min', pts:['Hypermobility','Bone health','Older adults','First-timers']}},
 {id:'m08-mods', t:'Modifications, variations and progressions', min:30,
  obj:['Use a simple framework to make any exercise easier or harder','Keep the integrity of the exercise while modifying'],
  b:[['Five dials','Range (smaller or larger), tempo (slower or faster), lever (shorter or longer), base of support (more or less), and load or props (none, ball, band, weights). Change one dial at a time.'],
     ['Keep the integrity','A modification still trains the same intention. If Parallel Thigh is too much for the knees, lower the heels and stay higher; it is still Parallel Thigh. Replacing the exercise is the last resort.'],
     ['Offer, don’t label','Offer options to the room in neutral language: “If you want more, lift the hands off the barre.” Avoid calling modifications “easy” or progressions “advanced”.']],
  refs:['11.5 p432','6.11 p161'], take:['Range, tempo, lever, base, load','Same intention, different dial'], quiz:'08',
  kc:[['Which change keeps the integrity of Parallel Thigh for sensitive knees?',['Switch to push-ups','Lower the heels and stay higher in the bend','Add weights','Go faster'],1,'']],
  dl:['ref-sheets'], vid:{len:'6 min', pts:['Five dials','One exercise, five versions','Neutral language for options'], ex:['parallel-thigh','push-ups'], eq:'Barre, mat'}}
]);

/* ---------- Module 09 ---------- */
M('09','m09','The Class Experience',
 'Everything around the exercises: the room, the welcome, inclusive language, ethics and the way a client feels walking out.','pt',[
 {id:'m09-before', t:'Before class: the room and the welcome', min:30,
  obj:['Prepare the room, music and props','Welcome first-timers so they feel at home'],
  b:[['The room','Arrive early. Temperature, lighting, music queued, props out in the order they will be used, the floor clear. Check the barre is secure.'],
     ['First-timers','Learn their name, ask about injuries privately, show them where to put things, set them up where they can see you, and tell them shaking is normal and options are always welcome. Check in once during class and once after.'],
     ['Etiquette','Explain studio etiquette lightly: phones away, arrive on time, wipe props. Model it.']],
  refs:['2.2 p41','2.3 p43','2.7 p49','10.3 p406'], take:['Props out in order of use','Names, private injury check, one check-in'],
  kc:[['Where should a first-timer stand?',['At the back','Where they can see you clearly and you can see them','Next to the speaker','Anywhere'],1,'']],
  vid:{len:'5 min', pts:['Room checklist','Welcoming a first-timer'], setup:'Studio walkthrough'}},
 {id:'m09-during', t:'During class: inclusive language and confidence', min:30,
  obj:['Use inclusive, body-neutral language','Build client confidence'],
  b:[['Language','Talk about what the body can do, not how it looks. Avoid “bikini body”, “problem areas” or “burn off lunch”. Use “everyone” rather than gendered group words. Name options without ranking them.'],
     ['Confidence','Notice effort and specific improvement: “Your heels stayed high the whole set.” Specific praise is believable; generic praise is not.'],
     ['The whole person','The Holistic pillar means seeing the person: energy, history and reasons for coming. Some clients come for strength, some for an hour of quiet. Both are welcome.']],
  refs:['9.8 p394','1.4 p20'], take:['What the body can do, not how it looks','Specific praise is believable'],
  kc:[['Which cue fits flowbarre’s language?',['“Tone those problem areas”','“Feel how strong your legs are”','“Burn off dinner”','“Bikini season”'],1,'']],
  vid:{len:'5 min', pts:['Language swaps','Specific praise','The whole person']}},
 {id:'m09-ethics', t:'Ethics and professional conduct', min:30,
  obj:['Apply professional boundaries and ethics','Handle confidentiality, social media and conflicts appropriately'],
  b:[['Boundaries','Keep relationships with clients professional. Do not share client information, injuries or photos without consent. Ask permission before filming or posting anyone.'],
     ['Honesty','Represent your training accurately. Do not claim credentials you do not hold, including any approval or accreditation not yet granted. Cite the method and the lineage honestly.'],
     ['Respect','Never criticize another teacher, studio or method in class. Refer clients to other professionals when their needs are outside your scope.'],
     ['Ethics is examined','The BFA written exam includes ethics. Manual 10.2 sets out Flowhouse professional conduct.']],
  refs:['10.2 p405','8.19 p375'], take:['Consent before photos or posts','Represent credentials accurately'],
  kc:[['A client asks to be tagged in a class photo. Another client in the photo has not agreed. You…',['Post it anyway','Only post with consent from everyone visible','Blur yourself','Ask the first client to post it'],1,'']],
  vid:{len:'5 min', pts:['Boundaries','Honest credentials','Respect for other methods']}},
 {id:'m09-full', t:'A full flowbarre class, start to finish', min:30,
  obj:['Watch a complete 45-minute class with commentary','Identify the seven blocks, transitions and music changes'],
  b:[['Watch twice','First as a client: notice how it feels. Then as a teacher: note the start of every block, every music change, every option offered and every correction. Use the observation worksheet.'],
     ['What to notice','Where the teacher stands, how often they count, how they correct the room, how they handle the transition to the mat, and how they close class.']],
  refs:['6.13–6.15 pp163–167'], take:['Watch as a client, then as a teacher'],
  kc:[], dl:['obs-worksheet'],
  vid:{len:'45–50 min', pts:['Complete class with live participants and music','All seven blocks','Verbal and tactile corrections with consent','Commentary track or pop-up notes added in edit'], full:true, eq:'Barre, mat, light weights, ball, band', setup:'Two cameras: wide front and side; lavalier mic; music cleared for use'}}
]);

/* ---------- Module 10 ---------- */
M('10','m10','Observation and Personal Practice',
 'Learning by watching experienced teachers and by taking class yourself, and logging both.','obs',[
 {id:'m10-observe', t:'How to observe a class', min:30, cat:'obs',
  obj:['Observe with a purpose using the observation worksheet','Write a useful reflection'],
  b:[['Watch with a question','Choose one focus for each observation: music, cueing, corrections, transitions, modifications or presence. Sit where you can see the teacher and most of the room.'],
     ['What to write','The block, what the teacher said or did, what the room did next, and what you would take into your own teaching. Be specific and kind.'],
     ['Etiquette','Arrive early, introduce yourself to the teacher, do not take class while observing, do not correct clients, and keep notes private.']],
  refs:['9.7 p393','10.8 p413'], take:['One focus per observation','Specific and kind'], dl:['obs-worksheet'],
  kc:[['While observing, a client’s knee collapses inward. You…',['Correct them','Note it and watch how the teacher responds','Tell the teacher during class','Nothing; it is not your job to notice'],1,'']],
  vid:{len:'5 min', pts:['Choosing a focus','Filling the worksheet','Observer etiquette']}},
 {id:'m10-observe-req', t:'Observation requirement', min:30, cat:'obs',
  obj:['Complete and log observation hours'],
  b:[['The requirement','Ten hours of observation in total, including this module’s briefing. Observe at least six live flowbarre classes taught by approved Flowhouse teachers, and complete an observation worksheet for each. Up to two hours may be the recorded classes in the platform. Each entry needs the teacher’s or a trainer’s sign-off.'],
     ['How to log','Add each observation in your dashboard with date, teacher, hours, focus and reflection, and attach or describe your worksheet. It counts once approved.']],
  refs:['10.4 p407','10.8 p413'], take:['Six or more live classes','Worksheet for each'],
  kc:[], asg:{kind:'log', log:'obs', t:'Log observation hours', d:'Log each observation with its worksheet.'}},
 {id:'m10-practice', t:'Personal practice', min:30, cat:'pp',
  obj:['Build a regular personal practice that deepens your teaching'],
  b:[['Why take class','You cannot teach what you have not felt. Regular practice keeps the work honest in your body and shows you how different teachers solve the same problems.'],
     ['The requirement','Fifteen hours, including this briefing: at least eighteen flowbarre classes as a participant, plus self-practice of the library. Log each with a short reflection: one thing you felt, one cue you heard, one thing you will try.'],
     ['Self-practice','Run each block of class on your own to music. Teach out loud to an empty room. It is the fastest way to find the gaps in your cueing.']],
  refs:['10.1 p404'], take:['Feel it before you teach it','Three-line reflection for each class'],
  kc:[], asg:{kind:'log', log:'pp', t:'Log personal practice', d:'Log each class or self-practice session.'}, dl:['practice-log']}
]);

/* ---------- Module 11 ---------- */
M('11','m11','Practice Teaching and Mentorship',
 'Teaching real bodies with a mentor beside you, then writing the class plan and the essay that bring it together.','pt',[
 {id:'m11-overview', t:'How practice teaching works', min:30,
  obj:['Understand practice-teaching and mentorship requirements','Plan your practice-teaching schedule'],
  b:[['The requirement','Practice teaching and mentorship total fifteen hours: this module, Module 09, logged practice teaching to friends, family or practice clients, mentorship sessions, and two supervised classes taught at Flowhouse with a mentor observing.'],
     ['Start small','Begin with single blocks: a warm-up, a thigh series. Build to half a class, then a full class. Ask permission before teaching anyone and screen them as you would any client.'],
     ['Feedback','After each supervised class you receive written feedback on the teaching feedback form. Read it, write a short response and agree one goal for the next class.']],
  refs:['10.4 p407','10.7 p411'], take:['Single blocks, then half, then full','One goal per class'], dl:['feedback-form','practice-log'],
  kc:[['How many supervised classes are required?',['None','One','Two','Five'],2,'']],
  asg:{kind:'log', log:'pt', t:'Log practice teaching and mentorship', d:'Log each practice class and each mentorship session.'}},
 {id:'m11-sup1', t:'Supervised class 1', min:30,
  obj:['Teach a full 45-minute class with a mentor observing','Respond to feedback'],
  b:[['Before','Send your class plan to your mentor at least three days ahead. Arrive early to set up.'],
     ['During','Teach the full class. Your mentor scores it on the practical rubric and writes feedback; they will not step in unless safety requires it.'],
     ['After','A short debrief, then written feedback within a week. Write a 150-word response and one goal for class 2.']],
  refs:['10.7 p411'], take:['Plan to mentor three days ahead','One goal for class 2'], dl:['rubric','feedback-form'],
  asg:{kind:'supervised', n:1, t:'Supervised class 1', d:'Book with your mentor. Upload your plan and, after class, your response to feedback.'}, kc:[]},
 {id:'m11-sup2', t:'Supervised class 2', min:30,
  obj:['Teach a second full class and show growth on your goal'],
  b:[['Show the change','Your mentor will look first at the goal you agreed after class 1. Then the full rubric.'],
     ['Readiness','After class 2 your mentor marks you ready, or not yet ready, for the practical exam, with reasons.']],
  refs:['10.7 p411'], take:['Growth on one goal','Readiness decision'], dl:['rubric','feedback-form'],
  asg:{kind:'supervised', n:2, t:'Supervised class 2', d:'Upload your plan and your response to feedback.'}, kc:[]},
 {id:'m11-plan', t:'Final class plan', min:30,
  obj:['Submit a complete, original 45-minute class plan'],
  b:[['What it must include','All seven blocks with timings within two minutes of 45; every exercise from the BFA exercise bank where a block requires it; a stretch after each section and a full-body final stretch; music with BPM; a modification and a progression for every exercise; and one sentence of reasoning for each sequencing choice (manual 10.4).'],
     ['This is your practical plan','You will teach this plan, or a revised version of it, in the practical exam.']],
  refs:['10.4 p407','9.10 p396'], take:['Within two minutes of 45','A modification for every exercise'], dl:['class-plan'],
  asg:{kind:'upload', sub:'plan', t:'Submit your final class plan', d:'Upload the completed class planning template.'}, kc:[]},
 {id:'m11-essay', t:'Teaching philosophy essay', min:30,
  obj:['Write a reflective essay on the flowbarre method and your approach to teaching it'],
  b:[['The brief','1,000–1,500 words. Explain the four pillars and six principles in your own words, describe how you will teach them, and reflect on what you have learned about cueing, safety and the class experience. No factual errors about anatomy or history (manual 10.4).'],
     ['How it is marked','Accuracy, understanding of the method, reflection on your own teaching, and clear writing. It must be your own work.']],
  refs:['10.4 p407'], take:['Your own words','No factual errors'], dl:['essay-prompt'],
  asg:{kind:'upload', sub:'essay', t:'Submit your philosophy essay', d:'Upload or paste your essay.'}, kc:[]},
 {id:'m11-mentor', t:'Mentorship and continuing growth', min:30,
  obj:['Use mentorship well','Plan your continuing education'],
  b:[['Getting the most from a mentor','Bring specific questions. Ask them to watch one thing. Write down what they say and try it the same week.'],
     ['After certification','Keep a reflection journal, take class from other teachers, and plan continuing education each year: anatomy, special populations, music and new library material (manual 10.9).']],
  refs:['10.9 p412'], take:['Specific questions','Plan continuing education yearly'], kc:[]}
]);

/* ---------- Module 12 ---------- */
M('12','m12','Final Certification',
 'The written exam, the 45-minute practical exam, final submissions, the graduation checklist and certification.','as',[
 {id:'m12-prep', t:'Preparing for assessment', min:30,
  obj:['Know exactly how the written and practical exams are assessed'],
  b:[['Written exam','Multiple-choice, true/false and scenario questions on history, anatomy, exercise science, musicality, the exercise bank, class design, modifications, hands-on adjustments, safety and ethics. Pass mark 80%. One retake is included; further retakes are a studio decision.'],
     ['Practical exam','Teach a complete 45-minute class to at least one live participant, with audible music. It is scored on the practical rubric: the six BFA categories (demonstration, terminology, musicality, corrections verbal and tactile, variations, class balance) plus the flowbarre categories (structure, alignment and safety, cueing, flow, observation, presence, inclusion). Each is scored 1–5; you need at least 3 in every category.'],
     ['Format checklist','45–60 minutes, live participant, music audible, evaluator can see your demonstrations, the participants and your corrections, full-body and balanced, exercises from the exercise bank.']],
  refs:['10.6 p410','10.7 pp411–414'], take:['80% written','3 or more in every practical category'], dl:['rubric','grad-checklist'],
  kc:[['What is the minimum score in each practical category?',['1','2','3','5'],2,'']]},
 {id:'m12-written', t:'Written exam', min:90,
  obj:['Pass the comprehensive written exam'],
  b:[['Before you start','Set aside 90 minutes in a quiet place. The exam saves your answers as you go. Your result appears on submission, and the education team reviews it before it counts.']],
  refs:['10.6 p410'], take:['Pass mark 80%'], exam:true, kc:[]},
 {id:'m12-practical-req', t:'Practical exam requirements', min:30,
  obj:['Prepare a practical exam that meets every format requirement'],
  b:[['Booking','Book a live evaluation at Flowhouse, or submit a video. Video must be clear and complete, with voice and music balanced, and the camera placed so the evaluator can see you, the participants and your corrections.'],
     ['Participants','At least one live participant; three or more is better. Screen them and get written consent for filming.'],
     ['Common reasons for losing points','Exercises not from the bank, missing required sections, lack of muscular balance, poor musical timing, no tactile adjustments, overly complicated programming, poor video or audio.']],
  refs:['10.7 p411'], take:['Check the format list twice','Tactile adjustments are required'], dl:['rubric'], kc:[]},
 {id:'m12-practical', t:'Practical exam: 45-minute class', min:75,
  obj:['Teach a complete, balanced class to the standard'],
  b:[['On the day','Arrive early, set up, brief your participants, and teach your plan. The evaluator scores the rubric and gives you feedback afterwards.'],
     ['Results','You will hear within two weeks. If any category is below 3, you will be given a development plan and a date to re-assess that requirement.']],
  refs:['10.7 p414'], take:['Teach your plan','Development plan if needed'], dl:['rubric'],
  asg:{kind:'upload', sub:'practical', t:'Practical exam submission', d:'Paste the link to your video, or the date of your live evaluation.'}, kc:[]},
 {id:'m12-submit', t:'Submission portal', min:30,
  obj:['Check that every submission is in and approved'],
  b:[['Your submissions','The submissions page lists every assignment and its status: not started, submitted, approved, or changes requested.'],
     ['Before graduation','Every required submission must be approved by the education team.']],
  refs:['10.4 p415'], take:['Every submission approved'], kc:[], portal:true},
 {id:'m12-grad', t:'Graduation checklist and certification', min:45,
  obj:['Complete the graduation checklist','Receive your certificate once approved'],
  b:[['The checklist','All twelve modules complete; all quizzes passed at 80%; 100 hours credited; observation, personal practice and practice-teaching hours approved; two supervised classes complete; class plan and essay approved; written exam passed; practical exam passed; certification agreement signed.'],
     ['Certification','When every item is complete, the lead trainer reviews your record and signs off. Only then is your certificate issued. Certification is issued by Flowhouse; approval to teach on the Flowhouse schedule is a separate decision.'],
     ['Congratulations','You will have earned it.']],
  refs:['10.4 pp407, 415'], take:['Certificate only after sign-off'], dl:['grad-checklist'], kc:[], grad:true}
]);

/* ---------- index and derived lists ---------- */
C.lessons = []; C.byId = {};
C.modules.forEach(m => m.lessons.forEach((l, i) => { l.mod = m; l.cat = l.cat || m.cat; l.idx = i; C.lessons.push(l); C.byId[l.id] = l; }));
})(window.FH);
