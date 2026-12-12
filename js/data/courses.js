/* Course architecture. Lessons point at manual topics by code; the manual is the source of truth.
   Lessons with {proposed:true} are drafts written for this platform and are labelled as such everywhere.
   Extensible: add a new object to FH.courseDefs (e.g. a future specialty program) and it appears across the site. */
window.FH = window.FH || {};
(function(FH){
FH.courseDefs = [
 {id:'flowformer', src:'ff', name:'FlowFormer', full:'FlowFormer Instructor Training', manualName:'FlowFormer Method · Instructor Training Manual', parts:[
  {n:1, title:'The Method', intro:'Where the FlowFormer Method comes from, what makes Pilates Pilates, and the six principles that hold every class together.', codes:['1.1','1.2','2.1','2.2','2.3','2.4'], proposed:[{id:'ff-p-values', title:'The five values of flowhouse education', lede:'Intelligence, Intention, Connection, Precision, Individuality.', kind:'values'}]},
  {n:2, title:'Teaching the Room', intro:'Presence, props and the energy of a room before a single cue is given.', codes:['5.4','5.5'], proposed:[
    {id:'ff-p-arrival', title:'Arrival, welcome and first-timers', lede:'The first five minutes decide how a new client feels about the next fifty.'},
    {id:'ff-p-room-reading', title:'Reading the room', lede:'Seeing levels, fatigue and confidence across a full studio.'}]},
  {n:3, title:'The Equipment', intro:'The FlowFormer itself: its parts, its springs, and how to keep every client safe on it.', codes:['4.1','4.2','4.3','4.4']},
  {n:4, title:'Posture', intro:'Shape before load. The positions every exercise is built from.', codes:['8.1'], proposed:[
    {id:'ff-p-neutral', title:'Neutral spine and pelvis on the carriage', lede:'Finding neutral lying, kneeling, seated and standing on a moving surface.'},
    {id:'ff-p-standing', title:'Standing on the FlowFormer', lede:'Stance, weight distribution and the platform-to-carriage relationship.'}]},
  {n:5, title:'Applied Anatomy', intro:'The skeletal and muscular systems, region by region, applied to the FlowFormer.', codes:['3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8','3.9']},
  {n:6, title:'Technique', intro:'Tempo, time under tension and the technical habits that make the method work.', codes:['5.6'], proposed:[
    {id:'ff-p-spring-select', title:'Spring selection in practice', lede:'Choosing the load for the exercise, the body and the goal.'},
    {id:'ff-p-transitions', title:'Transitions and machine flow', lede:'Moving between exercises and spring changes without losing the room.'}]},
  {n:7, title:'Class Architecture', intro:'The structure of a FlowFormer class, block by block, and a complete 50-minute sample.', codes:['6.1','6.2','6.3']},
  {n:8, title:'The Movement Library', intro:'Seventy-one FlowFormer exercises in fifteen categories. Each one has setup, execution, breath, cues, mistakes, modifications and safety.', codes:[], library:'ff'},
  {n:9, title:'Modifications & Safety', intro:'Safety on the FlowFormer, common injuries and conditions, and the populations every instructor will meet.', codes:['7.1','7.2','7.3','7.4','7.5','7.6','7.7','7.8']},
  {n:10, title:'The Art of Teaching', intro:'Cueing, the P.E.A.C.E. R&R method and hands-on assists.', codes:['5.1','5.2','5.3']},
  {n:11, title:'Intelligent Programming', intro:'Planning weeks and months of classes that progress clients without repeating them.', codes:[], proposed:[
    {id:'ff-p-prog-principles', title:'Principles of progression', lede:'Load, lever, range, tempo, stability and complexity.'},
    {id:'ff-p-prog-weekly', title:'Planning across a week', lede:'Balancing regions, patterns and intensity across a schedule.'},
    {id:'ff-p-prog-seasonal', title:'Themes and seasonal programming', lede:'Giving a month of classes a shape and a reason.'}]},
  {n:12, title:'Assessment', intro:'Knowledge checks, observation, practice teaching, self-assessment and the path to teaching.', codes:['3.10','9.1','9.2','9.3','9.4','9.5']}
 ]},
 {id:'flowbarre', src:'fb', name:'flowbarre', full:'flowbarre Teacher Training', manualName:'flowbarre · Teacher Training Manual', parts:[
  {n:1, title:'flowbarre', intro:'What flowbarre is, its lineage, its philosophy, the four pillars and the six principles.', partCode:'1'},
  {n:2, title:'Teaching the Room', intro:'The teacher\u2019s role, preparing the room, first-timers, voice, music, etiquette and consent.', partCode:'2'},
  {n:3, title:'Posture & Alignment', intro:'Neutral, tuck, standing positions, plié and relevé, the barre, knee tracking and hypermobility.', partCode:'3'},
  {n:4, title:'Anatomy for Barre', intro:'How muscles work at the barre, region by region, with stabilisation, mobility and turnout.', partCode:'4'},
  {n:5, title:'Technique', intro:'The pillars in practice, ranges, tempo and counting, building a set, the shake, breath and props.', partCode:'5'},
  {n:6, title:'The 45-Minute Class', intro:'The shape of the class, block by block, with pacing, music, levels and three sample classes.', partCode:'6'},
  {n:7, title:'Exercise Library', intro:'Seventy-seven exercises across eleven sections, each with the manual\u2019s counts, cues and cautions.', partCode:'7', library:'fb'},
  {n:8, title:'Modifications & Safety', intro:'Screening, joints, pregnancy and postnatal, hypermobility, bone health, older clients and scope of practice.', partCode:'8'},
  {n:9, title:'Cueing & Class Design', intro:'The layers of a cue, counting and music, correcting a room, observation and planning a class.', partCode:'9'}
 ], appendix:{title:'Appendix: Standards & Graduation', intro:'Teaching expectations, professional conduct, graduation requirements and assessments (manual Part 10).', partCode:'10'}}
 ,{id:'reformer-yin', src:'ry', name:'Reformer Yin', full:'Reformer Yin Teacher Training', manualName:'Reformer Yin · Teacher Training Manual', parts:[
  {n:1, title:'Reformer Yin', intro:'What Reformer Yin is, where it comes from, who it serves and when to adapt it.', partCode:'1'},
  {n:2, title:'Holding Space', intro:'Setting the room, welcoming every body, guiding the practice, and assisting with consent.', partCode:'2'},
  {n:3, title:'Anatomy for Yin', intro:'Muscles, joints, tendons, ligaments and fascia: the tissues a long, supported hold reaches.', partCode:'3'},
  {n:4, title:'The Energetics', intro:'Meridians, nadis and chakras, presented as the traditions behind yin practice.', partCode:'4'},
  {n:5, title:'Breath & the Nervous System', intro:'How breath shapes the nervous system, and the breathing practices that set the pace of class.', partCode:'5'},
  {n:6, title:'Stretching & Springs', intro:'Mobility and flexibility, types of stretching, the edge, long holds, props, and the springs as support.', partCode:'6'},
  {n:7, title:'The Shape Library', intro:'Every Reformer Yin shape on the FlowFormer: setup, springs, props, cues, cautions and variations.', partCode:'7', library:'ry-shape'},
  {n:8, title:'Myofascial Release', intro:'Ball, block and strap techniques for the feet, legs, back, ribs, shoulders and neck.', partCode:'8', library:'ry-release'},
  {n:9, title:'Class Design & Sequencing', intro:'Themes, the arc of a class, example Reformer Yin classes and your own class plans.', partCode:'9'}
 ]}
];
})(window.FH);
