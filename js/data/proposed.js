/* PROPOSED DRAFT LESSONS. Written for this platform, not taken from the manuals.
   Every lesson here is shown with a "Proposed draft · not yet approved" label until Samantha approves it in Admin › Content review. */
window.FH = window.FH || {};
(function(FH){
const P=(t)=>({k:'p',t}), L=(t)=>({k:'lead',t});
FH.proposedLessons = {
 'ff-p-values': {obj:['Name the five values of flowhouse education.','Explain how the values sit above, not in place of, the method principles.'], blocks:[
   {h:'Why values', p:[L('The FlowFormer principles describe how we move. The values describe how we teach and learn.'), P('Every program in flowhouse education is shaped by five values. They apply to FlowFormer, flowbarre and every future program, and they are how we decide what belongs in a lesson.')]},
   {h:'Intelligence', p:[P('Every exercise has a reason. Instructors should be able to explain the why behind a choice: the anatomy, the mechanics and the intention.')]},
   {h:'Intention', p:[P('Nothing is filler. Each block, spring change and cue is placed on purpose.')]},
   {h:'Connection', p:[P('Between breath and movement, teacher and client, and one exercise and the next.')]},
   {h:'Precision', p:[P('Alignment, tempo and range are taught exactly, so the work is both safe and effective.')]},
   {h:'Individuality', p:[P('One method, many bodies. See the person in front of you and adapt the work for them.')]},
   {h:'Teaching considerations', p:[P('The values do not replace the six principles in 2.4. When you plan or review a class, use the principles to check the movement and the values to check the teaching.')]}],
   checks:['Which value is most visible in how you choose a spring load?','How do the values differ from the six principles?']},
 'ff-p-arrival': {obj:['Plan the first five minutes of a class for a mixed room.','Welcome and orient a first-time client on the FlowFormer.'], blocks:[
   {h:'Before class', p:[P('Arrive early enough to set the room: machines reset to the opening spring load, props placed, music cued and lighting set. Greet each client by name where you can.')]},
   {h:'First-timers', p:[P('Introduce yourself, ask about injuries or pregnancy privately, and show them the carriage, platforms, straps and spring bar before class. Set them on a machine where you can see them clearly.')]},
   {h:'Practical application', p:[P('Rehearse a 60-second machine orientation you can give to any new client. Practise it until it sounds natural rather than scripted.')]},
   {h:'Common mistakes', p:[P('Rushing the welcome because class is about to begin. Asking about injuries in front of the room. Placing first-timers at the back.')]}],
   checks:['What three things should a first-time client know before the first exercise?','Where in the room should a new client be placed, and why?']},
 'ff-p-room-reading': {obj:['Recognise signs of fatigue, confusion and overload in a group.','Adjust pace or options without stopping the class.'], blocks:[
   {h:'What to look for', p:[P('Breath holding, shaking that turns into loss of form, clients watching their neighbours instead of moving, and faces that show confusion rather than effort.')]},
   {h:'Teaching considerations', p:[P('Offer the regression to the whole room rather than singling one person out. Move to see the room from more than one angle. See 5.4 Instructor presence.')]},
   {h:'Practical application', p:[P('During an observation (9.2), note three moments where the room changed and what the instructor did.')]}],
   checks:['Name three signs that a client has passed useful fatigue.','How can you offer an option without singling someone out?']},
 'ff-p-neutral': {obj:['Find and cue neutral spine and pelvis in supine, kneeling, seated and standing positions.','Recognise when an imprint or tuck is the safer choice.'], blocks:[
   {h:'Neutral, defined', p:[P('Neutral describes the natural curves of the spine with the pelvis balanced between anterior and posterior tilt. On the carriage, the moving surface makes neutral harder to hold than on a mat. (Anatomy: see the Anatomy Library, chapter 5.)')]},
   {h:'Practical application', p:[P('Supine: the bony points of the pelvis level. Kneeling: weight shared through both knees with ribs over pelvis. Standing: weight through the whole foot.')]},
   {h:'Teaching considerations', p:[P('Some clients will be more comfortable with a slight imprint during heavier core work. Treat this as an individual choice, not a fault.')]},
   {h:'Common mistakes', p:[P('Cueing a hard tuck as "neutral". Rib flare in kneeling arm work. Locking the knees when standing.')]}],
   checks:['How does a moving carriage change the challenge of holding neutral?','When might an imprint be appropriate?']},
 'ff-p-standing': {obj:['Set a safe stance for standing work on the FlowFormer.','Cue weight distribution between platform and carriage.'], blocks:[
   {h:'Stance', p:[P('One foot on a fixed surface and one on the carriage, or both on the carriage, depending on the exercise. The fixed foot is the anchor and the carriage foot controls the spring.')]},
   {h:'Safety', p:[P('Check the spring load before any standing exercise. A load that is too light lets the carriage travel unexpectedly. See 4.4 Spring safety & cueing and 7.1 Safety on the FlowFormer.')]}],
   checks:['Why is the spring check especially important before standing work?']},
 'ff-p-spring-select': {obj:['Choose a starting spring load for an exercise and explain the choice.','Adjust springs for stability versus strength goals.'], blocks:[
   {h:'The principle', p:[L('Heavier is not always harder.'), P('On the FlowFormer, a lighter spring often makes stability work harder and strength work lighter. See 4.2 Spring resistance and the Spring loading guide in the Movement Library.')]},
   {h:'Practical application', p:[P('For three exercises from the library, write the starting spring, one reason to go lighter and one reason to go heavier.')]},
   {h:'Teaching considerations', p:[P('Give the spring change early and clearly, then check it before the room begins. Springs given in the manual are starting points, not prescriptions.')]}],
   checks:['Why might a lighter spring make a plank harder?','When would you change a client\u2019s spring mid-exercise?']},
 'ff-p-transitions': {obj:['Plan transitions that keep the class moving.','Cue spring changes with minimal lost time.'], blocks:[
   {h:'Why transitions matter', p:[P('Every block time in a FlowFormer class includes its transitions and spring changes (6.3). Clean transitions are part of the method, not an afterthought.')]},
   {h:'Practical application', p:[P('Script the transition between two consecutive exercises from the 50-minute sample: what you say, what clients do and where you stand.')]}],
   checks:['What should a transition cue include?']},
 'ff-p-prog-principles': {obj:['Name six variables used to progress or regress an exercise.','Apply one variable at a time.'], blocks:[
   {h:'Six variables', p:[P('Load (springs), lever length, range of motion, tempo and time under tension, base of support and stability, and coordination or complexity.')]},
   {h:'Teaching considerations', p:[P('Change one variable at a time so you can see the effect. Each exercise page lists regressions and progressions you can map to these variables.')]}],
   checks:['Choose an exercise and progress it three ways using different variables.']},
 'ff-p-prog-weekly': {obj:['Balance regions, patterns and intensity across a week of classes.'], blocks:[
   {h:'The week as a whole', p:[P('Regular clients take several classes a week. Plan so that consecutive days do not repeat the same heavy pattern. Use the class planner to tag focus areas.')]}],
   checks:['How would you plan two consecutive days for the same regular client?']},
 'ff-p-prog-seasonal': {obj:['Give a month of classes a theme and a progression.'], blocks:[
   {h:'Themes', p:[P('A theme can be a principle (control), a region (the posterior chain) or a skill (single-leg balance). The Monthly Edit in The Teacher\u2019s Room offers a theme each month.')]}],
   checks:['Draft a four-week theme with one progression per week.']}
};
})(window.FH);
