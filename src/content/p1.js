window.AA_DAYS=(window.AA_DAYS||[]).concat([
{d:1,t:"The senior BA operating model",min:75,
why:"Senior BAs are paid for judgement: choosing which analysis is worth doing, framing the real problem, and steering decisions. Producing documents is the junior part of the job.",
brief:["A junior BA asks: what template do you want filled in?","A senior BA asks: what decision are we trying to make, and what do we need to know to make it well?","You own the analysis approach end to end: what to analyse, how deep, with whom, and when to stop.","Today you learn the operating model the rest of the programme builds on."],
sections:[
{h:"From task-taker to analysis owner",body:[
"BABOK v3 organises the work into six knowledge areas: **Planning and Monitoring**, **Elicitation and Collaboration**, **Requirements Life Cycle Management**, **Strategy Analysis**, **Requirements Analysis and Design Definition**, and **Solution Evaluation**. Juniors mostly live in elicitation and documentation. Seniors are expected to operate across all six, and especially at the two ends: strategy (is this the right thing?) and evaluation (did it work?).",
"The UK Government's DDaT framework is a useful public definition of seniority. A senior BA is expected to work on complex, high-risk problems with little supervision, choose and adapt techniques, influence senior stakeholders, and coach other analysts. A lead BA sets standards across teams.",
"## What changes in practice",
"• You are handed an ambiguous goal, not a task list. Turning it into a plan is your job.",
"• You decide the level of rigour. A regulatory change needs audit-grade traceability; a two-week internal pilot does not.",
"• You manage the analysis risk: the chance the team builds the wrong thing because a question went unasked.",
"• You are measured on outcomes (rework avoided, decisions made faster, value delivered), not artefacts produced."],
check:{q:"A sponsor asks you to 'write the requirements' for a new onboarding portal. What does a senior BA do first?",o:["Open the house BRD template and start filling sections","Clarify the outcome, the decision timeline and who decides, then propose an analysis approach","Book workshops with every department","Ask developers what they can build"],a:1,why:"Seniors frame the outcome and decision rights first, then choose techniques. Templates come after you know what the analysis must achieve.",hint:"Think about what the analysis is for."}},
{h:"Tailoring the approach to the problem",body:[
"There is no single right way to run analysis. Seniors read the situation and tailor. The main factors:",
"• **Uncertainty**: how well do we understand the problem and the solution? High uncertainty favours short discovery cycles, prototypes and incremental delivery.",
"• **Cost of change**: if changing course later is expensive (hardware, contracts, regulatory filings, data migrations), invest more up front.",
"• **Regulation and audit**: regulated work needs formal baselines, traceability and sign-off evidence, whatever the delivery method.",
"• **Stakeholder availability**: if the business can give you a dedicated product owner, lighter documentation works. If they can give you two hours a month, you must write more down.",
"• **Commercial model**: a fixed-price supplier contract forces precise, baselined requirements; an in-house product team doesn't.",
"## A useful lens: Cynefin",
"Dave Snowden's Cynefin framework sorts situations into **Clear** (best practice exists: follow it), **Complicated** (experts can analyse it: invest in analysis), **Complex** (cause and effect only visible in hindsight: run safe-to-fail experiments) and **Chaotic** (act first to stabilise). Many failed projects treated a complex problem as merely complicated and tried to specify their way out of uncertainty."],
check:{q:"Your team must replace a payments file format before a fixed regulatory date, with a third-party supplier on a fixed-price contract. What level of analysis rigour fits?",o:["Lightweight stories and figure out details in sprints","High: baselined, traceable requirements with formal sign-off, because change is costly and audited","None: the supplier will handle it","Run experiments to learn what users want"],a:1,why:"Fixed date, regulation and a fixed-price contract all raise the cost of change and the need for evidence. That calls for formal, baselined requirements.",hint:"Look at cost of change, regulation and the commercial model."}},
{h:"Analysis exists to support decisions",body:[
"Every piece of analysis should help someone make a decision: whether to fund, which option, what to build first, whether to go live. If you can't name the decision and the decision-maker, question whether the analysis is needed.",
"• **Decision rights**: use a model such as DACI (Driver, Approver, Contributors, Informed) to agree who decides. The BA is usually the Driver or a Contributor, rarely the Approver.",
"• **Value of information**: stop analysing when more information would not change the decision. Analysis paralysis is a senior-level failure, not a junior one.",
"• **Decision log**: record the decision, the options considered, the rationale, who decided and when. Six months later this is what stops the same argument happening again.",
"A strong habit: open every engagement with three questions. What decision is coming? By when? Who makes it?"],
check:{q:"You've spent three weeks analysing four vendor options. Two are clearly ahead, and the remaining open question wouldn't change the ranking. What should you do?",o:["Keep analysing until every question is answered","Recommend the decision now and log the open question as a known risk","Ask for another month","Add two more vendors for completeness"],a:1,why:"Value of information: if more analysis won't change the decision, take the decision and record the residual risk.",hint:"Would the missing information change the choice?"}}
],
field:["The fastest way to look junior in a new role: arrive with a template and ask people to fill it in. Arrive with a hypothesis and ask people to break it.","When a project is in trouble, the root cause is very often that nobody agreed who owned a decision. Mapping decision rights early is cheap insurance.","Sponsors rarely remember your documents. They remember that you made a hard decision easy."],
senior:"Before any elicitation, write a one-page **analysis approach**: the outcome, the decisions it supports, the stakeholders and decision rights, the techniques you'll use and why, the level of rigour, and what you will deliberately not do. Share it with the sponsor and PM in week one.",
res:[["UK DDaT: Business analyst role levels","https://ddat-capability-framework.service.gov.uk/role/business-analyst","How government defines BA, senior BA and lead BA skills"],["The Cynefin framework","https://thecynefin.co/about-us/about-cynefin-framework/","Choosing an approach by situation type"],["DACI decision-making framework (Atlassian)","https://www.atlassian.com/team-playbook/plays/daci","Agree who drives, approves and contributes"]],
scenario:{title:"Week one at a lender",setup:"You join a mid-sized lender as senior BA on a mortgage application rebuild. There is a steering committee in three weeks. The sponsor (Head of Mortgages) wants 'a full requirements document'. The delivery team works in two-week sprints. Compliance has flagged a new affordability rule that must be live in five months.",
steps:[
{prompt:"Day one. Where do you put your first effort?",opts:[
{t:"Meet the sponsor to clarify outcomes, the steering decision and constraints, then draft an analysis approach",s:2,fb:"Right. You can't tailor the analysis until you know the outcome and what steering must decide."},
{t:"Start writing the requirements document so the sponsor sees progress",s:0,fb:"Writing before framing produces a long document that answers the wrong questions."},
{t:"Shadow mortgage advisers for a week to understand the current process",s:1,fb:"Useful soon, but without a framed outcome you won't know what to look for."}]},
{prompt:"The sponsor insists: 'I want the full document before steering.' The team lead says a big document will be out of date by sprint two. What do you propose?",opts:[
{t:"A short decision pack for steering (outcome, scope, options, risks) plus a living backlog, with the compliance rule fully specified and baselined",s:2,fb:"You meet the sponsor's real need (confidence at steering) and the team's need (just-in-time detail), and give the regulated part the rigour it needs."},
{t:"Do what the sponsor says; they're senior",s:0,fb:"Deference isn't analysis. A senior BA proposes a better route to what the sponsor actually needs."},
{t:"Side with the team and refuse to write documentation",s:0,fb:"That ignores a legitimate governance need and burns sponsor trust."}]},
{prompt:"At steering, two directors disagree about whether broker-submitted applications are in scope. Who decides?",opts:[
{t:"You decide, since you know the most",s:0,fb:"BAs facilitate decisions; they rarely own them. Deciding here would undermine you later."},
{t:"Frame the options with impact, and ask steering to confirm the Approver for scope decisions, then log the decision",s:2,fb:"You make the decision easy, clarify decision rights, and leave an audit trail."},
{t:"Park it until the next steering meeting",s:1,fb:"Sometimes necessary, but parking a scope decision for a month usually costs more than deciding with imperfect information."}]}
],
debrief:"Senior BAs lead with outcomes and decision rights, then tailor rigour: formal where regulation and cost of change demand it, lean everywhere else. You served the sponsor's underlying need rather than the literal request."},
quiz:[
{q:"Which BABOK knowledge area covers deciding the analysis approach, stakeholders and governance?",o:["Business Analysis Planning and Monitoring","Strategy Analysis","Solution Evaluation","Elicitation and Collaboration"],a:0,why:"Planning and Monitoring covers approach, stakeholder engagement, governance, information management and performance."},
{q:"In Cynefin, a problem where cause and effect are only clear in hindsight is…",o:["Clear","Complicated","Complex","Chaotic"],a:2,why:"Complex situations call for safe-to-fail experiments rather than heavy up-front specification."},
{q:"Which factor most strongly argues for heavier, baselined requirements?",o:["A co-located product team","High cost of change and a fixed-price supplier contract","An internal prototype","An engaged product owner"],a:1,why:"When changing course is expensive or contractual, precision up front pays for itself."},
{q:"'Value of information' tells you to…",o:["Gather all information before deciding","Stop analysing when more information wouldn't change the decision","Always run a survey","Document everything for audit"],a:1,why:"Analysis has a cost; its value is in changing decisions."},
{q:"In DACI, the BA is most often the…",o:["Approver","Driver or Contributor","Informed only","Sponsor"],a:1,why:"BAs usually drive the process or contribute analysis; the Approver is a business owner."}
],
task:{brief:"Write a one-page **analysis approach** for the lender scenario above: outcome, decisions it supports and when, decision rights, stakeholders, techniques and why, rigour by area (where you'll be formal vs lightweight), and what you'll deliberately not do.",rubric:["States the outcome measurably, not as a solution","Names the upcoming decisions, dates and approvers","Different rigour for the regulatory rule vs the rest, with reasons","Techniques matched to stakeholders and uncertainty","An explicit 'not doing' list"]},
iq:{q:"Walk me through how you'd approach the first 30 days on a new, ambiguous programme.",look:["Starts with outcomes and decision rights before techniques","Tailors rigour to risk, regulation and uncertainty","Names early tangible outputs (approach, stakeholder map, problem statement) and who sees them","Mentions building relationships and finding what's been tried before"],trap:"Listing activities ('I'd gather requirements, write a BRD') with no framing, prioritisation or link to decisions."}
},
{d:2,t:"Framing problems and discovery",min:80,
why:"Most failed projects solved the wrong problem well. A senior BA's highest-leverage hour is the one spent turning 'we need X' into a sharp, evidenced problem and a testable outcome.",
brief:["Stakeholders arrive with solutions: 'we need a chatbot', 'we need a new CRM'.","Your job is to find the problem underneath, prove it with evidence, and frame an outcome you can measure.","Then you map assumptions and test the riskiest ones before anyone builds anything.","This is discovery, and it's where seniors earn their keep."],
sections:[
{h:"Problems, outcomes and outputs",body:[
"An **output** is a thing we deliver (a portal, a report). An **outcome** is a change in behaviour or result (customers complete applications without calling us). An **impact** is the business result (lower cost to serve, higher conversion). Seniors anchor work in outcomes and trace them to impact.",
"A good problem statement has four parts: **who** is affected, **what** the problem is (observable, not a missing solution), the **evidence** and scale, and **why it matters now**.",
"• Weak: 'We need a chatbot for customer service.'",
"• Strong: 'Retail customers can't find claim status online, so 38% of the 41,000 monthly contact-centre calls are status chases, costing about £190k a month and pulling CSAT down 9 points since the policy-system migration.'",
"The strong version opens up many solutions (proactive SMS updates, a status page, fixing the data feed) and makes success measurable."],
check:{q:"Which is an outcome rather than an output?",o:["A new claims status page","An API to the policy system","Status-chase calls fall from 38% to under 15% of contacts","A chatbot"],a:2,why:"Outcomes describe a measurable change in behaviour or results. The others are things we'd build.",hint:"Which one describes a change, not a thing?"}},
{h:"Getting under the request",body:[
"Techniques to move from a solution to the need behind it:",
"• **Five Whys / laddering**: ask why the solution is wanted until you reach a goal. Stop at something you can act on, and watch for single-cause bias: real problems often have several causes.",
"• **Jobs to be done**: 'When [situation], I want to [motivation], so I can [expected outcome].' It keeps the focus on the customer's progress, not your feature.",
"• **Evidence before opinion**: pull the data (volumes, contact reasons, drop-off funnels, complaint themes) before running workshops. Data reframes conversations dominated by the loudest voice.",
"• **Who has the problem?** The person asking is often not the person suffering. A director wants a dashboard; the analyst spending two days a month building it by hand is the one with the problem.",
"A useful script: 'If we delivered exactly that, what would be different for you in three months? How would we know?'"],
check:{q:"A director says 'we need a real-time dashboard'. Which question best uncovers the need?",o:["Which charting tool do you prefer?","What decision would you make differently if you had this data in real time, and how often?","Can we start with a prototype?","Who else wants a dashboard?"],a:1,why:"Tying the request to a decision exposes whether real-time matters, and what outcome it serves.",hint:"Connect the request to a decision or outcome."}},
{h:"Assumptions and the riskiest bet",body:[
"Every proposal rests on assumptions. Seniors make them explicit and test the dangerous ones first.",
"• **Desirability**: will people want and use it?",
"• **Viability**: does it work for the business (cost, revenue, regulation)?",
"• **Feasibility**: can we build and run it?",
"**Assumption mapping**: plot each assumption by importance (if it's wrong, the idea fails) against evidence (how much proof we have). Important assumptions with little evidence are your riskiest bets. Test those first, cheaply: a data pull, a fake-door test, five customer interviews, a clickable prototype, a spike.",
"**Opportunity solution trees** (Teresa Torres) connect one outcome to the customer opportunities (needs, pain points) under it, then to candidate solutions, then to the experiments that test them. They stop teams from jumping from outcome straight to their favourite feature."],
check:{q:"Which assumption should you test first?",o:["Low importance, little evidence","High importance, strong evidence","High importance, little evidence","Low importance, strong evidence"],a:2,why:"If it's critical and unproven, it's your riskiest bet. Test it before investing.",hint:"Which one would sink the idea and is least proven?"}}
],
field:["Ask for the data before the workshop. One contact-reason report has ended more circular debates than any facilitation technique.","Executives often name a solution because it's what a competitor launched. Respect it, then ask what result they hope it will produce.","If you can't write the problem statement in four sentences, you don't understand it yet. That is useful information."],
senior:"Present problems with a **cost of doing nothing**: what this problem costs per month if we change nothing. It turns a discussion of features into a discussion of value and urgency.",
res:[["Opportunity Solution Trees (Product Talk)","https://www.producttalk.org/opportunity-solution-tree/","Linking outcomes to opportunities, solutions and experiments"],["GOV.UK Service Manual: How the discovery phase works","https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works","What a real discovery phase covers and produces"],["NN/g: User interviews","https://www.nngroup.com/articles/user-interviews/","Interviewing for needs, not opinions"]],
scenario:{title:"'We need a chatbot'",setup:"The COO of an insurer has told the CIO to 'get a chatbot live by Q3 like our competitors'. You're asked to 'gather chatbot requirements'. Contact-centre volumes are up 22% since a policy-system migration six months ago.",
steps:[
{prompt:"What's your first move?",opts:[
{t:"Pull contact-reason data and call recordings to see why customers are calling, and meet the COO to understand the result they want",s:2,fb:"Evidence plus outcome. The 22% rise after a migration is a big clue that the problem may be data or process, not channel."},
{t:"Research chatbot vendors so you can recommend one quickly",s:0,fb:"You'd be optimising a solution nobody has validated."},
{t:"Run a workshop with the contact centre to list chatbot features",s:1,fb:"Engaging the right people, but on the wrong question."}]},
{prompt:"The data shows 38% of calls are claim-status chases, mostly because status updates stopped after the migration. What do you take back to the COO?",opts:[
{t:"A problem statement with cost, the root cause, and options ranked by cost and speed: fix the status feed, proactive SMS, status page, chatbot",s:2,fb:"You reframed the request around evidence and gave the COO a better decision, including the chatbot as one option."},
{t:"Tell the COO a chatbot is the wrong idea",s:0,fb:"Correct instinct, poor delivery. Lead with evidence and options, not a verdict."},
{t:"Build the chatbot but make it answer status questions",s:1,fb:"Might help, but it automates a broken process. Fixing the feed is cheaper and solves more."}]},
{prompt:"The COO likes proactive SMS but worries customers won't trust texts from an insurer. How do you proceed?",opts:[
{t:"Treat it as a high-importance, low-evidence assumption and test it cheaply: a two-week pilot on one claim type, measuring opt-outs and repeat calls",s:2,fb:"That's assumption testing. You've turned an opinion into an experiment with a clear measure."},
{t:"Reassure the COO that customers like SMS",s:0,fb:"An opinion against an opinion. Evidence settles it."},
{t:"Survey 2,000 customers about SMS preferences",s:1,fb:"Useful, but what people say and what they do often differ. A pilot gives behavioural evidence."}]}
],
debrief:"You moved from a solution to an evidenced problem with a cost, gave the executive better options, and turned the riskiest assumption into a cheap experiment. That's discovery done at senior level."},
quiz:[
{q:"Which is the strongest problem statement?",o:["We need a new CRM","Customer data is bad","Advisers re-key the same customer data into 3 systems, adding 12 minutes per application and causing 1 in 9 applications to fail checks","Our competitors have a better CRM"],a:2,why:"It names who, what, evidence and scale without assuming a solution."},
{q:"In assumption mapping, viability asks…",o:["Will customers want it?","Can we build it?","Does it work for the business (cost, revenue, regulation)?","Is it accessible?"],a:2,why:"Desirability = want it, viability = business works, feasibility = can build it."},
{q:"An opportunity solution tree connects…",o:["Outcome → opportunities → solutions → experiments","Epics → stories → tasks","Risks → issues → actions","Stakeholders → RACI → comms"],a:0,why:"It keeps solutions tied to customer needs and a measurable outcome."},
{q:"The main risk with Five Whys is…",o:["It takes too long","It can force a single causal chain when there are several causes","It needs software","It only works in manufacturing"],a:1,why:"Real problems often have multiple causes; use a fishbone or data to check."},
{q:"'Cost of doing nothing' is useful because it…",o:["Proves the solution works","Turns a feature debate into a value and urgency debate","Replaces the business case","Removes the need for options"],a:1,why:"It shows what the problem costs while we wait, which drives priority."}
],
task:{brief:"Pick a real problem from your own experience (or the insurer scenario). Write: a four-part problem statement with numbers, the outcome and how you'd measure it, five assumptions classified as desirability/viability/feasibility, and the riskiest one with a cheap test.",rubric:["Problem statement names who, what, evidence/scale, why now, with no solution","Outcome is measurable with a baseline and target","Assumptions are classified correctly","Riskiest assumption chosen by importance and lack of evidence","Test is cheap, fast and has a clear success measure"]},
iq:{q:"Tell me about a time a stakeholder came to you with a solution and you discovered the real problem was something else.",look:["Shows curiosity and respect for the stakeholder, not 'they were wrong'","Uses evidence (data, observation) to reframe","Presents options and lets the business decide","Quantified outcome of the reframing"],trap:"A story where the BA simply built what was asked, or 'proved them wrong' without bringing them along."}
},
{d:3,t:"Business cases, options and value",min:85,
why:"Senior BAs shape investment decisions. You'll be asked to build or challenge business cases, and to spot inflated benefits before they become a credibility problem.",
brief:["A business case answers one question: is this worth doing, and which way?","It compares options, always including doing nothing, on costs, benefits, risks and timing.","You need enough finance to speak the language: NPV, payback, ROI, cashable versus non-cashable.","And the judgement to challenge numbers that are too good to be true."],
sections:[
{h:"Structuring the case",body:[
"The UK Treasury's **Five Case Model** (Green Book) is a widely used structure, even outside government:",
"• **Strategic case**: why change? Fit with strategy, the problem and objectives.",
"• **Economic case**: which option gives best value? Options appraisal including do-nothing and do-minimum.",
"• **Commercial case**: can we procure or build it on sensible terms?",
"• **Financial case**: is it affordable, and when does money move?",
"• **Management case**: can we deliver it (governance, plan, risks, benefits management)?",
"Always include **do nothing** (the baseline, which often gets worse over time) and **do minimum** (the cheapest credible fix). A surprising number of programmes would have chosen do-minimum if it had been costed honestly."],
check:{q:"Why include a 'do minimum' option?",o:["Regulators require exactly three options","It's often the cheapest credible fix and tests whether the bigger investment is justified","To make the preferred option look better","Because 'do nothing' is never allowed"],a:1,why:"Do-minimum is a genuine alternative. If the big option can't beat it clearly, it shouldn't proceed.",hint:"Think about what makes a fair comparison."}},
{h:"The numbers you must speak",body:[
"• **Payback period**: how long until cumulative benefits exceed cumulative costs. Simple and popular with executives.",
"• **ROI**: (total benefit − total cost) ÷ total cost. Easy to inflate by ignoring running costs.",
"• **NPV (net present value)**: future cash flows discounted to today's value. £100k in year 3 is worth less than £100k now. A positive NPV at the organisation's discount rate means the investment creates value.",
"• **Cashable vs non-cashable**: cashable benefits reduce actual spend (a contract cancelled, roles not backfilled). Non-cashable benefits free up time or capacity that isn't removed from the budget. Treating 'saves 2,000 hours' as cash is the most common inflation.",
"• **Dis-benefits**: negative consequences someone experiences (more work for a team, loss of a feature). Honest cases list them.",
"• **Sensitivity**: show what happens if adoption is 50% of forecast, or costs overrun by 30%. Decision-makers trust cases that show their weak spots."],
check:{q:"A case claims £400k savings from 'releasing 10,000 staff hours'. No roles or contracts change. What is this?",o:["A cashable saving","A non-cashable benefit presented as cash","A dis-benefit","NPV"],a:1,why:"Time released without removing cost from the budget is non-cashable. Presenting it as cash inflates the case.",hint:"Does any actual spend go down?"}},
{h:"Challenging benefits without making enemies",body:[
"Sponsors are rarely dishonest; they're optimistic. Your job is to make the case robust enough to survive scrutiny.",
"• Ask for the **baseline**: what's the measured value today, and from what source?",
"• Ask for the **mechanism**: how exactly does the feature cause the benefit? If the chain has five links, every link needs evidence.",
"• Ask who **owns** each benefit and has agreed to be measured on it. Unowned benefits are rarely realised.",
"• Ask **when** benefits start: there's usually a ramp-up after go-live. Cases that show full benefits in month one are wrong.",
"• Offer to present ranges (low/expected/high) rather than single numbers.",
"Phrase it as protecting the sponsor: 'Finance will test this number. Let's make sure it holds.'"],
check:{q:"Which question best tests a benefit claim?",o:["Is this the biggest benefit?","What's the measured baseline today, what mechanism changes it, and who owns the target?","Can we round it up?","Did the vendor confirm it?"],a:1,why:"Baseline, mechanism and owner are the three tests a benefit must pass to be credible.",hint:"What makes a benefit believable and realisable?"}}
],
field:["Vendors' ROI calculators assume best-case adoption. Rebuild the numbers from your own baseline.","When a business case is approved, copy the benefits table into your requirements traceability. Every Must-have should point to a benefit.","Running costs (licences, support, hosting) are the most commonly under-counted cost. Ask for five years, not one."],
senior:"Build the case so it can be **re-run**: one sheet of assumptions (volumes, rates, adoption curve, costs) driving all calculations. When someone challenges a number, you change one cell and show the effect live. That's what credibility looks like in a steering meeting.",
res:[["HM Treasury Green Book (Five Case Model)","https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government","The standard UK approach to appraisal"],["Investopedia: Net present value","https://www.investopedia.com/terms/n/npv.asp","NPV with worked examples"],["UK guide to effective benefits management","https://www.gov.uk/government/publications/guide-for-effective-benefits-management-in-major-projects","Benefit owners, profiles and realisation"]],
scenario:{title:"The case that looks too good",setup:"A sponsor's draft business case for a new claims platform shows a 9-month payback: £1.2m build, £2.1m annual 'savings', mostly from 'adjuster time released' and a vendor's 30% faster processing claim. Steering approves in two weeks.",
steps:[
{prompt:"How do you open the conversation with the sponsor?",opts:[
{t:"'Finance will stress-test this. Can we strengthen it together so it survives?' Then ask for baselines and benefit owners",s:2,fb:"You position yourself as protecting the sponsor, which makes the challenge welcome."},
{t:"Email the CFO that the numbers look inflated",s:0,fb:"Going around the sponsor destroys trust and you'd be guessing without evidence."},
{t:"Say nothing; it's the sponsor's case",s:0,fb:"A senior BA who lets a weak case through shares the blame when benefits don't arrive."}]},
{prompt:"You find adjuster time released won't reduce headcount; adjusters will handle more complex claims instead. How should the case show it?",opts:[
{t:"Reclassify it as non-cashable capacity, and quantify what the capacity buys (backlog cleared, faster settlement) as a separate benefit",s:2,fb:"Honest classification, with the real value still visible. That's what finance trusts."},
{t:"Remove it entirely",s:1,fb:"Too harsh: released capacity has real value. It just isn't cash."},
{t:"Keep it as cash; everyone does",s:0,fb:"This is exactly the inflation that sinks credibility later."}]},
{prompt:"The revised payback is 26 months. The sponsor is worried steering will reject it. What do you add?",opts:[
{t:"A do-minimum option costed honestly, a sensitivity table, and a phased option that delivers the highest-value claim types first",s:2,fb:"Options and sensitivity let steering make a real choice. Phasing often recovers payback honestly."},
{t:"Cut the running costs to improve payback",s:0,fb:"Hiding costs is still inflation."},
{t:"Recommend abandoning the project",s:1,fb:"Possibly right, but premature. Give steering the options."}]}
],
debrief:"You protected the sponsor by making the case honest and robust: correct benefit classification, explicit options and sensitivity. A 26-month payback that survives scrutiny beats a 9-month one that collapses at the first finance question."},
quiz:[
{q:"Which Five Case Model case asks 'which option offers the best value?'",o:["Strategic","Economic","Commercial","Management"],a:1,why:"The economic case does the options appraisal."},
{q:"NPV discounts future cash flows because…",o:["Inflation is always zero","Money now is worth more than the same money later","Tax rules require it","Benefits are uncertain"],a:1,why:"The time value of money: future cash is worth less in today's terms."},
{q:"A dis-benefit is…",o:["A benefit that didn't happen","A negative consequence of the change that someone experiences","A cost","A risk"],a:1,why:"For example, extra work for a team or loss of a valued feature."},
{q:"Which is a cashable benefit?",o:["2,000 staff hours freed","Cancelling a £150k/year legacy licence","Better morale","Faster decisions"],a:1,why:"Real spend goes down."},
{q:"Sensitivity analysis shows…",o:["How the case changes if key assumptions are worse than expected","Stakeholder sentiment","Who owns benefits","The technical design"],a:0,why:"It shows decision-makers where the case is fragile."}
],
task:{brief:"Build a mini business case (tables are fine) for a change you know: 3 options including do-nothing and do-minimum; 5-year costs (build + running); benefits classified cashable / non-cashable / non-financial with baselines and owners; payback for each option; one sensitivity line (adoption at 50%).",rubric:["Do-nothing and do-minimum both costed","Running costs included for 5 years","Benefits classified honestly with baselines and owners","Payback shown per option","Sensitivity changes the recommendation or confirms it, with commentary"]},
iq:{q:"How have you contributed to a business case, and how did you make sure the benefits were realistic?",look:["Specific contribution (options, data, benefits modelling)","Tested baselines, mechanisms and ownership","Separated cashable from non-cashable","Followed benefits through after go-live"],trap:"'The PM did the business case' or vague claims of 'saving money' without numbers or method."}
},
{d:4,t:"Strategy analysis: current state to future state",min:80,
why:"At senior level you'll be asked to connect a change to the organisation's strategy, map what the business must be able to do, and plan the route from today to the target in safe steps.",
brief:["Strategy analysis answers: where are we, where must we be, and how do we get there?","Capability maps show what the business does, independent of org charts and systems.","Value streams show how value flows to a customer, end to end.","Transition states turn a big target into steps that each deliver value and reduce risk."],
sections:[
{h:"Capabilities: what the business must be able to do",body:[
"A **business capability** is an ability the organisation has or needs, named as a noun phrase: 'Claims Assessment', 'Customer Identity Verification', 'Pricing'. Capabilities are stable: org charts and systems change, but an insurer always needs to assess claims.",
"A **capability map** lays these out in levels (level 1: Claims Management; level 2: Claims Intake, Assessment, Settlement, Recovery). Seniors use it to:",
"• **Heat-map** capabilities by performance, cost or strategic importance, so investment goes where strategy needs it.",
"• Show which systems and teams support each capability, revealing duplication (three systems doing Customer Verification).",
"• Scope programmes in business language rather than system names.",
"A common mistake is naming capabilities after systems or departments ('SAP', 'Finance Team'). If the name would change in a reorganisation, it isn't a capability."],
check:{q:"Which is a well-named business capability?",o:["Salesforce","The Underwriting Team","Risk Assessment","Project Phoenix"],a:2,why:"Capabilities are stable abilities named as nouns, independent of systems, teams or projects.",hint:"Which would survive a reorganisation?"}},
{h:"Value streams and alignment to strategy",body:[
"A **value stream** shows the end-to-end stages that deliver value to a stakeholder, triggered by a request and ending with value received: e.g. 'Apply for mortgage': Enquire → Apply → Assess → Offer → Complete. Each stage is enabled by capabilities.",
"Connecting the two tells you which capabilities matter for which customer outcomes. If 'Assess' is the bottleneck in the mortgage value stream, the capabilities behind it are where investment pays back.",
"## Aligning to strategy",
"• **MOST** (Mission, Objectives, Strategy, Tactics) tests whether a proposed change supports a stated objective.",
"• **OKRs** (Objectives and Key Results) are common in product organisations. Link your initiative's outcome to a key result: 'KR: reduce time-to-offer from 18 to 7 days'.",
"• **Business Model Canvas** helps when the change affects how the organisation creates or captures value (new channels, customer segments, revenue streams).",
"• **SWOT / PESTLE** find external factors that become constraints and risks. Convert each finding into a requirement, constraint or risk on a list someone manages."],
check:{q:"A value stream is best described as…",o:["The org chart of a department","The end-to-end stages that deliver value to a stakeholder, from trigger to value received","A list of IT systems","A project plan"],a:1,why:"It's the customer-facing flow of value, with capabilities enabling each stage.",hint:"Think trigger to outcome for a customer."}},
{h:"Gap analysis and transition states",body:[
"With current and future state defined, **gap analysis** lists what must change across people, process, technology, data, policy and organisation. Senior BAs make sure non-technology gaps (roles, policies, skills, contracts) don't disappear.",
"Big-bang moves to a future state are risky. Define **transition states**: intermediate, stable positions that each deliver some value and can be paused at safely.",
"• Example: State 1 adds a digital application front end over the existing system. State 2 automates assessment for simple cases. State 3 replaces the core system.",
"• Each state needs its own benefits, risks and readiness criteria.",
"• The **strangler fig** pattern (Martin Fowler) is the technical equivalent: gradually route functions from the old system to the new until the old one can be switched off.",
"Seniors also identify **constraints** (budget, regulatory dates, contracts) and **dependencies** between transition states and other programmes."],
check:{q:"Why define transition states?",o:["To slow the project down","Each is a stable position that delivers value and reduces the risk of a big-bang change","To create more documentation","Because the future state is optional"],a:1,why:"They let you deliver value early and stop safely if priorities change.",hint:"Think about risk and value along the way."}}
],
field:["Capability maps win arguments in steering because they're in business language. Nobody argues with 'we have three ways of verifying a customer and they disagree 4% of the time'.","When two programmes claim the same budget, mapping both to capabilities often shows they're funding the same thing twice.","Transition states are what make a 3-year programme fundable. Each state must justify itself."],
senior:"When you present a future state, always show the **route**: transition states, what each delivers, and the decision point after each. Executives fund routes, not destinations.",
res:[["Business Model Canvas (Strategyzer)","https://www.strategyzer.com/library/the-business-model-canvas","Mapping how an organisation creates and captures value"],["Strangler Fig Application (Martin Fowler)","https://martinfowler.com/bliki/StranglerFigApplication.html","Incremental legacy replacement"],["What is an OKR? (What Matters)","https://www.whatmatters.com/faqs/okr-meaning-definition-example","Objectives and key results with examples"]],
scenario:{title:"Two banks, one customer",setup:"Your bank has acquired a smaller digital bank. The board wants 'one customer experience within 18 months'. Both banks have their own onboarding, identity checks, core banking and CRM. You're asked to shape the integration roadmap.",
steps:[
{prompt:"Where do you start?",opts:[
{t:"Build a capability map for both banks and heat-map overlap, performance and strategic importance",s:2,fb:"Capabilities give a neutral, business-language view that both sides can agree on before system debates start."},
{t:"Compare the two core banking systems feature by feature",s:1,fb:"Needed later, but jumping into systems first turns it into a technology turf war."},
{t:"Ask each bank's leaders which of their systems should win",s:0,fb:"That invites politics before evidence."}]},
{prompt:"The map shows the digital bank's identity verification is faster and cheaper; the parent bank's credit decisioning is stronger. The board wants a single target. What do you propose?",opts:[
{t:"A target where each capability uses the best current asset, with transition states: unify identity first (fast win), then credit decisioning, then core banking last",s:2,fb:"Best-of-both by capability, sequenced so early states deliver value and the riskiest move comes last."},
{t:"Move everything to the parent bank's systems in one go",s:0,fb:"Big-bang and loses the better asset."},
{t:"Keep both banks separate indefinitely",s:0,fb:"Fails the board's objective."}]},
{prompt:"A director asks why staff training and policy changes are on your gap list: 'This is an IT integration.' How do you respond?",opts:[
{t:"Show that merging identity checks changes fraud policy, staff roles and the regulator-approved procedure; without those, the new system can't legally go live",s:2,fb:"You make non-technical gaps concrete by tying them to go-live risk."},
{t:"Remove them to keep the scope simple",s:0,fb:"They'll reappear as go-live blockers."},
{t:"Agree, and hand them to HR",s:1,fb:"HR may own delivery, but they must stay in the integrated plan."}]}
],
debrief:"You used capabilities to depoliticise the integration, chose best-of-both by capability, sequenced transition states by value and risk, and kept people and policy gaps in scope."},
quiz:[
{q:"Capability maps are useful mainly because capabilities are…",o:["Tied to systems","Stable regardless of org or system changes","Owned by IT","Short-lived"],a:1,why:"Their stability makes them a common language across reorganisations and technology changes."},
{q:"In a value stream, what enables each stage?",o:["Projects","Capabilities","Risks","KPIs only"],a:1,why:"Capabilities enable value stream stages."},
{q:"The strangler fig pattern is…",o:["A big-bang cutover","Gradually routing functions from old to new until the old system can be retired","A negotiation tactic","A testing approach"],a:1,why:"Incremental replacement reduces risk."},
{q:"Which belongs in a gap analysis?",o:["Only technology gaps","People, process, technology, data, policy and organisation gaps","Only budget","Only requirements"],a:1,why:"Non-technical gaps are the ones that get forgotten and block go-live."},
{q:"MOST is used to…",o:["Prioritise backlogs","Test whether a change supports the organisation's mission and objectives","Estimate effort","Model data"],a:1,why:"Mission, Objectives, Strategy, Tactics: top-down alignment."}
],
task:{brief:"For an organisation you know (or the bank merger), draft: a 2-level capability map for one area (at least 4 level-1 and 10 level-2 capabilities), a heat-map rating of 5 of them, one value stream with 5 stages mapped to capabilities, and three transition states with the value each delivers.",rubric:["Capabilities are nouns, not systems or teams","Heat-map criteria stated (performance, cost, importance)","Value stream runs trigger to value received","Transition states each deliver value and are stable","Non-technical gaps included"]},
iq:{q:"How do you connect a project's requirements to the organisation's strategy?",look:["Traces requirements up to objectives or key results","Uses a technique (capabilities, value streams, MOST, OKRs) naturally","Uses strategy to say no to low-value requests","Example where this changed a decision"],trap:"Talking only about requirements documents with no link to strategy or outcomes."}
},
{d:5,t:"Planning, governance and information management",min:70,
why:"Seniors are trusted to plan their own analysis, estimate it credibly, report honestly, and set up how requirements are stored and governed so the team doesn't drown.",
brief:["Planning your analysis is a deliverable, not an afterthought.","You estimate analysis effort, agree governance, and decide where requirements live and how they change.","You track a few signals that tell you whether the analysis is healthy.","This is what makes PMs and sponsors trust you with the hard work."],
sections:[
{h:"The business analysis plan",body:[
"A BA plan can be one page or ten. It answers:",
"• **Approach**: predictive, adaptive or hybrid, and why.",
"• **Stakeholder engagement**: who you need, how often, in what format, and decision rights (DACI or RACI for analysis deliverables).",
"• **Deliverables**: what you'll produce, at what level of detail, reviewed and approved by whom.",
"• **Activities and timing**: aligned to the project plan's milestones and sprint cadence.",
"• **Governance**: how requirements are prioritised, changed and approved.",
"• **Information management**: where artefacts live, naming, versioning, access, retention.",
"• **Risks to the analysis**: SME availability, unknown legacy rules, data access, regulatory interpretation.",
"Agree it with the PM and sponsor. It's your contract for how analysis will happen."],
check:{q:"Which is a risk to the analysis specifically?",o:["Server costs rising","Key SMEs are only available two hours a month during year-end","The marketing budget is cut","A competitor launches first"],a:1,why:"SME availability directly threatens the quality and timing of analysis.",hint:"What could stop good analysis happening?"}},
{h:"Estimating analysis credibly",body:[
"PMs need estimates. Seniors give ranges with assumptions, not single numbers.",
"• **Decompose**: list deliverables and activities (e.g. 6 process areas × mapping, validation, rules extraction).",
"• **Use reference points**: 'Last programme, a medium process area took 3–5 days including two workshops and a review cycle.'",
"• **Account for elapsed time**: an SME review cycle can take a week of calendar time for an hour of their effort.",
"• **State assumptions**: 'Assumes SMEs available 4 hours/week, legacy rules documented for at least half the products.'",
"• **Re-estimate** as you learn and say so early. Surprising a PM late is worse than an honest revision.",
"In agile teams, analysis is often estimated as part of story refinement capacity. Make sure discovery and analysis work is visible on the board, not hidden."],
check:{q:"A PM asks how long the requirements will take. The strongest answer is…",o:["'About six weeks'","'Four to seven weeks, assuming SMEs at four hours a week and that half the product rules are documented. I'll re-estimate after the first two areas'","'It depends'","'As long as it takes'"],a:1,why:"A range, explicit assumptions and a re-estimation point make the estimate useful and honest.",hint:"Ranges plus assumptions."}},
{h:"Information management and analysis health",body:[
"Requirements sprawl kills projects: decisions in emails, rules in spreadsheets, stories in Jira, process maps on someone's laptop. Decide early:",
"• **System of record** for each artefact type (Jira for stories, Confluence for rules and models, a decision log page).",
"• **Identifiers and versioning**: stable IDs, version history, baselines where needed.",
"• **Access and confidentiality**: personal data in examples, commercially sensitive vendor information.",
"• **Traceability depth**: what links you'll maintain (objective → epic → story → test) and what you won't.",
"## Signals worth tracking",
"• **Requirements volatility**: % of baselined items changed per period. Rising volatility late in delivery means discovery was cut short.",
"• **Defect leakage from requirements**: defects caused by missing or wrong requirements found in test or live.",
"• **Ready backlog depth**: how many sprints of refined, ready work exist (aim for about 1–2).",
"• **Open questions age**: questions waiting on stakeholders for more than a week signal engagement problems."],
check:{q:"Your ready backlog has dropped to half a sprint, and 14 questions have been waiting on business SMEs for over a week. What does this signal?",o:["The team is moving fast","A stakeholder engagement problem that will soon block delivery","Too much documentation","Nothing important"],a:1,why:"Ageing questions plus a thin ready backlog predicts the team running out of work it can start.",hint:"What happens next sprint?"}}
],
field:["Put the decision log in the same place as the requirements. If people have to search email for why something was decided, it'll be re-decided.","Share your analysis metrics in the PM's status report. It turns 'the BA is slow' into 'the SMEs are unavailable', which is usually the truth.","An honest amber status two months early is worth more than a green that turns red overnight."],
senior:"Report analysis status with **evidence and an ask**: 'Amber: 14 questions waiting more than 7 days on Underwriting. Ask: a weekly 30-minute decision slot with the Head of Underwriting.' A status without an ask is just a complaint.",
res:[["GOV.UK Service Manual: Agile delivery","https://www.gov.uk/service-manual/agile-delivery","Phases, governance and team ways of working"],["Atlassian: Agile project management","https://www.atlassian.com/agile/project-management","Backlogs, estimation and workflows in practice"]],
scenario:{title:"The analysis that keeps slipping",setup:"Six weeks into a claims modernisation, the PM tells steering the BA work is 'behind'. You know why: Underwriting SMEs keep cancelling, decisions sit in email threads, and two teams keep re-opening agreed rules.",
steps:[
{prompt:"What do you bring to the next PM catch-up?",opts:[
{t:"Data: questions open by age and owner, cancelled sessions, and items re-opened after agreement, plus a specific ask",s:2,fb:"Evidence moves the conversation from blame to fixing the constraint."},
{t:"An apology and a promise to work weekends",s:0,fb:"It hides the real cause and won't fix it."},
{t:"A complaint about Underwriting",s:0,fb:"Without data and an ask, it sounds like an excuse."}]},
{prompt:"Agreed rules keep getting re-opened. What's the fix?",opts:[
{t:"A decision log in the team's shared space recording each decision, options, rationale, decider and date; agreed changes go through a lightweight change process",s:2,fb:"Visible decisions with rationale stop re-litigation and make changes deliberate."},
{t:"Ask people to stop re-opening things",s:0,fb:"Requests don't change behaviour; visible records do."},
{t:"Write everything into a 200-page BRD and baseline it",s:1,fb:"Baselining helps, but a giant document is the wrong tool for an agile team."}]},
{prompt:"Steering asks for a revised estimate. What do you give?",opts:[
{t:"A range with assumptions (SME time, decision turnaround) and what improves if the ask is met",s:2,fb:"Leaders can act on that: they can buy certainty by fixing the constraint."},
{t:"Your original estimate, unchanged",s:0,fb:"Pretending nothing changed erodes trust."},
{t:"A single new date",s:1,fb:"Better than nothing, but hides the assumptions they could influence."}]}
],
debrief:"You turned 'the BA is behind' into an evidenced constraint with a clear ask, set up a decision log to stop rework, and gave a re-estimate that leaders could act on."},
quiz:[
{q:"The best place to record why a decision was made is…",o:["Email","A decision log in the team's shared workspace, next to the requirements","Meeting minutes only","Your notebook"],a:1,why:"Visible, findable rationale prevents re-litigation."},
{q:"Requirements volatility measures…",o:["Story points completed","How much of the agreed requirement set changes per period","Defects in production","Stakeholder sentiment"],a:1,why:"Late volatility signals discovery was cut short."},
{q:"A healthy ready backlog is typically about…",o:["0 sprints","1–2 sprints of refined work","10 sprints","The whole product"],a:1,why:"Enough to keep the team flowing without detailed work going stale."},
{q:"Which belongs in a BA plan?",o:["The marketing calendar","Approach, stakeholder engagement, deliverables, governance, information management and analysis risks","Developer pay rates","Server specifications"],a:1,why:"Those are the components of planning the analysis."},
{q:"An estimate is most useful when it includes…",o:["A single exact date","A range, explicit assumptions and when it will be revisited","No assumptions","Only best case"],a:1,why:"Ranges and assumptions let others see and manage the uncertainty."}
],
task:{brief:"Write a one-page BA plan for a 4-month change you know (or the claims scenario): approach and why, stakeholder engagement table, deliverables with approvers, information management (where each artefact lives), 3 analysis risks with mitigations, and an estimate range with assumptions.",rubric:["Approach justified by uncertainty, regulation and team set-up","Engagement table with frequency and decision rights","Deliverables with level of detail and approvers","System of record defined per artefact","Estimate is a range with stated assumptions"]},
iq:{q:"How do you plan and estimate your analysis work, and what do you do when it starts slipping?",look:["Decomposes work and uses reference points","Gives ranges with assumptions","Tracks leading indicators (question age, ready backlog)","Escalates early with evidence and a specific ask"],trap:"'I just work harder' or blaming stakeholders without showing what was done about it."}
}
]);
