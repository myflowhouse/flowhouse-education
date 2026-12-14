/* flowbarre 100 — assessments: module quizzes, final written exam, practical rubric, answer keys.
   NOTE: answer keys ship in this public file because no backend is connected. Before real exams, move keys server-side. */
(function(FH){
const C = FH.cert;
C.passMark = 80;

/* Extra quiz questions per module, added to each module's lesson knowledge checks. [q, options, correct, why] */
const X = {
 '01':[['Certification is issued by…',['The BFA','Flowhouse, after sign-off','Any studio','The trainee'],1,''],
       ['True or false: approval to teach on the Flowhouse schedule is automatic on certification.',['True','False'],1,'Separate decision (10.4).']],
 '02':[['Lydia Bach opened the first Lotte Berk Method studio in the United States in…',['London','Los Angeles','Manhattan','Rehoboth Beach'],2,''],
       ['“Strong legs, soft face” expresses which pillar?',['Ballerina','Flow','Beat','Holistic'],3,''],
       ['Which is not one of the six principles?',['Posture','Endurance','Impact','Control'],2,'Low impact, not impact.'],
       ['First position is…',['Feet hip-width, parallel','Heels together, toes turned out in a small V','Feet wide, toes out','One foot in front'],1,'']],
 '03':[['Which plane divides the body into front and back?',['Sagittal','Frontal','Transverse','Medial'],1,''],
       ['Which muscle extends and externally rotates the hip?',['Gluteus maximus','Iliopsoas','Rectus femoris','Adductor longus'],0,''],
       ['Which rotator cuff muscle is listed correctly?',['Rhomboid','Infraspinatus','Latissimus dorsi','Pectoralis minor'],1,''],
       ['The canister of the deep core includes the diaphragm, pelvic floor, transversus abdominis and…',['Biceps','Multifidus','Quadriceps','Deltoid'],1,''],
       ['How many bones are in the adult skeleton?',['106','206','306','26'],1,''],
       ['Which muscle holds the scapula against the ribcage in a plank?',['Serratus anterior','Biceps','Gluteus medius','Soleus'],0,'']],
 '04':[['Which principle says the body adapts to the specific demands placed on it?',['Overload','Specificity','Reversibility','Individuality'],1,''],
       ['Which makes a lateral raise easier?',['Straighter arms','Bending the elbows to shorten the lever','Heavier weights','Slower tempo'],1,''],
       ['DOMS typically peaks…',['Immediately','24–72 hours after','A week after','Never'],1,''],
       ['Static stretching held over about 60 seconds immediately before effort may…',['Increase force','Briefly reduce force output','Prevent all injuries','Have no effect ever'],1,'Behm 2016.']],
 '05':[['The BFA practical core section must include…',['Plank and side plank','Curl / C-curve and round back','Flat back only','Back dancing'],1,''],
       ['A pulse should be…',['A bounce','About an inch, controlled, at the loaded point','As large as possible','Fast and loose'],1,''],
       ['Mermaid Seat is taught in which position?',['Standing','Side-lying','Prone','Supine'],1,''],
       ['After which blocks does flowbarre always stretch?',['Only at the end','After every lower-body block','Never','Only after core'],1,'5.10, 6.1.']],
 '06':[['A typical Release & Restore tempo is…',['60–90 BPM or no clear beat','125–132 BPM','140 BPM','Any'],0,''],
       ['A section of popular music is usually…',['8 counts','16 counts','32 counts (four phrases)','64 counts'],2,''],
       ['Class balance means…',['Every exercise at the barre','No major muscle group overworked or neglected','Equal time per song','Same exercises every week'],1,'']],
 '07':[['P.E.A.C.E. R&R ends with…',['Return and Repeat','Rest and Relax','Range and Release','Reset and Review'],0,''],
       ['A tactile cue should…',['Push the client deeper','Give a point to move toward or away from, with consent','Be used on everyone','Replace verbal cues'],1,''],
       ['Consent given in last week’s class is…',['Valid for a month','Not consent today; ask again','Permanent','Implied'],1,'2.8.']],
 '08':[['Which is outside a fitness professional’s scope?',['Offering a modification','Diagnosing an injury','Suggesting rest','Referring to a health professional'],1,''],
       ['For clients with osteoporosis, favor…',['Loaded twisting','Neutral spine, extension and balance','Deep C-curves','High-impact jumps'],1,''],
       ['A pregnant client feels dizzy. You…',['Ask her to finish the set','Stop, have her sit, and follow your stop-and-refer guidance','Add water and continue','Ignore it'],1,'ACOG 804.']],
 '09':[['Which phrase fits inclusive language?',['“Fix your problem areas”','“Feel your legs working”','“Bikini body”','“Earn your dinner”'],1,''],
       ['You may post a class photo when…',['You took it','Everyone visible has consented','It is flattering','It is for marketing'],1,'']],
 '10':[['While observing, you should…',['Take the class too','Correct clients','Sit where you can see the teacher and room and take notes','Leave early'],2,'']],
 '11':[['How long should the philosophy essay be?',['200 words','1,000–1,500 words','5,000 words','Any length'],1,''],
       ['The final class plan must land within how many minutes of 45?',['Two','Five','Ten','Any'],0,'10.4.']]
};
C.quizzes = {};
C.modules.forEach(m => {
  if (m.n==='12') return;
  const qs = m.lessons.flatMap(l => (l.kc||[]).filter(q=>q[1]&&q[1].length>1));
  const pool = m.n==='05' ? qs.filter((q,i)=>i%3===0).slice(0,14) : qs; // keep the exercise quiz a sensible length
  C.quizzes[m.n] = {title:'Module '+m.n+' quiz · '+m.title, qs:[...pool, ...(X[m.n]||[])]};
});

/* ---------- Final written exam: 70 questions (multiple choice and true/false) + 5 scenarios ---------- */
C.exam = {title:'flowbarre Teacher Training · Final written exam', minutes:90, pass:80, sections:[
 {t:'History and philosophy', qs:[
  ['Lotte Berk opened her London studio in 1959 on which street?',['Bond Street','Manchester Street','Baker Street','Oxford Street'],1],
  ['True or false: there has always been a single governing body that standardized barre.',['True','False'],1],
  ['Lydia Bach’s New York studio is widely regarded as…',['The first barre studio in the United States','The first Pilates studio','A ballet school','A yoga studio'],0],
  ['Which statement about the origins of barre is most accurate?',['Every detail is documented','Some details differ between sources, so we say what is documented','Barre was invented in 2005','Barre comes only from classical ballet'],1],
  ['flowbarre is…',['A reproduction of the Lotte Berk Method','An original Flowhouse method inspired by the barre tradition','A ballet class','A cardio dance class'],1],
  ['Which of these is one of the four pillars?',['Precision','Flow','Endurance','Control'],1],
  ['“Lower as slowly as you lift” expresses which principle?',['Posture','Control','Low impact','Continuous movement'],1],
  ['The Ballerina pillar is about…',['Turnout from the knee','Extreme flexibility','A lifted posture, classical positions and finished lines','Dance choreography'],2]]},
 {t:'Anatomy and physiology', qs:[
  ['A biceps curl happens in which plane?',['Sagittal','Frontal','Transverse','Oblique'],0],
  ['Turnout is…',['Internal rotation at the hip','External rotation at the hip','Rotation at the knee','Eversion of the foot'],1],
  ['Which muscle group extends the knee?',['Hamstrings','Quadriceps','Adductors','Gastrocnemius'],1],
  ['Gluteus medius mainly…',['Flexes the hip','Abducts the hip and stabilizes the pelvis','Extends the knee','Plantarflexes the ankle'],1],
  ['Which muscle is the deepest of the abdominal wall?',['Rectus abdominis','Internal oblique','External oblique','Transversus abdominis'],3],
  ['Rhomboids…',['Retract the scapulae','Flex the elbow','Abduct the hip','Rotate the neck'],0],
  ['The triceps brachii…',['Flexes the elbow','Extends the elbow','Abducts the shoulder','Rotates the forearm'],1],
  ['Which muscles plantarflex the ankle in relevé?',['Tibialis anterior','Gastrocnemius and soleus','Peroneals only','Quadriceps'],1],
  ['Anterior means…',['Toward the back','Toward the front','Toward the head','Away from the midline'],1],
  ['Lateral flexion of the spine occurs mainly in which plane?',['Sagittal','Frontal','Transverse','None'],1],
  ['The rotator cuff…',['Moves the scapula only','Keeps the humeral head centered in the socket','Flexes the hip','Extends the spine'],1],
  ['Hip flexors include…',['Iliopsoas and rectus femoris','Gluteus maximus','Hamstrings','Adductor magnus only'],0],
  ['True or false: muscles can push as well as pull.',['True','False'],1],
  ['Which is a sign to stop and follow the emergency procedure?',['Shaking in a hold','Chest pain or pressure','Burning in the thighs','Sweating'],1],
  ['Diastasis recti is…',['A knee injury','A widening of the connective tissue between the two sides of rectus abdominis','A shoulder dislocation','A type of stretch'],1],
  ['Proprioceptors tell the nervous system about…',['Body position and movement','Blood sugar','Digestion','Hearing'],0]]},
 {t:'Exercise science', qs:[
  ['A muscle lengthening under load is…',['Concentric','Eccentric','Isometric','Passive'],1],
  ['In a hold where the joint does not move, the contraction is…',['Concentric','Eccentric','Isometric','Ballistic'],2],
  ['Motor units are generally recruited…',['Largest first','Smallest to largest','Randomly','All at once'],1],
  ['Low-load training can build muscle when…',['Sets are taken close to fatigue with good form','Done very fast','Rest is long','Weights are never used'],0],
  ['Which makes an exercise harder?',['Shorter lever','Wider base of support','Longer lever','Hands on the barre'],2],
  ['True or false: core exercises can spot-reduce belly fat.',['True','False'],1],
  ['DOMS is most associated with…',['Unfamiliar eccentric work','Stretching','Drinking water','Isometric holds only'],0],
  ['Dynamic stretching is best placed…',['At the end of class only','In the warm-up','Never','Between sets of pulses'],1],
  ['The principle of reversibility means…',['Gains fade without regular training','Exercises can be done backwards','Muscles reverse direction','Rest causes injury'],0],
  ['On a 0–10 effort scale, most working sets in barre feel around…',['1–2','3–4','6–8','10 throughout'],2],
  ['A long barre class is predominantly…',['Anaerobic','Aerobic, with anaerobic bursts','Phosphocreatine only','Not metabolic'],1],
  ['Changing more than one variable at a time when progressing is…',['Recommended','Best avoided; change one at a time','Required','Irrelevant'],1]]},
 {t:'Musicality and class design', qs:[
  ['A phrase of popular music typically has…',['4 beats','8 beats','12 beats','16 beats'],1],
  ['The best moment to start a new set is…',['Mid-phrase','At the top of a phrase','After a long pause','When the song ends'],1],
  ['Thigh series tempo usually sits around…',['60–90 BPM','100–110 BPM','125–132 BPM','150–160 BPM'],2],
  ['The seven flowbarre blocks begin with…',['Upper Body','Arrival & Activation','Thigh Series','Core'],1],
  ['Why is upper body taught early?',['Clients are tired later','Posture is fresh and the frame is steady before the legs fatigue','It is the easiest','The BFA requires it last'],1],
  ['The BFA practical requires a warm-up that…',['Uses only the sagittal plane','Moves through all planes of motion','Is static','Is optional'],1],
  ['Which is a BFA common reason for lost points?',['Too many stretches','Poor musical timing','A balanced class','Clear cueing'],1],
  ['If clients cannot hear you, the music is…',['Perfect','Too loud','Too slow','Too fast'],1],
  ['How many glute exercises does the BFA practical ask you to select?',['None','2–3','6','All'],1],
  ['The class ends in…',['Peak effort','Savasana and stillness','A plank','Thigh pulses'],1],
  ['Doubles means…',['Two movements per beat','Each phase takes two counts','Double the weight','Two sets'],1],
  ['Teaching a mixed-level room, you…',['Teach the most advanced','Teach the middle and offer options up and down','Teach beginners only','Split into groups'],1]]},
 {t:'Teaching, cueing and adjustments', qs:[
  ['P.E.A.C.E. R&R stands for Position, Exercise name, Action, Concept, Explanation…',['Rest, Relax','Return, Repeat','Range, Release','Reset, Review'],1],
  ['Which cue is positive and specific?',['“Don’t slouch”','“Lift the chest and draw the shoulders down”','“Engage”','“Work harder”'],1],
  ['Correct the room first, then…',['The individual if still needed','Never the individual','End class','Change music'],0],
  ['Before a hands-on adjustment you must…',['Ask for consent','Check the music','Demonstrate twice','Do nothing'],0],
  ['A tactile cue should feel…',['Forceful','Light, clear, open-palmed and directional','Long and pressing','Surprising'],1],
  ['Which area is not appropriate for a tactile cue?',['Upper back','Outer hip','Inner thigh','Shoulder blade'],2],
  ['The BFA practical requires…',['Only verbal corrections','Both verbal and hands-on corrections','No corrections','Only demonstrations'],1],
  ['True or false: once a client has agreed to assists, you do not need to ask again.',['True','False'],1]]},
 {t:'Modifications and safety', qs:[
  ['Which five dials modify an exercise?',['Range, tempo, lever, base, load','Music, lights, mirrors, mats, weights','Sets, reps, days, weeks, months','None'],0],
  ['Wrist pain in push-ups: offer…',['Heavier weights','Forearms, fists or the barre','Faster tempo','Nothing'],1],
  ['Regular exercise in an uncomplicated pregnancy is…',['Discouraged','Recommended, with the care provider’s go-ahead','Banned','Only walking'],1],
  ['After the first trimester, limit…',['Standing work','Long periods lying flat on the back','Breathing','Water'],1],
  ['Postnatal doming of the abdomen in a curl suggests…',['Push harder','Modify and suggest a pelvic health physiotherapist','Add a ball','It is ideal'],1],
  ['For hypermobile clients, cue…',['End range','Middle of range with a micro-bend','Locking the joints','Deeper stretches'],1],
  ['For osteoporosis, avoid…',['Back extension','Loaded flexion with twisting','Balance work','Standing seat'],1],
  ['Which is within scope?',['Diagnosis','Nutrition prescriptions','Offering a pain-free option','Rehab plans'],2],
  ['After a posterior-approach hip replacement, a common precaution is to avoid…',['Hip abduction','Crossing the leg past midline','Walking','Ankle work'],1],
  ['Knee discomfort in chair: first try…',['Going deeper','Staying higher and checking knee tracking','Adding weights','Turning out more'],1]]},
 {t:'Ethics and the class experience', qs:[
  ['You may state that a training is BFA-approved…',['When you have applied','Only once approval is officially received','If you meet the minimums','Never'],1],
  ['Sharing a client’s injury with another client is…',['Fine if they are friends','A breach of confidentiality','Required','Helpful'],1],
  ['A first-timer should be checked in with…',['Never','Privately before class, once during and once after','Loudly in front of everyone','Only after'],1],
  ['Body-neutral language focuses on…',['What the body looks like','What the body can do','Weight loss','Calories'],1]]}
], scenarios:[
  ['Scenario 1','Halfway through Parallel Thigh, a client tells you her knee is “pinching”. Describe what you say and do, step by step.','Stop or reduce range; offer heels lower and stay higher; check knee tracking over second toe; offer ball; if pain continues, rest or alternative, suggest health professional after class; no diagnosis.'],
  ['Scenario 2','You have eight clients: two first-timers, one 30 weeks pregnant, one with osteoporosis. Plan the core block.','Head-down or supported curls, side-lying/standing alternatives for pregnancy, avoid long supine, no loaded flexion-twist for osteoporosis; flat back core or standing core; round back modified; options with neutral language.'],
  ['Scenario 3','You want to give a tactile cue during Standing Seat in Profile. Script the consent question and the adjustment.','Ask in a way that makes no easy; approach visibly; explain; open palm on outer hip to square the hips; light; accept no; continue verbally.'],
  ['Scenario 4','Your song ends three counts into a phrase of a thigh set. What do you do?','Hold or keep counting through, restart at the top of the next phrase, use lead-in, avoid stopping the room; prepare playlist so transitions land between blocks.'],
  ['Scenario 5','A client asks if barre will “burn the fat” on her arms. How do you answer?','Spot reduction is not possible; barre builds muscular endurance and strength; overall activity and nutrition change body composition; positive, body-neutral framing.']
]};
C.examQs = C.exam.sections.flatMap(s => s.qs.map(q => ({sec:s.t, q:q[0], o:q[1], a:q[2]})));

/* ---------- Practical rubric: BFA's six categories plus the flowbarre manual 10.7 categories. 1–5, pass = 3+ in every row ---------- */
C.rubric = [
  {id:'demo', t:'Demonstration', src:'BFA', d:'Clear, accurate execution; strong alignment; demonstrations support understanding.'},
  {id:'term', t:'Terminology', src:'BFA', d:'Clear barre and anatomical language; consistent vocabulary; no vague or misleading cues.'},
  {id:'mus',  t:'Musicality', src:'BFA · flowbarre Music', d:'Movement on the beat; uses phrasing; consistent tempo; smooth transitions.'},
  {id:'corr', t:'Corrections (verbal and tactile)', src:'BFA', d:'Both verbal and hands-on corrections; clear, specific, effective; consent asked; safe and respectful.'},
  {id:'var',  t:'Variations', src:'BFA', d:'Modifications and progressions offered; adjusted to participants; integrity of each exercise kept.'},
  {id:'bal',  t:'Class balance', src:'BFA', d:'Even distribution of muscular work; logical sequencing; appropriate pacing and fatigue management.'},
  {id:'struct', t:'Structure', src:'flowbarre 10.7', d:'All seven blocks; required BFA sections; stretch after each section; full-body final stretch; 45–60 minutes.'},
  {id:'safe', t:'Alignment and safety', src:'flowbarre 10.7', d:'Sets positions before loading; screens participants; manages risk; stays within scope.'},
  {id:'cue',  t:'Cueing (P.E.A.C.E. R&R)', src:'flowbarre 10.7', d:'Seven-step introductions; layered cues; room before individual.'},
  {id:'flow', t:'Flow', src:'flowbarre 10.7', d:'No dead time; planned transitions; continuous class.'},
  {id:'obs',  t:'Observation', src:'flowbarre 10.7', d:'Sees the room; moves to see from side and back; responds to what is happening.'},
  {id:'pres', t:'Presence', src:'flowbarre 10.7', d:'Voice, energy and professionalism; starts and ends on time.'},
  {id:'incl', t:'Inclusion', src:'flowbarre 10.7', d:'Inclusive, body-neutral language; every participant has an option.'}
];
C.rubricScale = ['1 · Needs improvement','2 · Below standard','3 · Competent (meets standard)','4 · Strong','5 · Excellent'];
C.practicalFormat = ['Class is 45–60 minutes','At least one live participant','Music is included and audible','Evaluator can see demonstrations, participants and corrections','Class is full-body and balanced','Exercises are selected from the BFA exercise bank','Warm-up is dynamic and moves through all planes','Upper body covers biceps, triceps, shoulders, chest and back','Lower body includes 2–3 thigh and 2–3 glute exercises','Core includes a curl / C-curve and round back','Stretch after each section and a full-body final stretch','At least one tactile correction given with consent'];

/* ---------- graduation requirements (checked automatically from the record) ---------- */
C.gradReqs = [
  {id:'agree', t:'Certification agreement signed'},
  {id:'ip', t:'In-person intensive attended (9 hours)'},
  {id:'mods', t:'All twelve modules complete'},
  {id:'quiz', t:'All module quizzes passed at 80%'},
  {id:'obs', t:'Observation hours approved'},
  {id:'pp', t:'Personal practice hours approved'},
  {id:'pt', t:'Practice-teaching and mentorship hours approved'},
  {id:'sup', t:'Two supervised classes complete with feedback'},
  {id:'plan', t:'Final class plan approved'},
  {id:'essay', t:'Philosophy essay approved'},
  {id:'exam', t:'Written exam passed (80%) and reviewed'},
  {id:'practical', t:'Practical exam passed (3+ in every category)'},
  {id:'hours', t:'100 hours credited'},
  {id:'signoff', t:'Lead trainer sign-off'}
];
})(window.FH);
