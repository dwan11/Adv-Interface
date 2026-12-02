/* Case study content. One entry per project id. Edit the text here; the page layout lives in index.html.
   Block types:  row(label, text)  big statement  ·  sm(label, text)  supporting detail  ·  ref(label, text)  sources
                 solo / pair / trio  image slots  ·  fig(name)  a drawn figure from home/figs.js
                 lead(label, [text, [text, 'hl-mint'], …])  statement with coloured phrases  ·  cards([[title, text, question, tone], …])  numbered cards; tone = mint / sand / lav. Text in [brackets] is a placeholder to replace. */
(function () {
  function row(lab, text) { return { isRow: true, lab: lab, text: text, cls: '' }; }
  function sm(lab, text) { return { isRow: true, lab: lab, text: text, cls: 'sm' }; }
  function ref(lab, text) { return { isRow: true, lab: lab, text: text, cls: 'ref' }; }
  function media(wrap, list) { return { isMedia: true, wrap: wrap, slots: list.map(function (t) { return { t: t, fig: '' }; }) }; }
  function fig(name) { return { isMedia: true, wrap: 'c-solo', slots: [{ t: '', fig: name }] }; }
  function solo(t) { return media('c-solo', [t]); }
  function pair(a, b) { return media('c-pair', [a, b]); }
  function trio(a, b, c) { return media('c-trio', [a, b, c]); }
  function lead(lab, segs) { return { isLead: true, lab: lab, segs: segs.map(function (g) { return typeof g === 'string' ? { t: g, cls: '' } : { t: g[0], cls: g[1] }; }) }; }
  function cards(list) { return { isCards: true, items: list.map(function (c, i) { return { num: '0' + (i + 1), title: c[0], text: c[1], q: c[2] || '', tone: c[3] || '' }; }) }; }

  window.__CASES = {

    /* ================= RETURN SIGNAL ================= */
    machine: [
      { id: 'overview', label: 'Overview', shape: 'c', plain: true, blocks: [
        row('Overview', 'By the near future, autonomous fleets will run most of logistics, each truck with its own agentic workflow.'),
        solo('[Demo video, 60 s. Hand, wheel and screen in one frame. One request from start to finish, including the truck\'s refusal.]')
      ] },
      { id: 'origin', label: 'Origin', shape: 's', plain: true, blocks: [
        row('Origin', 'It started during an internship on the 0-to-1 digital transformation of a supply chain company\'s logistics platforms.'),
        sm('', 'There I began to ask what is left for people as agents take over, and where the humanness stays.')
      ] },
      { id: 'problem', label: 'Problem', shape: 'c', plain: true, blocks: [
        row('The problem', 'How might we decide when each truck returns a decision to a person?'),
        cards([
          ['One person, many trucks', 'How might we decide which truck needs a person first, when one remote assistant serves about 43 vehicles?'],
          ['From watching to deciding', 'How might we help an operator switch from hours of watching into making a decision, and ease their cognitive load when they are tired?'],
          ['Far from the road', 'How might we bring the presence of the road to an operator far away?']
        ])
      ] },
      { id: 'solution', label: 'Solution', shape: 't', plain: true, blocks: [
        lead('Solution', ['Return Signal ', ['ranks which truck needs a person first', 'hl-lav'], ', ', ['adapts to the operator\'s cognitive state', 'hl-sand'], ' and ', ['brings the presence of the road to them', 'hl-mint'], ', so that when a truck returns a decision, the person is ready to make it.']),
        cards([
          ['Operational intelligence', 'Each truck handles what it has seen before. When no past case matches with enough confidence, a central system ranks the request by urgency and returns it to a person. Their answer becomes a new case.', 'Which truck needs a person, and when?', 'lav'],
          ['EEG + adaptive interaction', 'A BCI headset reads the operator against their own baseline, and the screen says less when they are tired.', 'How should the AI speak to the person?', 'sand'],
          ['Emotional atmosphere', 'The truck shows its state, from Steady to Hesitant, as light the operator feels before reading anything.', 'What is happening on the road?', 'mint']
        ])
      ] },
      { id: 'interactions', label: 'Key interactions', shape: 's', plain: true, blocks: [
        row('Key interactions', 'The truck senses and organizes. The person decides.'),
        sm('Sense', 'The truck\'s mood shifts at the edge of the screen before a request arrives, so the operator is primed, not startled.'),
        fig('auras'),
        sm('Organize', 'The screen marks what matters and washes out the rest, so the operator reads the road at a glance, not a report.'),
        sm('', 'Under stress, attention narrows to fewer cues. When the headset reads overload, the screen narrows first: a stronger wash, shorter tags.'),
        fig('console'),
        sm('Decide', 'The answer is a two second hold on the wheel, with a middle where you can still let go. If the truck refuses, the rim stiffens first.'),
        fig('request'),
        pair('[Thumb holding OK, the ring filling]', '[The truck refuses: the reason on screen]')
      ] },
      { id: 'research', label: 'Research', shape: 't', plain: true, blocks: [
        row('Research', 'Every part of Return Signal answers one question, asked through four lenses.'),
        fig('lenses'),
        sm('How it started', 'It began as a backhaul agent that showed Fact, Inference, Forecast and Unknown. Honest uncertainty was kept; the road event, the moods and the wheel came after.'),
        fig('mindmap'),
        sm('What we found', 'One person watches many trucks, so the screen has to choose what reaches them, and how.'),
        fig('findings'),
        sm('Why hand back', 'The person is called in for the hardest moments, so they need to be more skilled and less loaded, not less.'),
        fig('evidence'),
        sm('Visual language', 'Hue says whose it is; brightness and speed say how urgent. Mood colours belong to the truck, pearl to information, chartreuse only to a person\'s decision. No red: an alarm colour would make every request feel like an emergency.'),
        fig('palette'),
        sm('', 'Every element answers two questions before it is read: what kind of thing is this, and how sure is it? Shape, line, texture and rhythm each carry one answer, so the screen still works in grayscale.'),
        fig('grammar'),
        sm('', 'Each choice borrows from something people already read without thinking.'),
        fig('precedents'),
        sm('', 'The options went through four shapes before they became part of the frame.'),
        fig('iterations'),
        sm('Material', 'Key driving functions should be physical, not buried in a touchscreen. The wheel keeps the cab\'s habits and adds only what a remote decision needs.'),
        fig('cab'),
        sm('', 'The skin had to be squishy enough to calm a hand, but not so soft that a button disappears under the thumb. Three target hardness levels, each with its trade-offs; Mold Star 20T balanced them.'),
        fig('silicones'),
        sm('', 'The plan: a printed bone carries the light and sensors, and a clear skin is cast around it from a mould of the master.'),
        fig('wheelplan'),
        sm('', 'The master in progress: printed, filled, sanded and primed until it is smooth enough to mould.'),
        fig('material'),
        sm('Adaptive information', 'NASA used an EEG engagement index to switch a task between manual and automatic. Return Signal uses the same loop only to change how a request is shown.'),
        fig('equation'),
        sm('', 'Each person sets a 60 second baseline. When the index leaves that band, the request shortens; the decision is always theirs.'),
        fig('signal'),
        sm('', 'How much should the screen say? A study with 6 to 8 people will compare reduced, default and full information, and test how quickly each rebuilds situation awareness.'),
        fig('study'),
        fig('proposal')
      ] },
      { id: 'system', label: 'System', shape: 'c', plain: true, blocks: [
        row('System', 'One loop, running live.'),
        fig('system'),
        sm('', 'The headset loop runs live. Ranking and the truck\'s memory are designed into the scenario, not built. The headset shapes how the operator is asked, never what they decide.')
      ] },
      { id: 'next', label: 'Next', shape: 's', plain: true, blocks: [
        row('Next', 'Run the study, then finish the wheel.'),
        sm('', 'The road is simulated, participants will be students rather than operators, and consumer EEG is noisy. The silicone wheel and the Unreal scene are in progress. [Dates]')
      ] }
    ],

    /* ================= YAAAAO ================= */
    yaaaao: [
      { id: 'overview', label: 'Overview', shape: 'c', blocks: [
        row('Overview', 'Before you take a medicine, Yaaaao reads aloud how much of that ingredient you have already had today and which products it came from. Then it stops.'),
        row('The question', 'Where should a health AI end and a person\'s own judgment begin?'),
        solo('[Demo video, 15 s, with sound and captions. Scan a box. The app reads the total and the sources, then stops.]'),
        row('The problem', 'Acetaminophen is in more than 600 medicines, and people overdose by taking two of them without knowing.'),
        sm('', 'The same active ingredient hides in prescriptions, over the counter medicines and supplements. A person can read every label and still not see the day\'s total.'),
        sm('Team', 'AI Topic Studio, ArtCenter. A team of two: Amanda Wan and Michelle (Jiayu) Huang. Sep to Dec 2026, in progress. My part: [your role].'),
        ref('Research', 'FDA, Don\'t Double Up on Acetaminophen.')
      ] },
      { id: 'audit', label: 'Audit', shape: 's', blocks: [
        row('Audit', 'We audited eight medication and accessibility tools. None totals one ingredient across products over a day.'),
        solo('[Feature matrix: eight tools as columns. The row "same ingredient, across products, last 24 hours" is empty and highlighted.]'),
        sm('Method', 'We compared the tools on two questions a person asks at the cabinet: what is this, and can I take it now.')
      ] },
      { id: 'ground', label: 'Ground', shape: 't', blocks: [
        row('Ground', 'It speaks facts only: the day\'s total and where it came from.'),
        pair('[Annotated screen: the spoken total]', '[Annotated screen: the products the total came from]'),
        sm('', 'Nothing depends on small print. The voice says the number and names each product.'),
        ref('Research', 'Microsoft\'s Guidelines for Human-AI Interaction (Amershi et al. 2019), G1 and G2: make clear what the system can do and how well.')
      ] },
      { id: 'commit', label: 'Commit', shape: 'c', blocks: [
        row('Commit', 'It stops before advice.'),
        sm('', 'When a machine gives advice, people follow it. Yaaaao stops after the facts and leaves the choice with the person. [Confirm: was there an earlier version with a dose suggestion? If yes, show it beside the final one.]'),
        pair('[Before: a version that suggests what to do]', '[After: the final version]'),
        ref('Research', 'Parasuraman and Riley 1997, Humans and Automation. Danry, Pataranutaporn, Mao and Maes, CHI 2023. Microsoft\'s guidelines, G10: scope services when in doubt.')
      ] },
      { id: 'privacy', label: 'Privacy', shape: 's', blocks: [
        row('The cabinet stays private', 'The record stays on the phone.'),
        sm('', 'We read HIPAA and Washington\'s My Health My Data Act before deciding where data lives. The app asks for consent in plain words.'),
        solo('[Data flow diagram: what stays on the phone and what leaves it]'),
        ref('Research', 'Gaston Bachelard writes about drawers and cabinets as the intimate spaces of a home (The Poetics of Space, 1958). A medicine cabinet is one of them.')
      ] },
      { id: 'evidence', label: 'Testing and next', shape: 't', blocks: [
        row('Testing', 'Three rounds of peer testing on wireframes with [N] classmates led us to [change].'),
        sm('Round 1', '[What was tested, how many people, what we found, what changed]'),
        sm('Round 2', '[What was tested, how many people, what we found, what changed]'),
        sm('Round 3', '[What was tested, how many people, what we found, what changed]'),
        solo('[Brand strip: logo, colours, typefaces]'),
        sm('Done', 'Audit, wireframes, three peer tests, brand.'),
        sm('In progress', 'Version 1 of the app.'),
        sm('Next', 'Can a person see and correct what the system has recorded about them?'),
        ref('Credits', 'With Michelle (Jiayu) Huang. Logo explorations were made with AI tools.')
      ] }
    ],

    /* ================= LITIGIVEN ================= */
    litigiven: [
      { id: 'overview', label: 'Overview', shape: 'c', blocks: [
        row('Overview', 'A filter that hides its rules asks lawyers to trust what they cannot check.'),
        sm('Context', 'UX design intern at Litigiven, an AI legal-tech company. May to Sep 2024. I redesigned the filter row of the case table and the rule builder behind it.'),
        row('The problem', 'Lawyers looked at a list an AI had already filtered. They could not see why some cases were there and others were not.'),
        solo('[Screenshot: the old filter]'),
        ref('Research', 'Green 2022, The Flaws of Policies Requiring Human Oversight of Government Algorithms. Microsoft\'s Guidelines for Human-AI Interaction, G11: make clear why the system did what it did.')
      ] },
      { id: 'iterations', label: 'Iterations', shape: 's', blocks: [
        row('Three iterations that mattered', 'Out of more than fifteen, three changed the design.'),
        trio('[Iteration A: before and after]', '[Iteration B: before and after]', '[Iteration C: before and after]'),
        sm('A', '[What changed and whose feedback caused it]'),
        sm('B', '[What changed and whose feedback caused it]'),
        sm('C', '[What changed and whose feedback caused it]')
      ] },
      { id: 'reflection', label: 'Reflection', shape: 't', blocks: [
        row('What I would do now', '[What the filter got right about showing its rules, and what it still hid.]')
      ] }
    ]
  };
})();
