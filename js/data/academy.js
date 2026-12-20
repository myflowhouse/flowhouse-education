/* flowhouse education — The Academy content registry.
   ONE PLACE TO GROW THE PLATFORM. Add trainings, masterclasses, playlists, readings, events and
   class structures here; every page reads from these lists.
   Rules: anything marked status:'placeholder' renders as a clearly labelled placeholder.
   Nothing here claims accreditation, dates, prices or finalized methodology. */
window.FH = window.FH || {};
(function(FH){
const P = 'placeholder';

/* ---------- messaging ---------- */
FH.academy = {
  lines: ['The study of movement. The art of teaching.', 'For the endlessly curious instructor.', 'Beyond the choreography.', 'Never stop being a student.']
};

/* ---------- class structures for Build Your Flow ----------
   Taken from the manuals. min = suggested block minutes (null = set by the instructor). */
FH.classStructures = {
  ff: {name:'FlowFormer', total:50, src:'FlowFormer manual 6.3 · Sample 50-minute FlowFormer class', progs:['ff'], blocks:[
    {name:'Arrival & Mobility', min:3}, {name:'Core Opener', min:4}, {name:'Right Lower Body & Obliques', min:13},
    {name:'Left Lower Body & Obliques', min:13}, {name:'Upper Body', min:8}, {name:'Core Closer', min:5}, {name:'Cool Down', min:4}]},
  fb: {name:'flowbarre', total:45, src:'flowbarre manual 6.1 and 6.13 · The 45-minute class', progs:['fb'], blocks:[
    {name:'Arrival & Activation', min:5}, {name:'Upper Body', min:5}, {name:'Thigh Series', min:8}, {name:'Seat & Posterior Chain', min:12},
    {name:'Core & Obliques', min:8}, {name:'Final Series', min:3}, {name:'Release & Restore', min:4}]},
  ry: {name:'FlowFormer Yin', total:50, src:'Reformer Yin manual 9.1 · The arc of a class (block timings set by you)', progs:['ry'], blocks:[
    {name:'Arrive', min:null}, {name:'Settle', min:null}, {name:'Deepen', min:null}, {name:'Close', min:null}]},
  fusion: {name:'Fusion', total:null, src:'Structure to be confirmed by Flowhouse. Placeholder blocks, rename or add your own.', progs:['ff','fb','ry'], placeholder:true, blocks:[
    {name:'Opening', min:null}, {name:'Block one', min:null}, {name:'Block two', min:null}, {name:'Block three', min:null}, {name:'Closing', min:null}]}
};

/* A sample sequence taken line by line from the flowbarre manual (6.13, Sample class: foundations). */
FH.sampleSequences = [
  {id:'s-fb-foundations', name:'Sample class: foundations', method:'fb', src:'flowbarre manual 6.13', note:'A full-body class for a room with new clients.',
   blocks:[
    ['Arrival & Activation',[['7.2.1',1],['7.2.2',2],['7.2.3',1],['7.2.4',1]]],
    ['Upper Body',[['7.3.1',2],['7.4.1',1],['7.4.3',1],['7.4.9',1]]],
    ['Thigh Series',[['7.5.1',4],['7.5.9',3],['7.6.1',1]]],
    ['Seat & Posterior Chain',[['7.7.4',4],['7.7.5',3],['7.11.4',3],['7.8.1',2]]],
    ['Core & Obliques',[['7.9.1',2],['7.10.1',2],['7.10.9',2],['7.10.7',2]]],
    ['Final Series',[['7.11.1',1],['7.11.2',2]]],
    ['Release & Restore',[['7.12.1',1],['7.12.2',1],['7.12.3',2]]]]}
];

/* ---------- The Sound Room ---------- */
FH.playlists = [
  {id:'7GmFZ2zMVQaijIj5O4i1qI', t:'flowhouse', method:'FlowFormer', energy:null, bpm:null, featured:'December 2026'},
  {id:'7ce1Kgyh4iPA0nojnFPnPX', t:'flowbarre', method:'flowbarre', energy:null, bpm:null},
  {id:'3MSLe8g61KmMp6qIwrpEMz', t:'Fusion', method:'Fusion', energy:null, bpm:null},
  {id:'1332Jh3by3NxEakLOrEHh7', t:'Reformer Yin', method:'FlowFormer Yin', energy:null, bpm:null},
  {id:'7kxk9RtB5eF33SEtxg9T2M', t:'Barre at the house', method:'flowbarre', energy:null, bpm:null}
];
FH.energyBands = ['Grounding', 'Steady', 'Building', 'Peak'];
FH.tempoBands = [['Under 90 BPM','slow'],['90–115 BPM','mid'],['115–130 BPM','up'],['130+ BPM','high']];
/* Lessons in the manuals that teach musicality. */
FH.musicLessons = ['fb:6.6','fb:11.6','fb:6.5'];

/* ---------- The Reading Room ---------- */
FH.reading = {
  letters: [{id:'letter-01', no:'No. 01', t:'A letter from the founder', d:'The first letter will open the Reading Room.', status:P}],
  articles: [
    {id:'art-1', kind:'Educational article', t:'Article to be commissioned', d:'Long-form writing on the craft of teaching.', status:P},
    {id:'art-2', kind:'Educational article', t:'Article to be commissioned', d:'Applied anatomy for the working instructor.', status:P}],
  interviews: [{id:'int-1', kind:'Interview', t:'In conversation', d:'Interviews with movement professionals.', status:P}],
  books: [{id:'book-1', t:'Recommended book', d:'Titles to be selected by Flowhouse.', status:P},{id:'book-2', t:'Recommended book', d:'Titles to be selected by Flowhouse.', status:P},{id:'book-3', t:'Recommended book', d:'Titles to be selected by Flowhouse.', status:P}],
  podcasts: [{id:'pod-1', t:'Recommended podcast', d:'Listening for the commute to class.', status:P},{id:'pod-2', t:'Recommended podcast', d:'Listening for the commute to class.', status:P}],
  anatomy: [
    {t:'OpenStax · Anatomy and Physiology 2e', d:'Open, peer-reviewed anatomy text used as a reference in the manuals.', u:'https://openstax.org/details/books/anatomy-and-physiology-2e'},
    {t:'BodyParts3D / Anatomography (DBCLS)', d:'Source of the 3D anatomy renders used in the Anatomy Lab.', u:'https://lifesciencedb.jp/bp3d/'},
    {t:'Z-Anatomy', d:'Open-source anatomy atlas used for selected plates.', u:'https://www.z-anatomy.com/'}],
  topics: [{month:'January 2027', t:'Monthly topic', d:'To be chosen.', status:P},{month:'February 2027', t:'Monthly topic', d:'To be chosen.', status:P},{month:'March 2027', t:'Monthly topic', d:'To be chosen.', status:P}]
};

/* ---------- The Academy ---------- */
FH.masterclasses = [
  {id:'mc-1', t:'Masterclass', d:'Single-subject deep dives for qualified instructors.', fmt:'Online · on demand', status:P},
  {id:'mc-2', t:'Masterclass', d:'Live, small-group sessions with a Flowhouse educator.', fmt:'Live online', status:P},
  {id:'mc-3', t:'Masterclass', d:'In-studio intensives at Flowhouse, Rehoboth Beach.', fmt:'In studio', status:P}
];
FH.educators = [
  {id:'founder', name:'Samantha Ghabra', role:'Founder & Lead Educator', img:'img/bw/founder-sam-bw.jpg', bio:'My relationship with movement began long before Flowhouse. I became a certified yoga instructor, and what started as a love for movement quickly evolved into a deeper curiosity about the human body, holistic wellness and the connection between how we move and how we feel. Over the years, I immersed myself in the world of Pilates, barre, anatomy and nutrition, falling in love not only with the practice of movement but with the art of teaching it.'},
  {id:'ed-2', name:'Kayla Burkentine', role:'Guest Educator, flowbarre', img:null, bio:'Kayla teaches barre, Fusion and Yin at Flowhouse. She was guest educator for our founding flowbarre cohort, teaching a masterclass and the music and sequencing workshop.'}
];

/* ---------- The Collective ---------- */
FH.collective = {
  events: [
    {t:'flowbarre instructor training weekend', when:'December 12–13, 2026', where:'Flowhouse, Rehoboth Beach', kind:'Training'},
    {t:'Retreat', when:'Date to be confirmed', where:'Location to be confirmed', kind:'Retreat', status:P},
    {t:'Live online workshop', when:'Date to be confirmed', where:'Online', kind:'Workshop', status:P}],
  discussions: ['Programming', 'Cueing', 'Anatomy questions', 'Music', 'Business of teaching'],
  jobs: []
};

/* ---------- weekly sequencing challenges (draft prompts, built only from the manuals' class structures) ---------- */
FH.challenges = [
  'Build a 45-minute flowbarre class where the Thigh Series uses only exercises from the library section 7.5.',
  'Plan a 50-minute FlowFormer class that follows the seven-block structure from 6.3. Keep every block within its minutes.',
  'Rebuild the flowbarre foundations sample for a room of returning clients. Change no more than four exercises.',
  'Write one new cue for every exercise in your Core block, then save the best one to your Notebook.',
  'Plan a class with twelve exercises or fewer. Spend the time you gain on tempo and cueing.'
];
})(window.FH);

/* ---------- Training room media (photos and clips from past Flowhouse trainings) ---------- */
FH.trainingMedia = {
  photos: [
    {src:'img/training/photo-1.jpg', alt:'A Flowhouse training group gathered at the barre'},
    {src:'img/training/photo-2.jpg', alt:'Trainees together at the barre after a session'},
    {src:'img/training/photo-3.jpg', alt:'An anatomy lecture on the FlowFormers'},
    {src:'img/training/photo-4.jpg', alt:'Anatomy with the skeleton and a presentation screen'},
    {src:'img/training/photo-5.jpg', alt:'The Flowhouse skeleton in a flowhouse cap'},
    {src:'img/training/photo-6.jpg', alt:'Trainees listening during a lecture'},
    {src:'img/training/photo-7.jpg', alt:'Trainees seated on the FlowFormers'}
  ],
  clips: [1,2,3,4,5,6,7,8].map(n=>({src:`img/training/clip-${n}.mp4`, poster:`img/training/clip-${n}.jpg`}))
};

/* ---------- Reviews: SAMPLE WORDING, replace with real graduate reviews (quote, name, training) ---------- */
FH.reviews = [
  {q:'I came in nervous about cueing and left knowing exactly what to say and when to say it. The anatomy finally clicked because we saw it on the machine, not just on a slide.', name:'Name to come', t:'FlowFormer instructor training', img:'img/training/photo-1.jpg'},
  {q:'It felt like being let into the studio\u2019s inner circle. A small group, a lot of hands-on time and honest feedback every single time I taught.', name:'Name to come', t:'flowbarre instructor training', img:'img/training/photo-2.jpg'},
  {q:'The manual is beautiful, but the weekend is what made it. I still open the Movement Index before every class I plan.', name:'Name to come', t:'Reformer Yin teacher training', img:'img/training/clip-1.jpg'}
];

/* FlowFormer purchase link (external store). Replace url when ready. */
FH.flowformerShop = { url: 'https://flowformers.com' };
/* Reformer Yin is paused (see FH.paused in site.js): hide its class structure, playlist and sample review. */
if (FH.isPaused && FH.isPaused('ry')) {
  delete FH.classStructures.ry;
  Object.values(FH.classStructures).forEach(c => { if (c.progs) c.progs = c.progs.filter(x => x !== 'ry'); });
  FH.playlists = FH.playlists.filter(p => p.method !== 'FlowFormer Yin');
  FH.reviews = FH.reviews.filter(r => !/Reformer Yin/.test(r.t));
}
