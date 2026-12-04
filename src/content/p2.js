window.AA_DAYS=(window.AA_DAYS||[]).concat([
{d:6,t:"Stakeholder power, politics and influence",min:80,
why:"At senior level the hard part is rarely the analysis. It's getting people with different incentives and more power than you to agree. Influence without authority is the core senior skill.",
brief:["Stakeholder maps are only useful if they change how you engage.","You'll learn to read power, legitimacy and urgency, find hidden stakeholders, and spot who can block you.","Then influence: building trust, pre-wiring decisions, and handling resistance without escalating too early.","Expect at least one interview question on this in every senior loop."],
sections:[
{h:"Mapping who really matters",body:[
"The classic **power/interest grid** (manage closely, keep satisfied, keep informed, monitor) is a starting point, not an answer. Seniors add depth:",
"• **Salience model** (Mitchell, Agle and Wood): stakeholders matter more when they combine **power** (can impose their will), **legitimacy** (a valid claim) and **urgency** (time-sensitive, critical claim). A regulator with all three is 'definitive'. A vocal team with urgency but no power is 'demanding': loud but not decisive.",
"• **Hidden stakeholders**: who isn't in the room but will be affected or can block? Common misses: Legal, Information Security, Data Protection Officer, Internal Audit, the union or works council, finance controllers, outsourced operations teams, and the people who run the old process at night.",
"• **Attitude and influence networks**: who listens to whom? Some quiet operations managers carry more informal influence than the director above them.",
"• **Current vs desired engagement**: for each key person, note where they are (unaware, resistant, neutral, supportive, leading) and where you need them by when."],
check:{q:"Information Security hasn't been involved. Two weeks before go-live they say the design fails their standards. What mapping failure caused this?",o:["Power/interest grid drawn too small","A hidden stakeholder with blocking power wasn't identified early","Too many workshops","Wrong RACI format"],a:1,why:"InfoSec has the power to block go-live. Missing them in mapping makes the late veto almost certain.",hint:"Who wasn't in the room but could stop the project?"}},
{h:"Influence without authority",body:[
"You rarely have formal authority over the people you need. Influence comes from:",
"• **Credibility**: being right, prepared and honest about what you don't know. One well-evidenced insight beats ten opinions.",
"• **Reciprocity and relationships**: help people with their problems. The operations lead you helped with a reporting headache will make time for your workshop.",
"• **Framing in their terms**: the CFO cares about cost and risk; the head of operations cares about workload and targets; the product lead cares about customer outcomes. Same proposal, different framing.",
"• **Pre-wiring**: never let a key stakeholder see a significant proposal for the first time in a big meeting. Walk them through it one-to-one first, hear objections privately, adjust. Meetings then confirm decisions rather than create them.",
"• **Coalitions**: identify supporters with influence and let them carry the message to their peers."],
check:{q:"You need steering to approve dropping a feature a director cares about. What's the best preparation?",o:["Present the data in steering and let the room decide","Meet the director one-to-one first, share the evidence, hear concerns and explore what they need, then go to steering","Ask the sponsor to overrule the director","Remove the feature quietly"],a:1,why:"Pre-wiring avoids public surprise, surfaces objections early and often finds a compromise.",hint:"Nobody likes being surprised in public."}},
{h:"Resistance and conflict styles",body:[
"Resistance is information. Ask what it protects: workload, status, job security, a past failure, a genuine risk you missed.",
"The **Thomas-Kilmann model** describes five conflict modes by assertiveness and cooperativeness:",
"• **Competing**: high assertive, low cooperative. Right for urgent, unpopular, essential decisions (a regulatory requirement).",
"• **Collaborating**: high both. Best when both sides' concerns are too important to compromise and there's time.",
"• **Compromising**: middle. Useful for quick, acceptable deals between equal parties.",
"• **Avoiding**: low both. Fine for trivial issues or to let emotions cool. Dangerous as a habit.",
"• **Accommodating**: low assertive, high cooperative. Useful to build goodwill on issues that matter more to them.",
"Seniors deliberately choose a mode for the situation rather than defaulting to their personal style. Escalation is a tool, used when you've tried to resolve at the lowest level and a decision is genuinely above your authority. Always tell the person before you escalate."],
check:{q:"Two teams disagree on a workflow. Both concerns are legitimate and important, and the deadline is six weeks away. Which mode fits best?",o:["Competing","Avoiding","Collaborating","Accommodating"],a:2,why:"Important concerns on both sides plus time available make collaborating the best route to a solution both can own.",hint:"Both sides matter and there's time."}}
],
field:["Write the stakeholder map privately. A document that says 'resistant, low trust' will get forwarded.","When someone suddenly becomes difficult, check what changed for them: a reorg, a new target, a boss under pressure.","The most powerful sentence in a stakeholder meeting: 'What would need to be true for you to support this?'"],
senior:"Keep a short **engagement plan** for your top 8–10 stakeholders: current and target position, what they care about, your next interaction, and who influences them. Review it weekly. It's ten minutes that prevents most late surprises.",
res:[["Thomas-Kilmann conflict modes (overview)","https://en.wikipedia.org/wiki/Thomas%E2%80%93Kilmann_Conflict_Mode_Instrument","The five conflict-handling modes"],["Mind Tools: Stakeholder analysis","https://www.mindtools.com/aol0rms/stakeholder-analysis","Mapping power and interest in practice"],["HBR: The necessary art of persuasion","https://hbr.org/1998/05/the-necessary-art-of-persuasion","Jay Conger on credibility, framing and evidence"]],
scenario:{title:"The operations director who won't engage",setup:"You're leading analysis for a new case-management system. The Operations Director, whose 300 staff will use it, has missed three workshops and told a colleague 'IT projects never deliver for us'. The sponsor is the COO, her boss.",
steps:[
{prompt:"What's your first move?",opts:[
{t:"Ask the COO to instruct her to attend",s:0,fb:"You might get attendance, but you'll get compliance, not engagement. And you've burned the relationship."},
{t:"Request a short one-to-one to understand her concerns and past experience with IT projects",s:2,fb:"Resistance is information. Understanding her history tells you what she needs to trust this project."},
{t:"Proceed without her and use her team leads",s:1,fb:"Team leads help, but excluding the director makes her a blocker at go-live."}]},
{prompt:"She explains that the last system went live in peak season, her team's targets weren't adjusted, and they were blamed for the backlog. How do you respond?",opts:[
{t:"Acknowledge it, and propose concrete safeguards: go-live outside peak, adjusted targets during transition, and her team leads co-designing workflows",s:2,fb:"You turned her experience into requirements and gave her real control. That's how resisters become champions."},
{t:"Assure her this project will be different",s:0,fb:"Promises without mechanisms are exactly what she's heard before."},
{t:"Escalate her concerns to the COO",s:1,fb:"Maybe later for the targets decision, but tell her first and try to resolve it together."}]},
{prompt:"The COO refuses to adjust targets during transition. Your director stakeholder will disengage again. What do you do?",opts:[
{t:"Quantify the expected productivity dip from comparable rollouts and present the trade-off to the COO with the director: lower targets for 6 weeks or higher backlog risk",s:2,fb:"You made the trade-off explicit and evidenced, and brought the director into the decision rather than speaking for her."},
{t:"Tell the director you tried",s:0,fb:"Gives up on a solvable problem."},
{t:"Quietly plan for go-live to slip",s:0,fb:"Hidden contingency without telling decision-makers is not your call."}]}
],
debrief:"You treated resistance as information, turned history into requirements, gave the stakeholder real control, and made a trade-off explicit for the decision-maker. That's influence without authority."},
quiz:[
{q:"In the salience model, a 'definitive' stakeholder has…",o:["Only power","Power, legitimacy and urgency","Only urgency","Interest but no power"],a:1,why:"All three attributes together make a stakeholder definitive."},
{q:"Pre-wiring means…",o:["Setting up the meeting room","Walking key stakeholders through a proposal one-to-one before the decision meeting","Writing the minutes in advance","Automating notifications"],a:1,why:"It avoids public surprise and surfaces objections early."},
{q:"Which Thomas-Kilmann mode fits an urgent, non-negotiable regulatory requirement?",o:["Avoiding","Accommodating","Competing","Compromising"],a:2,why:"When the decision is essential and urgent, a firm stance is appropriate."},
{q:"Which is most often a hidden stakeholder?",o:["The sponsor","The product owner","Internal audit or the Data Protection Officer","The development team"],a:2,why:"Control functions are often missed and can block late."},
{q:"Before escalating a disagreement you should…",o:["Escalate immediately to save time","Try to resolve it at the lowest level and tell the person you're escalating","Escalate anonymously","Never escalate"],a:1,why:"Escalation without warning destroys trust."}
],
task:{brief:"For a project you know, build an engagement plan for 8 stakeholders: power, legitimacy, urgency, current vs target position, what they care about, influence links, and your next action. Identify at least two hidden stakeholders you'd have missed with a simple grid.",rubric:["Uses salience (power, legitimacy, urgency) not just power/interest","Current and target positions with a date","What each cares about, in their language","At least two hidden stakeholders identified","Concrete next action per person"]},
iq:{q:"Tell me about a time you had to influence a senior stakeholder who disagreed with you and had more authority.",look:["Understood their position and incentives first","Used evidence and framed it in their terms","Pre-wired or used allies sensibly","Outcome stated, and relationship preserved or improved"],trap:"Winning by going over their head, or a story where the BA simply backed down with no influence attempt."}
},
{d:7,t:"Elicitation mastery: getting what people can't tell you",min:85,
why:"People can't easily describe what they do, especially experts. The best requirements come from the gap between what people say and what they actually do, and seniors know how to find it.",
brief:["Most knowledge that matters is tacit: experts do it without being able to explain it.","Interviews alone collect opinions and memories, both unreliable.","You'll learn to choose techniques by knowledge type, ask questions that get behaviour not opinion, and avoid the biases that bend answers.","Good elicitation is the difference between a system people use and one they work around."],
sections:[
{h:"Match the technique to the knowledge",body:[
"• **Explicit knowledge** (policies, documented rules, data definitions): document analysis, existing system review, interface analysis.",
"• **Tacit knowledge** (how experts actually decide, workarounds, judgement calls): observation, contextual inquiry (watch and ask as they work), apprenticing, critical incident interviews.",
"• **Opinions and priorities**: interviews, surveys, workshops, voting techniques.",
"• **Future needs** (things that don't exist yet): prototyping, storyboards, scenarios.",
"• **Hidden rules**: reverse engineering from code, data analysis (what values actually appear?), exception reports.",
"A strong plan combines at least two sources for anything important. **Triangulation** catches the gap between the documented process, what people say they do, and what the data shows they do."],
check:{q:"You need to understand how senior underwriters decide to refer unusual cases. Which technique will surface the most?",o:["A survey","Reading the underwriting manual","Contextual inquiry: observe them working live cases and ask about each decision","A large workshop"],a:2,why:"Referral judgement is tacit. Watching real cases and asking in the moment reveals cues they can't articulate in the abstract.",hint:"Judgement calls are tacit knowledge."}},
{h:"Questions that get behaviour, not opinion",body:[
"• Ask about **specific recent instances**: 'Tell me about the last time you processed a complaint that escalated' beats 'How do you handle complaints?' Generalisations describe the ideal; instances describe reality.",
"• **Critical incident technique**: ask about memorable successes and failures. Edge cases and exceptions surface here.",
"• **Laddering**: move up (why does that matter?) to goals, and down (what does that look like? give me an example) to concrete detail.",
"• **Avoid leading questions**: 'Wouldn't it be better if the system auto-filled this?' gets a yes and tells you nothing.",
"• **Ask about workarounds**: 'What do you do when the system doesn't let you?' Spreadsheets on desktops and sticky notes on monitors are requirements in disguise.",
"• **Silence**: after an answer, wait. The second half of the answer, after the pause, is often the useful part.",
"• **Playback**: 'Let me check I've got this…' corrects misunderstanding and shows respect."],
check:{q:"Which question is most likely to give reliable information?",o:["'Do you like the current system?'","'Wouldn't faster search help you?'","'Walk me through the last refund you processed, step by step'","'How do you usually handle refunds?'"],a:2,why:"A specific recent instance gets real behaviour, including the steps and workarounds people forget when generalising.",hint:"Specific beats general."}},
{h:"Biases that bend what you hear",body:[
"• **Confirmation bias** (yours): you hear what supports the solution you already favour. Actively look for disconfirming evidence.",
"• **Social desirability**: people describe the official process because it sounds right. Observation cuts through this.",
"• **HiPPO effect**: the highest-paid person's opinion dominates group sessions. Use silent writing, anonymous input, or interviews before workshops.",
"• **Recency and availability**: last week's painful incident feels like the biggest problem. Check against data.",
"• **Anchoring**: the first number or idea in a session drags all others toward it. Ask for independent estimates before discussion.",
"• **Groupthink**: workshops converge too fast. Assign someone to argue the opposite, or run a pre-mortem.",
"## Close the loop",
"Confirm what you elicited: playbacks, models people can react to, examples. Unconfirmed elicitation is just your notes."],
check:{q:"In workshops the Head of Sales speaks first and everyone agrees. What's the best countermeasure?",o:["Exclude the Head of Sales","Use silent individual idea generation before discussion, then share round-robin","Run more workshops","Accept the consensus"],a:1,why:"Silent writing first counters HiPPO and anchoring; everyone's view is captured before the dominant voice speaks.",hint:"Capture views before anyone is influenced."}}
],
field:["The most valuable hour on most projects: sitting next to someone doing the job on a busy Monday.","Ask for the exception report, not the process document. Exceptions are where the rules really live.","If an SME says 'it's simple, we just…', book another hour. Nothing is simple when they say that."],
senior:"Keep an **elicitation log**: source, date, technique, key findings, confidence, and conflicts with other sources. When two sources disagree, that conflict is a finding in itself, often the most important one.",
res:[["NN/g: Contextual inquiry","https://www.nngroup.com/articles/contextual-inquiry/","Observing and asking in the real work context"],["NN/g: The critical incident technique","https://www.nngroup.com/articles/critical-incident-technique/","Getting stories of memorable successes and failures"],["NN/g: Leading questions","https://www.nngroup.com/articles/leading-questions/","How question wording biases answers"]],
scenario:{title:"The process nobody follows",setup:"A bank's documented complaints process has 9 steps and an 8-week resolution target. 40% of complaints miss the target. The process owner says 'the process is fine, people just don't follow it'.",
steps:[
{prompt:"How do you find out what's really happening?",opts:[
{t:"Triangulate: observe handlers on live cases, pull case data (timestamps per step, reopen rates), then interview handlers about specific recent complaints",s:2,fb:"Observation, data and specific instances together reveal the gap between documented and actual work."},
{t:"Interview the process owner in depth",s:1,fb:"Useful for the intended process, but you'll get the official version."},
{t:"Send a survey to all handlers",s:0,fb:"Surveys gather opinions, not behaviour, and social desirability will skew them."}]},
{prompt:"Observing, you see handlers keeping a personal spreadsheet to chase other departments for information. Nobody mentioned it in interviews. What do you do?",opts:[
{t:"Ask about it in the moment, then check how many handlers do it and what it tracks. It's a strong signal of an unmet requirement",s:2,fb:"Workarounds are requirements in disguise. This one points to a missing cross-department hand-off."},
{t:"Note it as a compliance issue",s:0,fb:"You'll lose the handlers' trust and miss the insight."},
{t:"Ignore it; it's not in scope",s:0,fb:"It may be the root cause of the delays."}]},
{prompt:"Data shows 70% of delay is waiting on other departments, not the 9 steps. The process owner disputes it. What next?",opts:[
{t:"Walk the process owner through 3 real cases end to end with timestamps, and propose a fix for the hand-off, measured on a pilot",s:2,fb:"Concrete cases make the data tangible, and a pilot turns disagreement into an experiment."},
{t:"Escalate the data to their director",s:0,fb:"Going over them before trying to persuade them destroys the relationship."},
{t:"Drop the finding",s:0,fb:"It's the most important finding you have."}]}
],
debrief:"Triangulating observation, data and specific stories revealed the real bottleneck. Workarounds signalled unmet needs, and concrete cases persuaded the sceptic."},
quiz:[
{q:"Tacit knowledge is best elicited by…",o:["Document analysis","Observation and contextual inquiry","Surveys","Reading the code"],a:1,why:"Experts can't easily say what they know; watching them work reveals it."},
{q:"Triangulation means…",o:["Using three stakeholders","Combining several sources to check what's documented, said and actually done","Drawing a triangle diagram","Prioritising with three categories"],a:1,why:"Different sources expose gaps and contradictions."},
{q:"Which question is leading?",o:["'Tell me about the last time…'","'What happens next?'","'Wouldn't it be easier if the system did this for you?'","'Why does that matter?'"],a:2,why:"It suggests the answer you want."},
{q:"The HiPPO effect is countered by…",o:["Letting the most senior person speak first","Silent individual input before discussion","Bigger workshops","Recording sessions"],a:1,why:"Independent input before discussion stops the dominant voice anchoring the group."},
{q:"A handler's personal spreadsheet most likely indicates…",o:["Laziness","An unmet requirement the system doesn't support","A security breach","Nothing"],a:1,why:"Workarounds point to gaps."}
],
task:{brief:"Plan elicitation for a process you know: list 5 knowledge areas and classify each as explicit, tacit, opinion or future need; choose two techniques per area; write 8 interview questions using specific instances and critical incidents (no leading questions); and list two biases you'll guard against with countermeasures.",rubric:["Knowledge types classified correctly","Techniques matched to knowledge types with triangulation","Questions ask about specific instances and incidents","No leading questions","Biases and countermeasures are concrete"]},
iq:{q:"How do you elicit requirements from a subject-matter expert who finds it hard to explain what they do?",look:["Recognises tacit knowledge","Uses observation, examples, prototypes rather than abstract interviews","Specific-instance questions","Validates through playback and models"],trap:"'I'd just keep asking questions until they explain it' or relying solely on documentation."}
},
{d:8,t:"Facilitation and group decision-making",min:75,
why:"Seniors run the sessions where decisions happen. A well-designed workshop can do in two hours what email does in two months. A badly run one creates false consensus that unravels in delivery.",
brief:["Facilitation is design: purpose, outcomes, people, activities and decision method, decided before the session.","You'll learn structures that get everyone's input, ways to converge, and how to make decisions stick.","Plus remote and hybrid facilitation, where most of your sessions now happen.","And how to handle the person who derails everything."],
sections:[
{h:"Designing a session",body:[
"Start with **purpose** (why meet at all?) and **outcomes** (what exists at the end: a decision, a prioritised list, a validated model?). If the outcome could be achieved asynchronously, don't meet.",
"• **Participants**: who must be there to make the outcome valid? Who has decision rights? Keep groups under about 8 for decisions; use breakouts for larger groups.",
"• **Pre-work**: send context, data and the question in advance. Sessions should use time for discussion, not reading.",
"• **Agenda as a sequence of activities**, each with a purpose and output: diverge (generate options), explore (understand), converge (decide).",
"• **Decision method agreed upfront**: consensus, consent (no reasoned objection), majority vote, or the decision owner decides after hearing input. Ambiguity here is the main cause of 'we agreed that?' later.",
"• **Outputs and follow-up**: who writes it up, by when, and where decisions get logged."],
check:{q:"The single biggest cause of workshop decisions unravelling later is…",o:["Poor catering","Not agreeing the decision method and decision owner upfront","Too many sticky notes","Running over time"],a:1,why:"If people didn't know how the decision was made or who owned it, they'll feel free to reopen it.",hint:"How was it decided, and by whom?"}},
{h:"Structures that include everyone",body:[
"**Liberating Structures** are a free library of simple formats that distribute participation. Seniors keep a few ready:",
"• **1-2-4-All**: think alone (1 min), share in pairs (2 min), fours (4 min), then whole group. Everyone contributes, ideas get filtered and improved.",
"• **TRIZ**: 'What would we do to guarantee the worst possible result?' Then ask which of those we're already doing. Surprisingly effective at surfacing uncomfortable truths.",
"• **15% Solutions**: what can you do now, without more resources or permission? Builds momentum.",
"• **Troika consulting**: one person describes a challenge, two others consult while the first turns away and listens.",
"## Converging",
"• **Dot voting**: quick but shallow; use it to shortlist, not decide.",
"• **Fist of five**: quick read of support (0 = block, 5 = champion). Anyone at 0–2 explains their concern.",
"• **Decision matrix**: options scored against weighted criteria agreed before scoring.",
"• **Consent**: 'Is it good enough for now and safe enough to try?' Faster than consensus for reversible decisions."],
check:{q:"You need ideas from 30 people in 20 minutes without the loudest voices dominating. Which structure fits?",o:["Open discussion","1-2-4-All","A vote","A presentation"],a:1,why:"Everyone generates ideas alone first, then they're improved in pairs and fours before reaching the group.",hint:"Start with individuals."}},
{h:"Remote facilitation and difficult behaviours",body:[
"## Remote and hybrid",
"• Use a shared visual space (Miro, Mural, FigJam) where everyone writes directly.",
"• Shorter sessions (90 minutes max) with breaks; attention drops faster online.",
"• Cameras on for discussion, silent writing for generation. Use chat as a parallel input channel.",
"• In hybrid sessions, the remote people are second-class by default. Have each in-room person join on their own laptop, or run it fully remote.",
"## Difficult behaviours",
"• **Dominator**: thank them, then 'Let's hear from people we haven't heard from yet.' Use structures with turns.",
"• **Derailer**: put the topic in a visible parking lot, with an owner and a follow-up date.",
"• **Silent expert**: ask them directly but gently, or talk beforehand so they come prepared.",
"• **Cynic**: their scepticism is often experience. 'What would need to be true for this to work?'",
"• **Senior who decides early**: agree with them beforehand that they'll speak last."],
check:{q:"A participant keeps raising a related but off-topic issue. What's the best response?",o:["Ignore them","Let them continue","Capture it in a visible parking lot with an owner and follow-up date, then return to the agenda","Ask them to leave"],a:2,why:"It respects the concern and keeps the session on track. The follow-up date makes it credible.",hint:"Respect the concern, protect the outcome."}}
],
field:["Ask the senior-most person to speak last. Agree it with them before the session, not in front of everyone.","End every workshop with: what did we decide, who's doing what, by when, and what's still open. Read it back before people leave.","If a decision matters, write it up within 24 hours. Memories diverge fast."],
senior:"Send a **one-page session design** to the sponsor before any important workshop: purpose, outcome, participants, decision method and agenda. It catches misaligned expectations before they waste 10 people's afternoon.",
res:[["Liberating Structures menu","https://www.liberatingstructures.com/ls-menu","33 free facilitation structures"],["Sociocracy For All: Consent decision-making","https://www.sociocracyforall.org/consent-decision-making/","Good enough for now, safe enough to try"],["Atlassian Team Playbook","https://www.atlassian.com/team-playbook/plays","Free workshop plays with step-by-step guides"]],
scenario:{title:"The prioritisation workshop",setup:"You're running a hybrid workshop with 12 people from four departments to agree the top 10 features for release 1 from a list of 45. The Head of Sales (most senior) is in the room; four participants are remote.",
steps:[
{prompt:"How do you design the session?",opts:[
{t:"Send the list and criteria in advance; agree criteria weights first; individual silent scoring; discuss biggest disagreements; confirm with the decision owner",s:2,fb:"Criteria before options, independent scoring, and a clear decision owner make the result defensible."},
{t:"Discuss each of the 45 features in turn",s:0,fb:"You'll get through 10 features in two hours and the loudest will win."},
{t:"Dot vote and take the top 10",s:1,fb:"Fast, but shallow and easily dominated. Useful to shortlist, not to finalise."}]},
{prompt:"Remote participants are barely contributing. What do you change?",opts:[
{t:"Move all input to the shared board, call on remote people first in each round, and ask in-room people to use their own laptops",s:2,fb:"Equalises the channels so remote people aren't second-class."},
{t:"Ask them to unmute more",s:0,fb:"Doesn't fix the structural disadvantage."},
{t:"Follow up with them after",s:1,fb:"Better than nothing, but their views won't shape the decision."}]},
{prompt:"Scoring done, the Head of Sales says 'I don't care about the scores, feature 31 must be in'. How do you handle it?",opts:[
{t:"Ask what outcome feature 31 serves, check it against the agreed criteria, and if it still matters, ask what drops out to make room, then put it to the decision owner",s:2,fb:"You respect the input, hold the group to its agreed method, and make the trade-off explicit."},
{t:"Add it because they're senior",s:0,fb:"It invalidates the process and everyone notices."},
{t:"Refuse because it scored low",s:0,fb:"Scores inform; they don't decide. And refusal creates a fight."}]}
],
debrief:"Agreed criteria and method before options, independent input, equal channels for remote people, and trade-offs made explicit when a senior voice tries to override. That's facilitation that produces decisions that stick."},
quiz:[
{q:"In Liberating Structures, TRIZ asks participants to…",o:["Vote on options","Imagine how to guarantee the worst result, then spot what they already do","Write user stories","Estimate effort"],a:1,why:"It surfaces counterproductive habits safely."},
{q:"Consent decision-making asks…",o:["Does everyone love it?","Is it good enough for now and safe enough to try?","Does the majority agree?","Did the boss approve?"],a:1,why:"Faster than consensus for reversible decisions."},
{q:"In a hybrid session, remote participants are disadvantaged by default because…",o:["Their internet is slower","In-room conversation dominates unless channels are equalised","They're less senior","They can't vote"],a:1,why:"Side conversations and body language favour the room."},
{q:"Dot voting is best used to…",o:["Make final decisions","Quickly shortlist options","Estimate effort","Assign owners"],a:1,why:"It's quick but shallow."},
{q:"Fist of five lets you…",o:["Count attendees","Quickly gauge support and surface objections from those at 0–2","Estimate story points","Assign tasks"],a:1,why:"Low scores trigger a conversation about concerns."}
],
task:{brief:"Design a 90-minute remote workshop to decide release-1 scope for a product you know. Write: purpose, outcome, participants and decision owner, decision method, pre-work, and a minute-by-minute agenda using at least two named structures, plus how you'll handle a dominant senior participant.",rubric:["Outcome is a concrete artefact or decision","Decision method and owner named upfront","Pre-work moves reading out of the session","At least two structures used for diverge and converge","Specific tactic for the dominant participant"]},
iq:{q:"Describe a workshop you facilitated that didn't go to plan. What did you do?",look:["Clear purpose and design before the session","Adapted in the moment with a specific technique","Handled a difficult behaviour professionally","Got to a decision or a clear next step, with a lesson learned"],trap:"Blaming participants, or a story with no adaptation or lesson."}
},
{d:9,t:"Negotiation and conflicting requirements",min:75,
why:"When two senior stakeholders want incompatible things, the BA is often the one in the middle. Seniors resolve conflicts by finding interests, generating options and making trade-offs visible, then making sure the decision is recorded.",
brief:["Conflicting requirements are normal. Unresolved conflicts become defects, rework and blame.","Principled negotiation separates what people ask for (positions) from why (interests).","You'll learn to find options that serve both, use objective criteria, and know your fallback.","Then make decisions stick with a decision record."],
sections:[
{h:"Positions versus interests",body:[
"Fisher and Ury's **principled negotiation** (Getting to Yes) has four ideas that map perfectly onto requirements conflicts:",
"• **Separate the people from the problem**: the conflict is between requirements, not people.",
"• **Focus on interests, not positions**: 'Sales wants the field mandatory' (position) vs 'Sales needs reliable segment data for targeting' (interest). 'Operations wants it optional' vs 'Operations needs to keep call handling under 4 minutes'.",
"• **Invent options for mutual gain**: once you see both interests, options appear: capture it later via email, infer it from existing data, make it mandatory only for new customers.",
"• **Use objective criteria**: regulatory requirements, data, cost, policy, customer research. Criteria take ego out of the decision.",
"A good habit: for every conflict, write each side's position, then ask 'why?' until you reach an interest you can design for."],
check:{q:"Finance wants every expense claim manually approved; Product wants instant approval to improve the employee experience. What's the underlying interest on each side?",o:["Finance likes control; Product likes speed","Finance needs to prevent fraud and policy breaches; Product needs claims to be quick and painless","They both want a new system","There's no common ground"],a:1,why:"Naming the interests opens options: auto-approve low-risk claims under policy limits, with sampling and rules for the rest.",hint:"Why does each side want what it wants?"}},
{h:"Options, trade-offs and fallback",body:[
"• **Generate options before evaluating them.** Mixing the two kills creativity. Aim for at least three.",
"• **Trade across dimensions**: scope, time, cost, quality, risk, phasing. 'Mandatory in phase 2' or 'mandatory for high-value customers' are trades on time and scope.",
"• **BATNA (Best Alternative To a Negotiated Agreement)**: what happens if no agreement is reached? Usually escalation to the sponsor or the decision defaulting to someone. Knowing each side's BATNA tells you how hard they'll push.",
"• **Make trade-offs visible**: a simple table of options against the criteria each side cares about turns a fight into a choice.",
"• **Know when you can't solve it**: if interests are genuinely incompatible, the job is to frame the decision for the person with authority, not to force a compromise that serves nobody."],
check:{q:"Two directors are deadlocked, interests genuinely conflict, and your options don't satisfy both. What do you do?",o:["Pick the option you prefer","Keep negotiating indefinitely","Frame the options and trade-offs for the decision owner (usually the sponsor) and get a decision with rationale logged","Split the difference regardless of value"],a:2,why:"When no mutual-gain option exists, a senior BA escalates a well-framed decision rather than forcing a weak compromise.",hint:"Who has authority to decide?"}},
{h:"Making decisions stick",body:[
"A decision that isn't recorded will be reopened. Use a **decision record** for anything significant:",
"• **Context**: what problem or conflict prompted the decision.",
"• **Options considered**: including the ones rejected, and why.",
"• **Decision and rationale**: what was decided and on what criteria.",
"• **Decision owner and date**; who was consulted.",
"• **Consequences**: what this enables, what it rules out, and any follow-up actions or review dates.",
"Engineering teams use the same idea as **Architecture Decision Records (ADRs)**. BAs who keep a decision log alongside requirements save enormous amounts of rework.",
"## Changing a decision",
"Decisions can change, and should when evidence changes. Treat it as a new decision with a new record that references the old one. Don't silently edit history."],
check:{q:"Six months on, a new director asks why a feature was descoped. What should exist?",o:["An email thread","A decision record with context, options, rationale, owner and date","The BA's memory","Nothing; it's in the past"],a:1,why:"A decision record explains the choice to people who weren't there.",hint:"How would someone new find out?"}}
],
field:["Never negotiate requirements in a large meeting. Get the two sides together, small, with the data.","A trade-off table on one slide resolves more conflicts than a week of email.","When stakeholders say 'both are must-haves', ask 'if we could only ship one next month, which?' It forces the conversation onto interests."],
senior:"Present conflicts as **decisions, not disputes**: 'Option A serves Finance's fraud control; option B serves employee experience; option C (rules-based auto-approval) serves both at an extra 3 weeks. Recommend C. Decision needed by Friday.' This is what makes a sponsor rely on you.",
res:[["Harvard PON: Principled negotiation","https://www.pon.harvard.edu/tag/principled-negotiation/","Interests, options and objective criteria"],["Harvard PON: What is BATNA?","https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/","Knowing your best alternative"],["Michael Nygard: Documenting architecture decisions","https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions","The original ADR format, easy to adapt for business decisions"]],
scenario:{title:"Mandatory or optional?",setup:"For a new CRM, the Sales Director insists 'industry sector' is mandatory on every new contact. The Contact Centre Director says it will add 40 seconds per call and blow their service level. Both have escalated to you.",
steps:[
{prompt:"What do you do first?",opts:[
{t:"Meet each separately to understand the interest behind their position and the data they rely on",s:2,fb:"Interests first, separately, so each can speak openly."},
{t:"Put them in a room together immediately",s:1,fb:"Eventually yes, but without knowing interests you'll referee positions."},
{t:"Decide yourself based on business value",s:0,fb:"Not your decision, and you don't know the interests yet."}]},
{prompt:"Sales needs sector for campaign targeting on about 20% of contacts (new business prospects). The contact centre mostly handles existing customers. What options do you put forward?",opts:[
{t:"Mandatory only for new prospects; infer sector for existing customers from company registry data; optional elsewhere",s:2,fb:"Options that serve both interests. You've used data to shrink the conflict to a small slice."},
{t:"Mandatory for everyone with a dropdown to speed it up",s:0,fb:"Still costs the contact centre on every call."},
{t:"Optional for everyone",s:0,fb:"Leaves Sales' real interest unmet."}]},
{prompt:"Both agree to the prospects-only option. What do you do now?",opts:[
{t:"Record the decision with context, options, rationale, owners and date, update the requirement and acceptance criteria, and set a review after 3 months of data quality reporting",s:2,fb:"The decision is traceable, testable and has a review point. It won't be quietly reopened."},
{t:"Update the story and move on",s:1,fb:"Without a decision record, the next director will reopen it."},
{t:"Email both to thank them",s:0,fb:"Courteous, but nothing durable."}]}
],
debrief:"Separating positions from interests and using data shrank a deadlock to a small slice, which made a mutual-gain option possible. Then you made it stick with a decision record and a review point."},
quiz:[
{q:"A position is…",o:["Why someone wants something","What someone says they want","Their job title","Their BATNA"],a:1,why:"Interests are the 'why' behind the position."},
{q:"BATNA stands for…",o:["Best Alternative To a Negotiated Agreement","Business Analysis Technique for New Approaches","Baseline Agreement Then Next Action","Budget And Timeline Negotiation Approach"],a:0,why:"It's what happens if no deal is reached."},
{q:"Objective criteria help negotiation by…",o:["Making the BA look smart","Taking ego out of the decision","Speeding up meetings","Replacing the sponsor"],a:1,why:"Agreed standards make decisions less personal."},
{q:"A decision record should include…",o:["Only the decision","Context, options, decision, rationale, owner, date and consequences","Meeting attendees only","The project plan"],a:1,why:"So people who weren't there understand it."},
{q:"When no mutual-gain option exists, the senior BA should…",o:["Force a 50/50 compromise","Frame the trade-off for the decision owner and get a logged decision","Pick a side","Delay indefinitely"],a:1,why:"Frame the decision; don't own it."}
],
task:{brief:"Take a real or the CRM conflict. Write: each side's position and the interests behind it (ask 'why' at least twice), three options including one mutual-gain option, a trade-off table against objective criteria, a recommendation, and a full decision record.",rubric:["Interests distinguished from positions","At least one genuine mutual-gain option","Objective criteria named and used","Trade-off table is clear","Decision record has all components including review date"]},
iq:{q:"Tell me about a time two senior stakeholders wanted conflicting things. How did you resolve it?",look:["Uncovered interests behind positions","Used data or objective criteria","Generated options, ideally mutual gain","Clear decision owner, recorded decision, outcome"],trap:"Splitting the difference without understanding interests, or the BA making the decision themselves."}
},
{d:10,t:"Checkpoint: the discovery case",min:90,gate:true,
why:"Days 1–9 come together here. This is a full discovery case of the kind used in senior BA interviews and in your first month on a real programme. Pass this before moving to requirements.",
brief:["You'll work through an end-to-end case: a struggling programme, an ambiguous mandate and conflicting stakeholders.","Every decision draws on a previous day: framing, value, strategy, planning, stakeholders, elicitation, facilitation and negotiation.","The mastery test is harder and mixes topics.","Take the time. This checkpoint is the foundation for everything after."],
sections:[
{h:"The case: a housing association's repairs service",body:[
"You join a housing association (40,000 homes) as senior BA. The board has approved £3m to 'digitise repairs'. Context:",
"• Residents report repairs by phone. Average wait to answer is 14 minutes; 30% abandon.",
"• 22% of repairs need a second visit, usually because the operative arrived without the right part or information.",
"• Complaints about repairs are up 45% year on year; the regulator has issued a warning about damp and mould response times.",
"• The Repairs Director wants a resident app. The Head of Contact Centre wants more staff. IT wants to replace the 15-year-old job management system. Finance wants payback in 3 years.",
"• A previous 'digital' project failed two years ago and staff are sceptical.",
"## Your first questions",
"• What decision is coming, and when? (Board wants a delivery plan in 8 weeks.)",
"• What's the problem behind 'digitise repairs'? (Wasted visits, poor access, regulatory risk.)",
"• Who are the hidden stakeholders? (The regulator, operatives, residents' panel, subcontractors, the data protection officer.)"],
check:{q:"Which is the best problem framing for this case?",o:["We need a resident app","Residents struggle to report repairs and 22% need a second visit because operatives lack parts or information, driving complaints and regulatory risk on damp and mould","IT systems are old","The contact centre needs more staff"],a:1,why:"It names who, what, evidence and stakes without assuming a solution, and links to the regulatory risk.",hint:"Four parts, no solution."}},
{h:"Shaping options and value",body:[
"Using days 2–4, the options might be:",
"• **Do nothing**: complaints and regulatory risk grow; possible regulatory intervention.",
"• **Do minimum**: fix the second-visit root cause: better triage scripts, photo upload via SMS link, operatives' parts lookup. Low cost, fast.",
"• **Option A**: resident self-service (web and app) plus improved triage.",
"• **Option B**: replace the job management system, then add self-service.",
"• **Option C** (phased): triage and photo upload now (transition state 1), self-service on the existing system (state 2), system replacement once value is proven (state 3).",
"Benefits to test: avoided second visits (each costs about £90: cashable if subcontractor visits are paid per visit), reduced call volumes (non-cashable unless roles are released), and regulatory risk reduction (non-financial but high priority).",
"The key assumption to test early: will residents actually use photo upload? A two-week pilot on one area answers it."],
check:{q:"Avoided subcontractor second visits that are paid per visit are…",o:["Non-cashable","Cashable, because spend actually falls","A dis-benefit","Not a benefit"],a:1,why:"Fewer paid visits means less actual spend.",hint:"Does money stop leaving the organisation?"}},
{h:"Running the stakeholder and elicitation plan",body:[
"• **Stakeholders**: the Repairs Director (sponsor-level power, wants an app), the Head of Contact Centre (resistant: fears job cuts), operatives (tacit knowledge, high influence on adoption), the residents' panel (legitimacy, urgency), the regulator (definitive).",
"• **Elicitation**: observe calls and ride along with operatives (tacit knowledge on why second visits happen); analyse job data for second-visit causes; interview residents about specific recent repairs; review the regulator's warning.",
"• **Facilitation**: an options workshop with criteria agreed first (regulatory risk, resident experience, cost, speed), silent scoring, and the Repairs Director speaking last.",
"• **Conflict**: app versus more staff. Interests: the Repairs Director wants visible modernisation and fewer complaints; the Head of Contact Centre wants manageable workload and job security. Option C serves both: triage improvements reduce workload without cuts, and self-service comes once proven.",
"• **Governance**: decision log from day one; amber status reported with evidence; an analysis plan agreed with the PM in week one."],
check:{q:"Why ride along with operatives?",o:["To check they're working","Second-visit causes are tacit; observing real jobs reveals what information and parts they actually lack","To recruit them as testers","It's required by the regulator"],a:1,why:"The root cause of wasted visits is in the field, and operatives' knowledge is tacit.",hint:"Where does the knowledge live?"}}
],
field:["Real programmes start exactly like this: a solution-shaped mandate, a budget, and stakeholders who each want something different.","The regulator's warning is your most powerful prioritisation lever. Use it carefully and honestly.","Sceptical staff after a failed project will judge you on your first two weeks. Show up, listen and deliver a small win."],
senior:"Your first board paper should show: the reframed problem with numbers, options with honest value, the phased recommendation with transition states, the riskiest assumption and how you'll test it, and decisions needed. One page, evidence in the appendix.",
res:[["Regulator of Social Housing: Consumer standards","https://www.gov.uk/government/news/rsh-publishes-revised-consumer-standards-and-requirements","The kind of regulatory context a case like this sits in"],["GOV.UK Service Manual: Discovery","https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works","Running discovery end to end"]],
scenario:{title:"Eight weeks to the board",setup:"Week one on the repairs programme. The Repairs Director has already told the board 'we're building an app'. Contact centre staff have heard rumours about job cuts. The regulator's warning letter requires an action plan within 12 weeks.",
steps:[
{prompt:"Week one. What's your plan?",opts:[
{t:"Meet the Repairs Director to clarify outcomes and the board decision, agree an analysis plan with the PM, pull repairs data, and book ride-alongs and call observation",s:2,fb:"Outcome and decision first, then evidence from data and tacit sources. A strong first week."},
{t:"Start app requirements since that's what the board heard",s:0,fb:"Locks in a solution before understanding the problem or the regulatory need."},
{t:"Run a big kick-off workshop with everyone",s:1,fb:"Visibility is good, but without data and framing it becomes an opinion contest."}]},
{prompt:"Data shows 60% of second visits are caused by wrong or missing parts information at triage. The Repairs Director still wants the app first. How do you handle it?",opts:[
{t:"Pre-wire with the Repairs Director: show the data, frame a phased plan where triage fixes come first and the app follows in state 2, and show how it reduces regulatory risk fastest",s:2,fb:"You framed it in their terms (complaints, regulator), kept their app in the roadmap, and led with evidence privately before the board."},
{t:"Tell the board the Director is wrong",s:0,fb:"Public contradiction destroys the relationship and your influence."},
{t:"Build the app first as asked",s:0,fb:"Ignores the root cause and the regulatory deadline."}]},
{prompt:"The Head of Contact Centre asks you directly whether jobs will be cut. What do you say?",opts:[
{t:"Be honest about what you know and don't, explain that the benefits case doesn't assume role reductions, and commit to raising the question with the sponsor for a clear answer",s:2,fb:"Honesty builds trust; you don't speculate or make promises outside your authority."},
{t:"Promise there will be no job cuts",s:0,fb:"Not your promise to make."},
{t:"Avoid the question",s:0,fb:"Evasion confirms the rumour."}]}
],
debrief:"You framed the real problem, used data to reorder the roadmap without humiliating the sponsor, protected regulatory compliance, and handled a sensitive people question honestly. This is the shape of a strong senior BA's first eight weeks."},
quiz:[
{q:"The Repairs Director's 'app' is best treated as…",o:["The requirement","One possible solution to test against the evidenced problem","Out of scope","A dis-benefit"],a:1,why:"Solutions are options until the problem and value are clear."},
{q:"Which stakeholder in this case is 'definitive' in salience terms?",o:["The IT team","The regulator","Subcontractors","Finance"],a:1,why:"Power, legitimacy and urgency all apply."},
{q:"The best early test for photo upload is…",o:["A board vote","A two-week pilot in one area measuring use and second-visit rates","A survey of all residents","Asking the vendor"],a:1,why:"Behavioural evidence, cheaply and fast."},
{q:"In option C, transition state 1 delivers value by…",o:["Replacing the job system","Fixing triage and photo upload to cut second visits quickly","Launching the app","Hiring staff"],a:1,why:"It targets the root cause first."},
{q:"Why log decisions from day one here?",o:["Auditors like logs","A sceptical, politically charged environment will reopen decisions without a visible record","It's faster","It replaces requirements"],a:1,why:"Visible rationale prevents re-litigation."},
{q:"Agreeing workshop criteria before scoring options prevents…",o:["Late finishes","Stakeholders choosing criteria that favour their preferred option","Remote participation","Dot voting"],a:1,why:"Criteria first keeps the comparison fair."}
],
task:{brief:"Write the one-page board paper for the repairs case: problem statement with numbers, four options including do-nothing and do-minimum with honest benefit classification, phased recommendation with three transition states, the riskiest assumption and test, the stakeholder risks, and the decisions needed from the board.",rubric:["Problem framed with evidence and no solution","Options include do-nothing and do-minimum, with cashable vs non-cashable benefits","Transition states each deliver value","Riskiest assumption named with a cheap test","Clear decisions requested with dates"]},
iq:{q:"Case study: you have 8 weeks to recommend how a housing association should spend £3m to improve repairs. Walk me through your approach.",look:["Clarifies the decision and the problem before solutions","Uses data and tacit sources to find root causes","Options with honest value and phasing","Stakeholder strategy including the regulator and resistant groups","Clear recommendation with risks and next steps"],trap:"Jumping to an app or a system replacement, or listing activities without a recommendation."}
}
]);
