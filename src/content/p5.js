window.AA_DAYS=(window.AA_DAYS||[]).concat([
{d:24,t:"Agile at scale, hybrid delivery and the BA's role",min:80,
why:"Most senior BA roles sit inside agile or hybrid organisations, often scaled across many teams. You need to know how the BA role fits, where analysis happens in the cadence, and how to work across teams without becoming a bottleneck.",
brief:["Scrum doesn't have a 'BA' role, but every effective scrum team does business analysis.","You'll learn where BAs add value in Scrum and Kanban, and in scaled frameworks like SAFe.","Then hybrid governance: agile teams inside stage-gated organisations.","And dual-track: discovery running ahead of delivery."],
sections:[
{h:"The BA in Scrum and Kanban",body:[
"The **Scrum Guide** defines three accountabilities: Product Owner, Scrum Master and Developers ('Developers' means anyone doing the work, including analysts). BAs typically work as:",
"• **A Developer** in the team, doing analysis for the team's backlog.",
"• **A proxy or supporting PO**, helping a busy PO refine and manage the backlog (the PO remains accountable for value and ordering).",
"• **A cross-team analyst** working on features or capabilities spanning several teams.",
"Where analysis happens in the cadence:",
"• **Backlog refinement**: the BA's main event. Ongoing, typically up to about 10% of team capacity.",
"• **Sprint planning**: clarify the stories the team pulls in.",
"• **During the sprint**: answer questions fast, test emerging work against intent, and refine upcoming stories.",
"• **Sprint review**: validate that what was built meets the outcome; capture feedback as backlog items.",
"**Kanban** teams use explicit policies and limits on work in progress (WIP). A BA should watch for analysis becoming a bottleneck column and agree an 'analysis ready' policy."],
check:{q:"Who is accountable for ordering the product backlog in Scrum?",o:["The BA","The Scrum Master","The Product Owner","The team lead"],a:2,why:"The PO is accountable; BAs can support refinement but not own ordering.",hint:"Scrum Guide accountabilities."}},
{h:"Scaling: SAFe and alternatives",body:[
"Large organisations coordinate many teams. **SAFe** (Scaled Agile Framework) is the most widely adopted:",
"• Teams work in **Agile Release Trains (ARTs)** of 5–12 teams with a shared cadence.",
"• **PI (Program Increment) Planning**: every 8–12 weeks, all teams plan together face to face (or remote), identifying dependencies and committing to PI objectives.",
"• **Features** (delivered by an ART within a PI) are split into stories. **Epics** are larger initiatives with a lean business case.",
"• **Enablers** support architecture, infrastructure, exploration or compliance.",
"• Prioritisation uses **WSJF**.",
"BAs in SAFe often work with **Product Management** on feature definition, benefit hypotheses and acceptance criteria, and get features 'PI-ready' before planning. Scaled Agile's guidance describes this preparation (backlog refinement, feature elaboration and enablers) as key to effective PI planning.",
"Alternatives include **LeSS**, **Nexus**, and the Spotify-inspired 'squads and tribes'. Many organisations use their own hybrid. Learn the principles, not just the vocabulary."],
check:{q:"What does a BA typically do before PI planning in SAFe?",o:["Write code","Help elaborate features: benefit hypotheses, acceptance criteria, dependencies and enablers, so they're ready to plan","Run the retrospective","Approve the budget"],a:1,why:"Feature readiness is a major determinant of PI planning quality.",hint:"Prepare features for planning."}},
{h:"Hybrid delivery and dual-track",body:[
"Many organisations run agile teams inside **stage-gated governance** (business case approval, design authority, release boards). Seniors make the two fit:",
"• Map gate requirements to agile artefacts (the gate needs evidence of requirements? Provide the story map, rulebook and NFRs, not a separate BRD).",
"• Agree what's fixed (budget, date, regulatory scope) and what flexes (feature scope).",
"• Use **outcome reviews** rather than scope-completion reviews at gates where possible.",
"## Dual-track agile",
"**Discovery** (are we building the right thing?) runs a few weeks ahead of **delivery** (building it right). The BA often leads or co-leads discovery with product and design: problem validation, prototypes, assumption tests, then refined stories feeding delivery.",
"The risk: discovery becomes a mini-waterfall. Keep it in short cycles with evidence, and involve developers in discovery so knowledge isn't handed over in documents."],
check:{q:"In dual-track agile, discovery's job is to…",o:["Build features faster","Validate the problem and solution ideas so delivery builds the right thing","Replace testing","Write all requirements upfront"],a:1,why:"Discovery reduces the risk of building the wrong thing.",hint:"Right thing vs thing right."}}
],
field:["If the BA becomes the only way information reaches developers, you're a bottleneck. Bring developers into conversations.","In SAFe, the quality of features entering PI planning predicts the quality of the PI. Start feature readiness 4–6 weeks before.","Stage gates and agile coexist fine if you agree what evidence each gate needs, early."],
senior:"Agree a **working agreement** with the PO in week one: who writes stories, who owns acceptance criteria, how refinement works, what 'ready' means, and how the BA and PO split stakeholder engagement. Ambiguity here causes most PO–BA friction.",
res:[["The Scrum Guide","https://scrumguides.org/scrum-guide.html","The official definition of Scrum"],["The Kanban Guide","https://kanbanguides.org/english/","Flow, WIP limits and policies"],["Scaled Agile: PI Planning","https://framework.scaledagile.com/pi-planning","How SAFe plans across teams"],["Scaled Agile: Features and capabilities","https://framework.scaledagile.com/features-and-capabilities","Feature definition and benefit hypotheses"]],
scenario:{title:"Three teams, one feature",setup:"You're a senior BA on an ART. A feature, 'Customers can change their direct debit date online', needs work from the web team, the billing team and the notifications team. PI planning is in 5 weeks. The PO is stretched across two teams.",
steps:[
{prompt:"What do you do in the 5 weeks before PI planning?",opts:[
{t:"Elaborate the feature with Product Management: benefit hypothesis, acceptance criteria, rules, cross-team dependencies, and enablers, then walk each team through it",s:2,fb:"Feature readiness across teams before planning."},
{t:"Wait for PI planning to discuss it",s:0,fb:"Teams will discover dependencies on the day and plan badly."},
{t:"Write detailed stories for all three teams yourself",s:1,fb:"Helpful but risks bypassing teams; they should split their own stories with you."}]},
{prompt:"Billing says rules about changing dates near a collection run are unclear. What do you do?",opts:[
{t:"Run Example Mapping with billing, finance and the PO to agree rules and examples, then capture them in the rulebook",s:2,fb:"Rules resolved collaboratively before planning."},
{t:"Let the billing team decide",s:0,fb:"It's a business policy decision with finance implications."},
{t:"Push it to the next PI",s:1,fb:"Possible, but then the feature isn't ready."}]},
{prompt:"Mid-PI, the PO asks you to 'just make the decisions' while they're busy. How do you respond?",opts:[
{t:"Agree a clear split: you decide within agreed boundaries (detail, edge cases consistent with rules), and escalate scope and priority decisions to the PO with a fast turnaround slot",s:2,fb:"You keep the team flowing without taking accountability that isn't yours."},
{t:"Take over all PO decisions",s:0,fb:"Blurs accountability and the business may later disown decisions."},
{t:"Refuse",s:1,fb:"Protects roles but leaves the team blocked."}]}
],
debrief:"You prepared a cross-team feature for PI planning, resolved rules collaboratively, and agreed a clear decision split with a stretched PO."},
quiz:[
{q:"The Scrum Guide's three accountabilities are…",o:["BA, PM, Developer","Product Owner, Scrum Master, Developers","Sponsor, PO, Team","Architect, Tester, Developer"],a:1,why:"Developers includes analysts."},
{q:"A PI in SAFe is typically…",o:["2 weeks","8–12 weeks","1 year","1 day"],a:1,why:"Usually 4–6 iterations."},
{q:"In SAFe, features are prioritised using…",o:["MoSCoW","WSJF","Kano","Dot voting"],a:1,why:"Weighted Shortest Job First."},
{q:"Backlog refinement typically uses about…",o:["50% of capacity","Up to about 10% of team capacity","None","100%"],a:1,why:"A common guideline."},
{q:"Dual-track agile separates…",o:["Frontend and backend","Discovery and delivery","Testing and development","Business and IT"],a:1,why:"Both tracks run continuously."}
],
task:{brief:"Write a BA–PO working agreement for a team you know, and elaborate one cross-team feature for PI planning: benefit hypothesis, acceptance criteria, business rules, dependencies by team, enablers and risks.",rubric:["Clear split of accountabilities and decisions","Benefit hypothesis is measurable","Acceptance criteria and rules are specific","Dependencies identified per team","Enablers and risks named"]},
iq:{q:"How do you see the BA role in an agile team, and how do you work with the Product Owner?",look:["Understands PO accountability and BA contribution","Refinement, criteria, and cross-team work","Avoids being a bottleneck or a proxy","Example of a working agreement or a conflict resolved"],trap:"Describing a waterfall BA role relabelled, or claiming the BA owns the backlog."}
},
{d:25,t:"Test strategy and leading UAT",min:80,
why:"Senior BAs are often accountable for user acceptance testing and the business's confidence to go live. Done well, UAT confirms value; done badly, it's a rushed rubber stamp or an endless cycle of new requirements.",
brief:["Testing proves the solution meets the need; UAT proves the business can operate with it.","You'll learn the test pyramid, risk-based testing and how BAs contribute at each level.","Then planning and running UAT: scope, participants, entry and exit criteria, defect triage.","And the go/no-go recommendation."],
sections:[
{h:"Testing levels and the BA's role",body:[
"• **Unit tests**: developers test small pieces of code.",
"• **Integration / API tests**: components and systems work together.",
"• **System / end-to-end tests**: the whole solution works through realistic scenarios.",
"• **Non-functional tests**: performance, security, accessibility.",
"• **UAT**: business users confirm the solution supports their work and achieves the intended outcomes.",
"The **test pyramid** (Mike Cohn, explained by Martin Fowler): many fast, cheap tests at the bottom (unit), fewer at the top (end-to-end UI). Teams relying mostly on slow manual end-to-end testing are fragile.",
"BAs contribute across levels: acceptance criteria and examples (feeding automated acceptance tests), business rule tests (decision tables), end-to-end scenarios, and UAT. They also help testers understand risk: what would hurt the business most if it failed?"],
check:{q:"What's the main purpose of UAT?",o:["Find every defect","Confirm business users can operate the solution and achieve the intended outcomes","Test code quality","Replace system testing"],a:1,why:"UAT is about business fitness, not finding all defects.",hint:"Business confidence."}},
{h:"Risk-based testing and UAT planning",body:[
"You can't test everything. **Risk-based testing** prioritises by likelihood of failure × impact of failure:",
"• High impact: money, regulatory obligations, customer harm, data loss, high-volume journeys.",
"• High likelihood: new or complex rules, integrations, migrated data, areas with defect history.",
"## UAT plan",
"• **Scope**: business processes and scenarios, not individual stories. 'A customer with two policies changes address and both update.'",
"• **Participants**: real users representing different roles, experience levels and sites. Release their time formally with their managers.",
"• **Environment and data**: production-like, with realistic (anonymised or synthetic) data, including migrated data where relevant.",
"• **Entry criteria**: system testing complete, no open critical defects, environment ready, users trained.",
"• **Exit criteria**: agreed scenarios executed; no open critical or high defects (or accepted with workarounds by the business owner); sign-off by named owners."],
check:{q:"Which UAT scenario is best?",o:["Test story 431","A customer with two policies changes their address and both policies and the next letter reflect it","Check the save button works","Test all fields"],a:1,why:"Business scenarios across processes test whether users can actually work.",hint:"How would the business use it?"}},
{h:"Defect triage and go/no-go",body:[
"## Triage",
"Run daily triage with the PO, test lead, developers and business representatives. For each defect:",
"• **Is it a defect or a change?** If behaviour matches agreed requirements but users want something different, it's a change request. Route it through change control, not the defect log.",
"• **Severity** (impact on the business) vs **priority** (urgency to fix). A cosmetic typo on the payment confirmation page might be low severity but high priority for brand reasons.",
"• **Workarounds**: can the business operate safely with a documented workaround?",
"## Go/no-go recommendation",
"Present: scenarios passed against plan, open defects by severity with workarounds and owners, residual risks, operational readiness (training, support, comms), and a clear recommendation. The business owner decides; you advise with evidence.",
"Don't let UAT become a second requirements phase. Many 'defects' raised by users are new ideas. Capture them for the backlog."],
check:{q:"A user raises a 'defect': the report should include a new column. The agreed requirement didn't include it. What is it?",o:["A critical defect","A change request: route through change control or the backlog","A test failure","An environment issue"],a:1,why:"Behaviour matches the requirement; the request is new.",hint:"Does it match what was agreed?"}}
],
field:["Book UAT participants' time weeks in advance with their managers. Unreleased users test in spare minutes and miss things.","Daily triage in UAT is non-negotiable. Without it, defect logs become argument logs.","Track how many UAT 'defects' are really new requirements. A high number signals discovery gaps to fix next time."],
senior:"Write the **go/no-go recommendation** as a one-page decision paper: evidence against exit criteria, risks accepted and by whom, and the recommendation. Executives sign off decisions they understand.",
res:[["Martin Fowler: The practical test pyramid","https://martinfowler.com/articles/practical-test-pyramid.html","Test levels and balance"],["ISTQB: Glossary","https://glossary.istqb.org/","Standard testing terminology"],["Ministry of Testing","https://www.ministryoftesting.com/","Community articles on testing practice"]],
scenario:{title:"UAT week two",setup:"UAT for a new claims system. Week two of three. 140 defects raised: 4 critical, 22 high. Users say the system is 'unusable'. The go-live date is in 3 weeks. The sponsor asks for your view.",
steps:[
{prompt:"What's your first step?",opts:[
{t:"Triage all 140: classify defects vs change requests, severity and workarounds, and find the themes behind 'unusable'",s:2,fb:"You need facts before forming a view."},
{t:"Recommend delaying go-live",s:0,fb:"Premature without analysis."},
{t:"Tell users to focus on critical issues only",s:1,fb:"Focus helps, but you still need to understand the whole picture."}]},
{prompt:"Triage shows 55 are change requests, 3 critical defects are in payments, and 'unusable' comes from slow screens under load. What do you recommend?",opts:[
{t:"Fix the payment defects and performance as go-live blockers, move change requests to the backlog with the PO, and re-baseline the go/no-go with evidence",s:2,fb:"Separating defects from changes and focusing on true blockers gives a credible path."},
{t:"Fix everything before go-live",s:0,fb:"Change requests would never end."},
{t:"Go live and fix later",s:0,fb:"Payment defects and performance are not acceptable at go-live."}]},
{prompt:"Users are frustrated their changes aren't being done. How do you handle it?",opts:[
{t:"Show them where each request sits on the backlog, explain the go-live criteria, and commit to reviewing the top items for an early post-launch release",s:2,fb:"Transparency keeps users engaged without derailing go-live."},
{t:"Tell them it's out of scope",s:0,fb:"Correct but alienating."},
{t:"Add a few to keep them happy",s:0,fb:"Scope creep at the worst possible time."}]}
],
debrief:"Triage separated defects from changes, focused effort on genuine blockers, and kept users engaged. The go/no-go becomes an evidence-based decision."},
quiz:[
{q:"The test pyramid recommends…",o:["Mostly manual UI tests","Many fast low-level tests and fewer end-to-end tests","Only UAT","Equal numbers at each level"],a:1,why:"Fast feedback at the base."},
{q:"Risk-based testing prioritises by…",o:["Alphabetical order","Likelihood × impact of failure","Developer preference","Number of fields"],a:1,why:"Test where failure would hurt most."},
{q:"Severity vs priority: severity is…",o:["How quickly to fix","The impact on the business or system","Who raised it","The test level"],a:1,why:"Priority is urgency."},
{q:"UAT exit criteria should be…",o:["Decided after UAT","Agreed in advance with named sign-off owners","Optional","Set by developers"],a:1,why:"Prevents moving goalposts."},
{q:"A UAT scenario should be based on…",o:["Individual stories","End-to-end business processes","Database tables","Screens"],a:1,why:"Users test how they'll actually work."}
],
task:{brief:"Write a UAT plan for a release you know: risk assessment (top 8 risks by likelihood × impact), 10 business scenarios, participants by role, environment and data needs, entry and exit criteria, triage process, and a go/no-go recommendation template.",rubric:["Risks scored and drive scenario priority","Scenarios are end-to-end business processes","Participants represent real roles and sites","Entry/exit criteria specific","Triage distinguishes defects from changes"]},
iq:{q:"How have you led UAT? What do you do when users raise lots of issues close to go-live?",look:["Planned UAT with scenarios and criteria","Daily triage; defects vs change requests","Focus on genuine blockers and workarounds","Evidence-based go/no-go recommendation"],trap:"Treating every user comment as a defect, or a story of rubber-stamping UAT."}
},
{d:26,t:"Change management and adoption",min:75,
why:"A system that people don't adopt delivers no benefits. Senior BAs analyse the people side of change: who's affected, how, and what they need to succeed. They don't hand it all to 'the change team'.",
brief:["Benefits come from people doing things differently, not from systems going live.","You'll learn change impact assessment, ADKAR, and readiness measurement.","Then how BAs build training, communications and support requirements.","And hypercare: the critical weeks after go-live."],
sections:[
{h:"Change impact assessment",body:[
"For each affected group, analyse what changes:",
"• **Process**: what they do differently.",
"• **Systems and tools**: new screens, retired tools.",
"• **Roles and responsibilities**: new tasks, removed tasks, changed decision rights.",
"• **Skills**: what they need to learn.",
"• **Behaviours and culture**: e.g. from 'check everything' to 'trust the system for low-risk cases'.",
"• **Performance measures**: targets that need to change (Day 6's operations director!).",
"• **Volume and timing**: how many people, when, and during what else (peak periods, other changes).",
"Rate the **degree of impact** (low/medium/high) per group. High-impact groups need more support, earlier involvement and champions. Also note **change saturation**: a team going through three changes at once will struggle with a fourth."],
check:{q:"Which is most often missed in change impact assessments?",o:["New screens","Performance targets and measures that must change","Training","Communications"],a:1,why:"If targets don't change, people are measured on old behaviours and resist the new.",hint:"What are people rewarded for?"}},
{h:"ADKAR and readiness",body:[
"**Prosci's ADKAR** model describes individual change as five building blocks, in order:",
"• **Awareness** of the need to change.",
"• **Desire** to participate and support the change.",
"• **Knowledge** of how to change.",
"• **Ability** to implement the required skills and behaviours.",
"• **Reinforcement** to sustain the change.",
"The model's practical value: diagnose where people are stuck. Training (Knowledge) won't help someone with no Desire. Communications (Awareness) won't help someone who lacks Ability because the system is too slow.",
"## Measuring readiness",
"• Readiness surveys by group (awareness, understanding, confidence).",
"• Training completion and competence checks (not just attendance).",
"• Champions' feedback.",
"• Operational readiness: support staffed, procedures updated, access provisioned."],
check:{q:"Staff understand why the change is happening and are trained, but still use the old spreadsheet. ADKAR suggests checking…",o:["Awareness","Ability and Reinforcement: can they actually do it, and is the new way reinforced?","Knowledge only","Nothing"],a:1,why:"Training doesn't equal ability, and without reinforcement, old habits return.",hint:"What comes after Knowledge?"}},
{h:"Hypercare and sustainment",body:[
"**Hypercare** is the period after go-live with heightened support (often 2–6 weeks):",
"• Floor-walkers or virtual support for quick help.",
"• Daily stand-ups reviewing issues, incidents and adoption metrics.",
"• Fast-track fixes for issues blocking work.",
"• Clear exit criteria (incident levels back to normal, adoption targets met, support handed to business-as-usual).",
"## Adoption metrics",
"• Usage: % of transactions through the new process; logins by group.",
"• Workarounds: are old tools still in use?",
"• Quality: errors, rework, calls to the help desk.",
"• Outcome metrics: the benefits measures from the business case.",
"BAs often own or contribute to these measures because they connect requirements to outcomes. Low adoption in one team is a requirements signal: maybe their process genuinely differs."],
check:{q:"One site's adoption is 30% vs 90% elsewhere. What's the best first step?",o:["Mandate use","Investigate: observe and talk to users. Their process or constraints may genuinely differ","Retrain everyone","Ignore it"],a:1,why:"Low adoption is often a requirements or context signal, not just resistance.",hint:"Treat it as information."}}
],
field:["Change champions from the affected teams are worth more than any communications campaign.","Never go live in the same week as a reorganisation or a peak period.","Adjust targets during transition or people will choose the old way to protect their numbers."],
senior:"Include **business readiness criteria** in go/no-go alongside technical criteria: training competence, procedures updated, support ready, targets adjusted. A technically ready system with an unready business is not ready.",
res:[["Prosci: The ADKAR model","https://www.prosci.com/methodology/adkar","Awareness, Desire, Knowledge, Ability, Reinforcement"],["Kotter: The 8 steps for leading change","https://www.kotterinc.com/methodology/8-steps/","Organisational change leadership"],["GOV.UK: Benefits management guide","https://www.gov.uk/government/publications/guide-for-effective-benefits-management-in-major-projects","Linking change to realised benefits"]],
scenario:{title:"The adoption dip",setup:"A new case management system went live 3 weeks ago for 400 staff across 5 sites. Usage is 85% at four sites but 35% at the largest site. Staff there keep a shared spreadsheet. The site manager says 'they just don't like change'.",
steps:[
{prompt:"What do you do?",opts:[
{t:"Visit the site, observe how cases are handled, and talk to staff about specific cases they use the spreadsheet for",s:2,fb:"Treat low adoption as information to investigate."},
{t:"Ask the site manager to mandate the system",s:0,fb:"Forces compliance without understanding the cause."},
{t:"Run refresher training",s:1,fb:"Might help, but only if Knowledge is the gap."}]},
{prompt:"You find the largest site handles complex commercial cases needing multi-party tracking the system doesn't support. What's this?",opts:[
{t:"A requirements gap for this segment: raise it, design an interim workaround that's controlled, and prioritise a fix",s:2,fb:"Their resistance was rational. The system doesn't support their work."},
{t:"Resistance to change",s:0,fb:"It's a genuine gap."},
{t:"Out of scope",s:0,fb:"It affects the largest site and the benefits case."}]},
{prompt:"How do you prevent this next time?",opts:[
{t:"Include each site's case mix in discovery and impact assessment, involve champions from every site, and add site-level adoption to go/no-go and hypercare metrics",s:2,fb:"You turned a lesson into a process improvement."},
{t:"Train harder",s:0,fb:"Training doesn't fix missing capability."},
{t:"Nothing; it's fixed",s:0,fb:"Misses the systemic lesson."}]}
],
debrief:"Low adoption turned out to be a rational response to a requirements gap. Investigating, not mandating, found the real fix, and the lesson improved future discovery."},
quiz:[
{q:"ADKAR stands for…",o:["Analyse, Design, Knowledge, Action, Review","Awareness, Desire, Knowledge, Ability, Reinforcement","Agile, Delivery, Kanban, Adoption, Release","Assess, Decide, Know, Act, Report"],a:1,why:"Prosci's individual change model."},
{q:"Change saturation means…",o:["Too much training","Groups going through too many changes at once to absorb another","Too many stakeholders","Full adoption"],a:1,why:"Capacity for change is limited."},
{q:"Hypercare is…",o:["Extra testing before go-live","Heightened support after go-live with exit criteria","A health plan","Training"],a:1,why:"Typically 2–6 weeks."},
{q:"Business readiness criteria include…",o:["Server capacity","Training competence, procedures, support and adjusted targets","Code coverage","Test automation"],a:1,why:"The business must be ready, not just the system."},
{q:"Low adoption in one team often signals…",o:["Laziness only","A context or requirements difference worth investigating","Nothing","Bad managers"],a:1,why:"Treat it as information."}
],
task:{brief:"For a change you know, write a change impact assessment for 4 groups (process, systems, roles, skills, behaviours, measures, volume) with impact ratings, an ADKAR diagnosis for the highest-impact group, business readiness criteria, and hypercare exit criteria with adoption metrics.",rubric:["Impacts cover all dimensions including measures","Impact ratings justified","ADKAR diagnosis identifies the stuck point and actions","Readiness criteria measurable","Hypercare exit criteria and adoption metrics defined"]},
iq:{q:"How do you make sure a solution is adopted after go-live?",look:["Change impact analysis by group","Readiness measures and business readiness in go/no-go","Hypercare and adoption metrics","Treats low adoption as information"],trap:"'That's the change manager's job' or 'we did training'."}
},
{d:27,t:"Risk, RAID and rescuing troubled projects",min:80,
why:"Senior BAs are often brought into projects that are already in trouble. You need to spot risks early, run a credible RAID, and know how to diagnose and help recover a struggling programme.",
brief:["Risk management is not filling in a log. It's changing decisions based on what might happen.","You'll learn RAID, risk responses, and the pre-mortem.","Then the warning signs of a project in trouble and how BAs help recover it.","This is where seniors get noticed."],
sections:[
{h:"RAID done properly",body:[
"**RAID**: Risks, Assumptions, Issues, Dependencies.",
"• **Risk**: an uncertain event that would affect objectives if it happened. Written as cause → event → effect: 'Because the vendor team is new to our domain (cause), they may misinterpret the claims rules (event), causing rework and a 4-week delay (effect).'",
"• **Assumption**: something believed true without proof. Each should have an owner and a date to validate it; invalid assumptions become risks or issues.",
"• **Issue**: something that's happening now and needs action.",
"• **Dependency**: something you need from outside the team, or others need from you, with a date.",
"Each risk gets likelihood, impact, an **owner** (the person best placed to manage it, not the PM by default), a **response** and a review date.",
"Risk responses: **avoid** (change the plan), **reduce** (lower likelihood or impact), **transfer** (insurance, contract), **accept** (consciously, with contingency). Opportunities (positive risks) can be **exploited** or **enhanced**."],
check:{q:"Which is a well-written risk?",o:["Vendor risk","The vendor might be bad","Because the vendor is new to our domain, they may misinterpret claims rules, causing rework and a 4-week delay","Delays"],a:2,why:"Cause, event and effect make it actionable.",hint:"Cause → event → effect."}},
{h:"Pre-mortems and BA-specific risks",body:[
"A **pre-mortem** (Gary Klein, HBR 2007): imagine it's a year from now and the project has failed. Each person writes down why, independently, then share. It legitimises raising concerns that people otherwise keep quiet about, and typically surfaces more risks than traditional risk workshops.",
"Risks BAs are well placed to spot:",
"• **Requirements risks**: unclear rules, unresolved conflicts, missing stakeholders, high volatility.",
"• **Data risks**: quality, migration complexity, ownership.",
"• **Integration risks**: unclear contracts, third parties, failure modes.",
"• **Adoption risks**: change saturation, unadjusted targets, rational resistance.",
"• **Benefit risks**: inflated or unowned benefits, unmeasurable outcomes.",
"Make your top risks part of every status report, with trend (improving, stable, worsening) and what you need from leaders."],
check:{q:"What makes a pre-mortem effective?",o:["It's run after the project fails","It makes it safe to voice concerns by imagining failure has already happened, with independent writing first","It replaces the risk log","Only the PM participates"],a:1,why:"Prospective hindsight and independent input surface hidden risks.",hint:"Imagine it already failed."}},
{h:"Rescuing a troubled project",body:[
"Warning signs: dates slipping repeatedly, scope growing, rising defect rates, status 'green' with nervous people, stakeholders disengaging, team turnover, decisions re-opened.",
"A senior BA's rescue approach:",
"• **Diagnose fast (1–2 weeks)**: interview key people one-to-one (what's really going on?), look at data (velocity, defect trends, requirements volatility, open decisions), and review the original objectives.",
"• **Re-establish the 'why'**: what outcome matters most? Often the original scope has drifted far from it.",
"• **Find the minimum valuable scope**: what's the smallest release that achieves the core outcome?",
"• **Fix the decision system**: clear decision rights, a decision log, fast escalation.",
"• **Reset honestly**: a credible re-plan with ranges, presented with the evidence.",
"• **Quick wins**: one visible, early improvement restores confidence.",
"Avoid blame. People on troubled projects are usually tired and defensive; they know more than anyone about what went wrong."],
check:{q:"You join a troubled project. What should come first?",o:["Rewrite all the requirements","A fast diagnosis: one-to-one interviews, data and original objectives","Replace the team","Announce a new date"],a:1,why:"You need to understand the real causes before acting.",hint:"Diagnose before you treat."}}
],
field:["When status is green but people look worried, ask them one-to-one 'What keeps you up at night on this project?'","Assumptions with no validation date are the most common source of late surprises.","On a rescue, the first win is usually reducing scope to what matters. It frees everyone."],
senior:"Report risk as **decisions needed**: 'Risk: vendor misinterpretation of rules, rising. Ask: approve 2 weeks of joint rules workshops with the vendor now (cost £15k) to avoid a likely 4-week delay later.'",
res:[["HBR: Performing a project premortem","https://hbr.org/2007/09/performing-a-project-premortem","Gary Klein's original article"],["Atlassian: Pre-mortem play","https://www.atlassian.com/team-playbook/plays/pre-mortem","A ready-made workshop format"],["APM: Risk management","https://www.apm.org.uk/resources/what-is-project-management/what-is-risk-management/","Project risk fundamentals"]],
scenario:{title:"The green project",setup:"You join a 14-month programme reported 'green' for months. In your first week: the test lead quietly says 40% of stories fail first-time testing, the sponsor has missed the last two steering meetings, and the vendor has replaced its lead developer.",
steps:[
{prompt:"What do you do in week one?",opts:[
{t:"Run one-to-one conversations with key people, gather data (defect rates, velocity, open decisions, scope change) and compare with the original objectives",s:2,fb:"A fast, evidence-based diagnosis."},
{t:"Raise the status to red immediately",s:1,fb:"Maybe right, but you need evidence to make it credible."},
{t:"Keep quiet; you're new",s:0,fb:"Your fresh view is your biggest asset."}]},
{prompt:"Data shows 60% of first-time failures trace to unclear business rules, and 30% of scope was added after the original case. What do you recommend?",opts:[
{t:"A pre-mortem with the core team, then propose a reset: refocus on the core outcome, cut added scope that doesn't serve it, and fix rules with Example Mapping",s:2,fb:"Diagnosis-led reset with a clear focus."},
{t:"Add more testers",s:0,fb:"Treats the symptom."},
{t:"Blame the vendor",s:0,fb:"The data points to rules clarity, which is shared."}]},
{prompt:"How do you present this to the disengaged sponsor?",opts:[
{t:"A one-to-one with evidence, a reset proposal with options and ranges, and specific decisions needed, before any steering meeting",s:2,fb:"Pre-wired, evidenced and decision-focused."},
{t:"Email a long report",s:0,fb:"Won't get read by a disengaged sponsor."},
{t:"Present it publicly at steering",s:0,fb:"Public surprise damages the sponsor relationship."}]}
],
debrief:"You diagnosed with evidence, used a pre-mortem to surface hidden risks, refocused on the core outcome, and engaged the sponsor privately with decisions."},
quiz:[
{q:"RAID stands for…",o:["Risks, Actions, Issues, Decisions","Risks, Assumptions, Issues, Dependencies","Requirements, Analysis, Implementation, Delivery","Review, Approve, Implement, Deploy"],a:1,why:"Some variants use Actions or Decisions; the standard is Assumptions and Dependencies."},
{q:"An issue differs from a risk because…",o:["It's bigger","It's happening now rather than uncertain","It's owned by IT","It's positive"],a:1,why:"Issues are current; risks are potential."},
{q:"Transferring a risk means…",o:["Ignoring it","Shifting its impact to a third party, e.g. by contract or insurance","Giving it to the PM","Deleting it"],a:1,why:"The risk still exists; someone else bears the impact."},
{q:"The pre-mortem was described by…",o:["Mike Cohn","Gary Klein","Eric Evans","Ken Schwaber"],a:1,why:"HBR, 2007."},
{q:"A key warning sign of a troubled project is…",o:["Green status with nervous people and rising defects","High attendance","Lots of documentation","A new office"],a:0,why:"Watermelon status: green outside, red inside."}
],
task:{brief:"For a project you know, write 8 risks in cause-event-effect format with owners and responses, 4 assumptions with validation dates, and 3 dependencies. Then run (or simulate) a pre-mortem and add the new risks it surfaces.",rubric:["Risks in cause-event-effect format","Owners are those best placed to manage","Responses appropriate (avoid, reduce, transfer, accept)","Assumptions have validation dates","Pre-mortem adds non-obvious risks"]},
iq:{q:"Tell me about a time you joined or worked on a project that was in trouble. What did you do?",look:["Fast, evidence-based diagnosis","Refocused on outcomes and minimum valuable scope","Fixed decision-making or requirements causes","Honest reset with stakeholders and measurable recovery"],trap:"Blaming others, or a story where the BA just worked longer hours."}
}
]);
