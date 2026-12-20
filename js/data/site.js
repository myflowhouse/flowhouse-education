/* Site-wide editorial content and editable placeholders.
   Rule: nothing here invents accreditations, faculty credentials, testimonials, dates, prices or final hours.
   Any value wrapped in TBC() renders as a clearly marked placeholder for Samantha to fill in. */
window.FH = window.FH || {};
(function(FH){
const TBC = (label) => ({tbc:true, label});
FH.TBC = TBC;
/* Paused programs are hidden everywhere: public pages, menus, portal, libraries and admin.
   Their content stays in the code. To bring Reformer Yin back, empty this list. */
FH.paused = ['reformer-yin'];
FH.isPaused = (id) => FH.paused.includes(id) || (id==='ry' && FH.paused.includes('reformer-yin'));

FH.site = {
  name: 'flowhouse education',
  title: 'The art, science & practice of movement.',
  studio: 'Flowhouse · Rehoboth Beach, Delaware',
  studioUrl: 'https://flowhouserb.com',
  contactEmail: 'info@flowhouseeducation.com',
  values: [
    {k:'Intelligence', d:'Every exercise has a reason. We teach the why: the anatomy, the mechanics and the intention behind each choice.'},
    {k:'Intention', d:'Nothing in a class is filler. Every block, spring change and cue is placed on purpose.'},
    {k:'Connection', d:'Between breath and movement, teacher and client, one exercise and the next.'},
    {k:'Precision', d:'Alignment, tempo and range taught exactly, so the work stays safe and effective.'},
    {k:'Individuality', d:'One method, many bodies. We teach you to see the person in front of you and adapt the work to them.'}
  ],
  valuesNote: 'These five values sit above the methods. They do not replace the FlowFormer principles or the flowbarre pillars and principles, which come from the manuals.',
  divisions: [
    {id:'flowformer', n:'01', name:'FlowFormer', route:'#/flowformer', img:'img/photo/tezza-4146.jpg', imgAlt:'An instructor teaching on a FlowFormer at Flowhouse', kicker:'Instructor training', d:'The FlowFormer Method: our contemporary reformer system of springs, straps, shapes and intelligent programming. Twelve parts, from the method to assessment.'},
    {id:'flowbarre', n:'02', name:'flowbarre', route:'#/flowbarre', img:'img/photo/studio-real-wide.jpg', imgAlt:'The Flowhouse barre room', kicker:'Instructor training', d:'Barre teaching built on four pillars (Ballerina, Flow, Beat and Holistic) and six principles. Nine parts and a 77-exercise library.'},
    {id:'reformer-yin', n:'03', name:'Reformer Yin', route:'#/reformer-yin', img:'img/photo/flowformer-real.jpg', imgAlt:'FlowFormers set up in the quiet Flowhouse studio', kicker:'Coming soon', soon:true, d:'Supported movement, longer holds and room to recover. Yin practice on the FlowFormer, in nine parts, with 19 shapes and 9 myofascial releases.'},
    {id:'anatomy', n:'04', name:'The Anatomy Library', route:'#/anatomy', img:'img/anat/map-muscles.jpg', imgAlt:'Anterior and posterior muscle plates', kicker:'Reference', d:'Fifteen chapters, interactive body maps, muscle profiles, flashcards and quizzes, written for movement teachers rather than medical students.'},
    // {id:'room', n:'04', name:'The Teacher\u2019s Room', route:'#/teachers-room', img:'img/ed/tr-notebook.jpg', imgAlt:'An open notebook with handwritten class notes', kicker:'For working instructors', d:'A private publication and studio for working instructors: The Monthly Edit, cues, sequences, the class planner, workshops and mentorship.'}
  ],
  philosophy: {
    lede: 'We believe movement is something you learn to read, not just perform.',
    paras: [
      'flowhouse education is the teaching arm of Flowhouse, a reformer Pilates and barre studio in Rehoboth Beach. It exists so the standard of teaching in our rooms can be learned, practised and handed on with care.',
      'Our programs bring together three things: the art of teaching (presence, timing, language and the room), the science of the body (anatomy, mechanics and evidence-informed practice) and the practice itself, hour after hour on the FlowFormer and at the barre.',
      'We keep the distinctions clear. Where something is established anatomy, we say so and cite it. Where it is evidence-informed, we say how strong the evidence is. Where it is the Flowhouse method or a cueing preference, we name it as ours.'
    ],
    kinds: [
      {tag:'fact', k:'Established anatomy', d:'Origins, insertions, innervation and joint actions, checked against standard references and cited.'},
      {tag:'science', k:'Evidence-informed', d:'Guidance supported by research or professional bodies (for example ACOG on pregnancy). Strength of evidence noted.'},
      {tag:'src', k:'Flowhouse method', d:'Our principles, pillars, class architecture and standards, taken from the training manuals.'},
      {tag:'cue', k:'Cueing preference', d:'Language and imagery we like. Useful and intentional, but not the only right way.'},
      {tag:'proposed', k:'Proposed', d:'New material drafted for this platform. Not yet approved by Flowhouse, and labelled as a draft until it is.'}
    ]
  },
  about: {
    lede: 'Flowhouse is a contemporary reformer Pilates and barre studio in Rehoboth Beach, Delaware.',
    paras: [
      'The studio teaches FlowFormer and flowbarre classes in a calm, intentional room. flowhouse education is how we train the teachers who lead them, and how we keep developing them once they do.',
      'Phase One brings together our two instructor trainings, and an Anatomy Library. Further specialty programs will follow in later phases.'
    ],
    founder: {name:'Samantha Ghabra', role:'Founder, Flowhouse', img:'img/photo/hero-sam-portrait.jpg', bio: 'My relationship with movement began long before Flowhouse. I became a certified yoga instructor, and what started as a love for movement quickly evolved into a deeper curiosity about the human body, holistic wellness and the connection between how we move and how we feel. Over the years, I immersed myself in the world of Pilates, barre, anatomy and nutrition, falling in love not only with the practice of movement but with the art of teaching it.'}
  },
  faculty: [
    {name:'Samantha Ghabra', role:'Founder & Lead Educator', bio:'Sam wrote the FlowFormer and flowbarre manuals, leads our trainings and oversees every trainee\u2019s assessments.'},
    {name:'Kayla Burkentine', role:'Guest Educator, flowbarre', bio:'Kayla teaches barre, Fusion and Yin at Flowhouse. She was guest educator for our founding flowbarre cohort, teaching a masterclass and the music and sequencing workshop.'}
  ],
  faq: [
    {q:'Do I need to be a Flowhouse instructor to train?', a:'No. Both trainings are open to movement professionals and committed students. Each program page lists its own prerequisites, and some will be confirmed before enrollment opens.'},
    {q:'Is this training accredited or eligible for continuing-education credits?', a:'Not at this stage. We make no accreditation or CE claims. If that changes, it will be stated here and on the program pages with the awarding body named.'},
    {q:'How is the training delivered?', a:'Each program combines online lessons in this platform with in-studio practical sessions, observation and practice teaching. Training dates are shared privately with enrolled students.'},
    {q:'What do I receive on completion?', a:'Graduates receive a Flowhouse certificate of completion for the program and continued access to the libraries. Completion requirements are set out on each program page.'},
    {q:'Can I take more than one training?', a:'Yes. FlowFormer and flowbarre are separate programs with their own assessments, but they share the Anatomy Library and the Movement Library.'},
    {q:'How much does it cost?', a:'Tuition is listed on each program page. You can pay in full, or pay a deposit followed by three monthly installments with no added fees. Deposits are applied toward total tuition.'},
    {q:'When are the training dates?', a:'Training dates are shared privately with enrolled students. Once you enroll, your schedule and deadlines appear in your student portal.'},
    {q:'Is a manual included?', a:'Every training includes a digital instructor manual. Printed manuals are not included in tuition and can be purchased separately.'},
    {q:'How long do I keep access to the course?', a:'You keep lifetime access to the educational content for the training you purchased, subject to the academy\u2019s terms and continued operation.'},
    {q:'Can you train the instructors at my studio?', a:'Yes. Boutique studios can bring instructor education on site through Private Studio Training. Each training is individually quoted and contracted. See Private Studio Training, or write to info@flowhouseeducation.com.'},
    {q:'Where are the training policies?', a:'Our training policies and enrollment agreement are being finalized. You will be asked to read and acknowledge the enrollment agreement before paying tuition.'},
    {q:'Is the student portal live?', a:'The portal on this site is a working preview. Sign-in, payments and permanent student records need a secure backend, which has not been connected yet. Nothing you enter in the preview is sent anywhere.'},
    {q:'Are the anatomy illustrations accurate?', a:'Anatomy plates are rendered from BodyParts3D and Z-Anatomy (open-licensed 3D anatomy models) with their attribution kept. We do not use AI-generated anatomy as educational reference. Every educational illustration is reviewed before publication.'}
  ],
  // Editable program facts. Values that are not final are TBC placeholders.
  programs: {
    flowformer: {
      name:'FlowFormer', full:'FlowFormer Instructor Training', manual:'FlowFormer Method · Instructor Training Manual',
      hero:'img/photo/tezza-4146.jpg', heroAlt:'Instructor guiding a client on the FlowFormer',
      strap:'The contemporary reformer, taught with intelligence.',
      overview:'FlowFormer Instructor Training teaches the FlowFormer Method from the inside out: the history and principles of Pilates, the machine and its springs, applied anatomy, the art of cueing, class architecture, the movement library, modifications and safety, and the path to teaching your own room.',
      philosophy:'The FlowFormer Method is a structured, full-body approach to the reformer. Every class follows a deliberate architecture, every spring choice has a purpose, and every cue is layered with care. We teach instructors to understand why the method works, not only how to run it.',
      who:['Movement teachers who want to teach FlowFormer classes at Flowhouse or a licensed studio','Experienced Pilates instructors adding a contemporary reformer system','Committed FlowFormer clients ready to begin teaching (see prerequisites)'],
      outcomes:['Teach a complete 50-minute FlowFormer class using the method\u2019s class architecture','Choose and explain spring loads for each exercise and each body','Cue with the P.E.A.C.E. R&R method and offer safe hands-on assists with consent','Apply anatomy to exercise selection, modifications and progressions','Adapt the work for common injuries, pregnancy, joint replacement and osteoporosis','Observe, give feedback and continue growing as an instructor'],
      prereq:['There are no prerequisites for this training', 'Open to new and experienced instructors alike', 'Current CPR/AED certification is recommended before practical assessment'],
      format:['Three in-studio training days at Flowhouse, Rehoboth Beach, with Sam (21 hours)', 'Online lessons in this platform, studied at your own pace', 'In-studio practical sessions with a Flowhouse trainer', 'Observation hours and practice teaching, logged in the portal'],
      hours:[{k:'Online study', v:'45 hours'},{k:'In-studio contact', v:'21 hours'},{k:'Observation', v:'15 hours'},{k:'Personal practice', v:'15 hours'},{k:'Practice teaching', v:'20 hours'},{k:'Assessments', v:'4 hours'},{k:'Total', v:'120 hours'}],
      materials:['FlowFormer Method Instructor Training Manual (digital)','The Anatomy Library and Movement Library','Class planner and observation-log templates', 'Printed manual: not included in tuition, available to purchase separately','Lifetime access to the educational content for this training, subject to the academy\u2019s terms and continued operation'],
      assessment:['Anatomy & Movement Science Examination: 50 questions, 80% to pass, reviewed by an educator','Knowledge checks at the end of each part','Written assessment covering the method, anatomy and safety','Observation log and practice-teaching log, reviewed by a trainer','Practical assessment: teaching a FlowFormer class to the standard in Part 12'],
      completion:['All parts and knowledge checks complete','Required observation and practice-teaching hours logged and signed off', 'Written and practical assessments passed', 'Certificate of completion issued by Flowhouse'],
      pricing:[{k:'Full tuition', v:'$900'},{k:'Enrollment deposit', v:'$300, applied toward total tuition'},{k:'Payment plan', v:'$300 deposit, then 3 monthly payments of $200, with no added fees'},{k:'Flowhouse instructors', v:'Team rate, shared privately'},{k:'Private studio training', v:'On-site training for boutique studios, individually quoted'}],
      faq:[{q:'Do I need my own FlowFormer?',a:'No. Practical sessions take place in the studio. A machine is not required for the online lessons.'},{q:'How long do I have to complete the training?',a:'The completion window will be confirmed when enrollment opens.'},{q:'Is FlowFormer the same as classical reformer Pilates?',a:'It grows out of the Pilates tradition (Part 1 covers the lineage), but it is its own method with its own class architecture, springs and repertoire.'}]
    },
    flowbarre: {
      name:'flowbarre', full:'flowbarre Teacher Training', manual:'flowbarre · Teacher Training Manual',
      hero:'img/photo/founder-sam-2026.jpg', heroAlt:'Samantha at the barre in the Flowhouse studio',
      strap:'Ballerina. Flow. Beat. Holistic.',
      overview:'flowbarre Teacher Training teaches the method behind a flowbarre class: its lineage, four pillars and six principles, posture and alignment, anatomy for barre, technique, the 45-minute class, the 77-exercise library, modifications and safety, and the craft of cueing and class design.',
      philosophy:'flowbarre is ballet-informed strength work set to music. The four pillars describe what every class delivers (Ballerina posture and line, Flow between movements, Beat that drives the room, and a Holistic approach to the whole person), and six principles keep the work precise.',
      who:['Instructors who want to teach flowbarre at Flowhouse','Barre, Pilates and group-fitness teachers adding a ballet-informed format','Experienced flowbarre clients ready to begin teaching (see prerequisites)'],
      outcomes:['Teach the 45-minute flowbarre class with confident transitions and musicality','Explain and demonstrate the four pillars and six principles','Cue posture, alignment and anatomically appropriate turnout','Use the 77-exercise library with its regressions and progressions','Modify for knees, hips, back, wrists, shoulders, pregnancy and more, and know when to refer','Design classes and themes using intentional selection and sequencing'],
      prereq:['Open to current and aspiring instructors: Pilates, yoga and barre teachers, dancers and fitness professionals', 'Prior teaching experience is helpful but not required', 'Current CPR/AED certification is recommended before practical assessment'],
      format:['Two ways to train: Fully Online or Hybrid. Both share the same curriculum, standards and 100 training hours', 'Fully Online: your 9 hours of guided practical instruction are completed online with a Flowhouse educator, and your practical assessment is submitted by video', 'Hybrid: your 9 hours of guided practical instruction are completed in person at Flowhouse, Rehoboth Beach, with Sam and a guest educator', 'Online lessons in this platform', 'Observation and practice teaching, logged in the portal with educator feedback'],
      hours:[{k:'Online study', v:'46 hours'},{k:'Guided practical instruction (online or in person)', v:'9 hours'},{k:'Observation', v:'10 hours'},{k:'Personal practice', v:'15 hours'},{k:'Practice teaching', v:'15 hours'},{k:'Assessments', v:'5 hours'},{k:'Total', v:'100 hours'}],
      materials:['flowbarre Teacher Training Manual (digital)','The Anatomy Library and Movement Library','Class-plan templates and music guidance', 'Printed manual: not included in tuition, available to purchase separately','Lifetime access to the educational content for this training, subject to the academy\u2019s terms and continued operation'],
      assessment:['Anatomy & Movement Science Examination: 50 questions, 80% to pass, reviewed by an educator','Knowledge checks at the end of each part','Anatomy review and knowledge assessment (manual 10.5–10.6)','Practical assessment and observation (manual 10.7)','Self-reflection (manual 10.9)'],
      completion:['Graduation requirements as set out in manual 10.4', 'Required observation and practice-teaching hours logged', 'Assessments passed and signed off', 'Certificate of completion issued by Flowhouse'],
      pricing:[{k:'Full tuition', v:'$995'},{k:'Enrollment deposit', v:'$250, applied toward total tuition'},{k:'Payment plan', v:'$250 deposit, then 3 monthly payments of $248.33, with no added fees'},{k:'Flowhouse instructors', v:'Team rate, shared privately'},{k:'Private studio training', v:'On-site training for boutique studios, individually quoted'}],
      faq:[{q:'Do I need a dance background?',a:'No. flowbarre is ballet-informed, and Part 1 teaches the language of barre from the beginning.'},{q:'Is music licensing covered?',a:'Part 2 covers music in class. Licensing arrangements for your own studio are your responsibility, and guidance will be confirmed.'},{q:'How many exercises will I learn?',a:'The manual\u2019s library has 77 exercises, each with setup, execution, breath, cues, regressions, progressions and safety notes.'}]
    },
    'reformer-yin': { soon:true, /* Reformer Yin: coming soon. Remove soon:true to open it. */
      name:'Reformer Yin', full:'Reformer Yin Teacher Training', manual:'Reformer Yin · Teacher Training Manual',
      hero:'img/photo/flowformer-real.jpg', heroAlt:'FlowFormers set up in the quiet Flowhouse studio',
      strap:'Supported movement. Longer holds. Room to recover.',
      overview:'Reformer Yin Teacher Training teaches yin practice on the FlowFormer: what Reformer Yin is and where it comes from, holding space, anatomy for yin, the energetics, breath and the nervous system, stretching with the springs, the shape library, myofascial release, and class design and sequencing.',
      philosophy:'Reformer Yin brings together mindful movement and nourishing stillness. The FlowFormer becomes a tool for building deep awareness of the body, through intentional breath, slow meditative movement and targeted release of the fascia. The springs support the body, so a long hold can soften rather than strain.',
      who:['FlowFormer instructors who want to add a restorative format','Yoga and Pilates teachers who want to bring yin onto the reformer','Experienced FlowFormer clients ready to begin teaching (see prerequisites)'],
      outcomes:['Describe Reformer Yin and explain how the FlowFormer\u2019s springs change a yin practice','Hold space: set the room, guide long holds and offer assists with consent','Apply anatomy for yin, including joints, tendons, ligaments, fascia and the fascial lines','Teach the 19 shapes and 9 myofascial releases with their springs, props, cues and cautions','Use breath practices to shift the nervous system and set the pace of a class','Design and sequence a Reformer Yin class around a theme'],
      prereq:['There are no prerequisites for this training', 'Open to new and experienced instructors alike'],
      format:['A five-hour in-studio workshop at Flowhouse, Rehoboth Beach, with Sam', 'Online lessons in this platform', 'In-studio practical sessions with a Flowhouse trainer', 'Observation and practice teaching, logged in the portal'],
      hours:[{k:'Online study', v:'20 hours'},{k:'In-studio contact', v:'5 hours'},{k:'Observation', v:'8 hours'},{k:'Personal practice', v:'8 hours'},{k:'Practice teaching', v:'6 hours'},{k:'Assessments', v:'3 hours'},{k:'Total', v:'50 hours'}],
      materials:['Reformer Yin Teacher Training Manual (digital)','The Anatomy Library and Movement Library','Five class-plan templates (manual 9.11)', 'Printed manual: not included in tuition, available to purchase separately','Lifetime access to the educational content for this training, subject to the academy\u2019s terms and continued operation'],
      assessment:['Anatomy & Movement Science Examination: 50 questions, 80% to pass, reviewed by an educator','Check-your-understanding questions at the end of most sections','Part Four knowledge check (manual 4.20)','Your own class plans (manual 9.11)', 'A 20-minute practical: teach Sam a Reformer Yin sequence of at least four shapes and one myofascial release, with setup, spring choice, props, breath cues and safe exits', 'A short written knowledge check on anatomy for Yin, the nervous system, and when to modify or refer', 'One full Reformer Yin class plan, written from the manual\u2019s template'],
      completion:['All nine parts and their knowledge checks completed', '8 observation hours and 6 practice-teaching hours logged and signed off', '8 hours of personal practice logged', 'Practical and written assessments passed and signed off by Sam', 'Certificate of completion issued by Flowhouse'],
      pricing:[{k:'Full tuition', v:'$895'},{k:'Enrollment deposit', v:'$250, applied toward total tuition'},{k:'Payment plan', v:'$250 deposit, then 3 monthly payments of $215, with no added fees'},{k:'Flowhouse instructors', v:'Team rate, shared privately'},{k:'Private studio training', v:'On-site training for boutique studios, individually quoted'}],
      faq:[{q:'Do I need a yoga background?',a:'No. Part One covers yin and yang, what yin yoga is and its history before you teach a single shape.'},{q:'Is it taught on the FlowFormer?',a:'Yes. Every shape and release in the manual is set up on the FlowFormer, with its spring setting and the props to have ready.'},{q:'Is Reformer Yin a medical treatment?',a:'No. It is a movement practice. The manual covers contraindications, scope of practice and when to refer a client to a qualified healthcare provider.'}]
    }
  },
  /* Training Policies. status:'draft' keeps the wording out of public view (admins see it marked Draft)
     and keeps the enrollment agreement unavailable to sign. Change to 'final' only after Samantha approves. */
  policies: {
    status:'draft',
    review:'Before publishing, confirm with the Delaware Department of Education or a local attorney whether Delaware\u2019s private occupational training school rules apply. Do not publish a nonrefundable-deposit policy or a final enrollment agreement until legal and regulatory requirements are confirmed.',
    /* Student enrollment agreement: draft outline only, pending legal review. Not shown publicly or offered for signing while status is draft. */
    agreement:[
      {h:'The training', t:'The program you are enrolling in, your assigned cohort and training location, and the hours and requirements set out on the program page.'},
      {h:'Tuition and payment', t:'Your tuition, enrollment deposit and payment plan. Your deposit is applied toward your total tuition.'},
      {h:'Cancellation, withdrawal and refunds', t:'The 72-hour cancellation period and how withdrawal refunds are calculated, as set out in the Training Policies.'},
      {h:'Deferral, makeups and reassessment', t:'One complimentary deferral, mandatory makeup sessions for missed practical training, and one complimentary reassessment.'},
      {h:'Certification', t:'Certification is issued only on successful completion of all requirements.'},
      {h:'Course materials', t:'Lifetime access to your training\u2019s educational content, subject to the academy\u2019s terms and continued operation. No sharing or unauthorized reproduction of educational materials.'},
      {h:'Acknowledgement', t:'You confirm you have read the Training Policies and this agreement before paying tuition.'}
    ],
    topics:[
      {id:'enrollment', h:'Enrollment and deposits', p:['Your enrollment deposit is applied toward your total tuition.','Before you pay tuition, you will read and acknowledge the enrollment agreement.'], open:'Whether any part of the deposit can be nonrefundable. Until legal and regulatory requirements are confirmed, no deposit is treated as nonrefundable.'},
      {id:'cancellations', h:'Cancellations and withdrawals', p:['You can cancel within 72 hours of enrolling for a full refund.','If you withdraw after that, any refund is calculated according to applicable legal requirements.','Emergency circumstances are considered individually.']},
      {id:'refunds', h:'Refunds', p:['Full refund if you cancel within 72 hours of enrolling.','Refunds after that follow the withdrawal terms above, calculated according to applicable legal requirements.'], open:'Refund schedule once the Delaware review is complete.'},
      {id:'payment-plans', h:'Payment plans', p:['Pay in full, or pay a deposit followed by three monthly installments. There are no fees for the payment plan.','Payment plans follow the schedule agreed at enrollment, adjusted for any refund that is required.']},
      {id:'transfers', h:'Transfers and deferrals', p:['You can defer once, at no charge, to a future available cohort.']},
      {id:'missed', h:'Missed in-person sessions', p:['Missed practical training must be made up. Makeup sessions are mandatory.']},
      {id:'assessments', h:'Assessments and reassessments', p:['If you do not pass an assessment, you receive one complimentary reassessment.'], open:'Proposed: $75 for each reassessment after the complimentary one. Pending final review.'},
      {id:'certification', h:'Certification', p:['Your certificate is issued only when you have successfully completed every requirement of your training.']},
      {id:'access', h:'Lifetime access', p:['You keep lifetime access to the educational content for the training you purchased, subject to the academy\u2019s terms and continued operation.']},
      {id:'manuals', h:'Printed manuals', p:['Every training includes a digital instructor manual.','Printed manuals are optional, are not included in tuition, and are purchased separately.']},
      {id:'ip', h:'Intellectual property and sharing of course materials', p:['Educational materials may not be shared, copied, recorded or reproduced without authorization.'], open:'Who may grant authorization, and how method licensing works for graduates and partner studios.'}
    ]
  },
  apply: {
    steps:['Choose your program','Send your application to info@flowhouseeducation.com','Short application and conversation','Read and acknowledge the enrollment agreement','Pay your deposit or tuition','Receive your private training schedule and begin your online lessons'],
    note:'Online payment is not open yet. The form below opens an email to info@flowhouseeducation.com from your device. Nothing is stored or charged on this site.'
  }
};
FH.site.divisions = FH.site.divisions.filter(d => !FH.isPaused(d.id));
})(window.FH);
