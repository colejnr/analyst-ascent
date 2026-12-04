window.AA_DAYS=(window.AA_DAYS||[]).concat([
{d:28,t:"Solution evaluation and benefits realisation",min:75,
why:"The BABOK knowledge area most BAs neglect is Solution Evaluation: did it work? Seniors define measures before build, check results after go-live, and recommend what to do next. This is how you prove your value.",
brief:["Going live is the start of value, not the end of the project.","You'll learn to design KPIs, separate leading from lagging indicators, and attribute change fairly.","Then experiments (A/B tests) and their pitfalls.","And recommending improvements based on evidence."],
sections:[
{h:"Designing measures",body:[
"Good measures connect to the outcomes agreed in discovery:",
"• **Lagging indicators** show results after the fact (revenue, cost per case, customer retention). Important but slow.",
"• **Leading indicators** move earlier and predict lagging ones (adoption rate, first-time completion, time to resolution). They let you act quickly.",
"• **Guardrail metrics** make sure you don't break something else (complaints, error rates, staff overtime).",
"For each measure, define: **baseline** (measured before change), **target** and timeframe, **data source**, **owner**, and **frequency**.",
"Beware **vanity metrics** (page views, registrations) that look good without telling you whether outcomes improved. And Goodhart's law: when a measure becomes a target, it can stop being a good measure (call handlers closing calls fast to hit a target, rather than solving problems)."],
check:{q:"Which is a leading indicator for 'reduce customer churn'?",o:["Annual churn rate","Monthly active usage of key features","Yearly revenue","Number of employees"],a:1,why:"Usage tends to drop before customers leave, so it predicts churn.",hint:"Which moves first?"}},
{h:"Attribution and experiments",body:[
"After go-live, results change. Was it the solution? Possible confounders: seasonality, a marketing campaign, a price change, an economic shift.",
"Approaches to attribution:",
"• **A/B tests (randomised controlled experiments)**: randomly split users between old and new; compare. The gold standard when feasible.",
"• **Phased rollouts**: compare sites or regions that have the change with those that don't yet (difference in differences).",
"• **Before and after with controls**: compare to the same period last year to account for seasonality.",
"A/B testing pitfalls:",
"• Stopping early when results look good ('peeking') inflates false positives.",
"• Too small a sample to detect a realistic effect.",
"• Testing many metrics and highlighting the one that 'won'.",
"• Ignoring novelty effects: users try new things briefly, then revert.",
"BAs don't need to be statisticians, but must ask the right questions and involve data specialists."],
check:{q:"Sales rose 15% after launch. The launch was in November. What should you check?",o:["Nothing; it worked","Seasonality: compare with the same period last year and with any control group","Developer velocity","The budget"],a:1,why:"November often rises seasonally; you need a fair comparison.",hint:"What else changed in November?"}},
{h:"Evaluating and recommending",body:[
"Solution evaluation in BABOK includes: measure performance, analyse performance measures, assess solution limitations, assess enterprise limitations, and recommend actions to increase value.",
"A **post-implementation review** at 3–6 months asks:",
"• Did we achieve the outcomes? Against baseline and target.",
"• What's limiting value? Solution limitations (defects, missing features, performance) vs enterprise limitations (culture, process, skills, policy).",
"• What should we do: continue, enhance, fix, retire parts, or stop?",
"• What did we learn about how we deliver (for the next programme)?",
"Recommendations should be specific, evidenced and prioritised: 'Adoption at Site C is 40% due to missing multi-party tracking. Adding it (4 weeks) would bring an estimated £120k annual benefit. Recommend prioritising in the next release.'"],
check:{q:"Users at one site follow an old policy that conflicts with the new process. This is a…",o:["Solution limitation","Enterprise limitation","Defect","Test failure"],a:1,why:"It's about the organisation (policy), not the solution.",hint:"Is the problem in the system or the organisation?"}}
],
field:["Measure the baseline before go-live. You can't recreate it afterwards.","Put the benefits owner's name on every KPI. Unowned measures are never reviewed.","Bring evidence of value to your next performance review. Solution evaluation is how BAs prove their impact."],
senior:"Agree a **measurement plan** before build: measures, baselines, targets, sources and owners. Then report outcomes at 30, 90 and 180 days. Senior BAs who show measured outcomes get trusted with bigger problems.",
res:[["HBR: A refresher on A/B testing","https://hbr.org/2017/06/a-refresher-on-ab-testing","Basics and pitfalls"],["GOV.UK: Benefits management guide","https://www.gov.uk/government/publications/guide-for-effective-benefits-management-in-major-projects","Benefit profiles and realisation"],["Evan Miller: How not to run an A/B test","https://www.evanmiller.org/how-not-to-run-an-ab-test.html","Why peeking produces false positives"]],
scenario:{title:"Did it work?",setup:"Six months after launching a self-service portal, the sponsor's slide says 'Calls down 20%! Success!'. The board will decide on phase 2 funding (£2m) next month.",
steps:[
{prompt:"What do you check first?",opts:[
{t:"The baseline and comparison: same period last year, other changes (pricing, marketing), and whether calls moved to other channels like email",s:2,fb:"Fair comparison and channel shift are the most common hidden explanations."},
{t:"Accept the number; it's good news",s:0,fb:"A £2m decision needs reliable evidence."},
{t:"Count portal logins",s:1,fb:"Useful as a leading indicator, but not proof of reduced cost."}]},
{prompt:"Calls are down 20%, but email contacts rose 12% and seasonal patterns explain about 5%. What do you report?",opts:[
{t:"Net contact reduction after seasonality and channel shift, with confidence ranges, plus the drivers behind the remaining email contacts",s:2,fb:"Honest, evidenced and actionable."},
{t:"Report 20%",s:0,fb:"Overstates the benefit."},
{t:"Report that the portal failed",s:0,fb:"There's still a real net benefit."}]},
{prompt:"What do you recommend for phase 2?",opts:[
{t:"Target the top drivers of remaining email contacts, with a measurement plan and a phased rollout to attribute impact",s:2,fb:"Evidence-led scope with built-in measurement."},
{t:"Build everything on the original phase 2 list",s:0,fb:"Ignores what the evidence shows."},
{t:"Stop investing",s:1,fb:"Possible, but evidence shows remaining opportunity."}]}
],
debrief:"You corrected for seasonality and channel shift, reported honest net results, and shaped phase 2 around evidence with measurement built in."},
quiz:[
{q:"A guardrail metric…",o:["Is the main target","Makes sure improvement doesn't break something else","Is a vanity metric","Is always financial"],a:1,why:"E.g. complaints when optimising speed."},
{q:"Goodhart's law warns that…",o:["Metrics are always right","When a measure becomes a target, it can stop being a good measure","Leading metrics lag","A/B tests always work"],a:1,why:"People optimise the number, not the outcome."},
{q:"'Peeking' in A/B tests…",o:["Improves accuracy","Inflates false positives when stopping early on good-looking results","Is required","Has no effect"],a:1,why:"Decide sample size upfront."},
{q:"A post-implementation review should ask…",o:["Who to blame","Whether outcomes were achieved, what limits value, and what to do next","Only about budget","Nothing; the project is closed"],a:1,why:"BABOK solution evaluation."},
{q:"Difference in differences compares…",o:["Two developers","The change over time in a group with the change against a group without","Two requirements","Two vendors"],a:1,why:"A practical attribution approach for phased rollouts."}
],
task:{brief:"For a change you know, write a measurement plan: 2 lagging, 3 leading and 2 guardrail metrics, each with baseline, target, source, owner and frequency. Then describe how you'd attribute results (A/B, phased rollout, or controlled before-and-after) and draft three evidence-based recommendations.",rubric:["Leading, lagging and guardrail metrics distinguished","Each has baseline, target, source, owner","Attribution approach addresses confounders","Recommendations specific and evidenced","Distinguishes solution vs enterprise limitations"]},
iq:{q:"How do you know whether a solution you worked on delivered value?",look:["Measures defined before build with baselines","Leading, lagging and guardrail metrics","Attribution considered","Evidence-based recommendations and a real example with numbers"],trap:"'The project went live on time' or only reporting outputs."}
},
{d:29,t:"Product thinking and AI in BA work",min:85,
why:"Senior BA roles increasingly overlap with product management, and AI is changing both what BAs analyse and how they work. You need to analyse AI-enabled solutions well and use AI tools responsibly in your own work.",
brief:["Many BAs are moving into product roles. Product thinking (outcomes, experiments, continuous discovery) is now expected.","AI features need different requirements: evaluation, risk, human oversight, data provenance.","You'll learn how to specify and evaluate AI solutions, and the governance frameworks.","Plus how to use AI assistants in your own analysis, safely."],
sections:[
{h:"Product thinking for BAs",body:[
"Product management focuses on **outcomes over output**, **continuous discovery**, and **owning a problem space** over time rather than delivering a project and leaving.",
"What BAs bring to product teams: deep problem analysis, rules and data understanding, stakeholder management, and rigour in requirements.",
"What BAs need to add:",
"• **Customer discovery habits**: weekly contact with customers (Teresa Torres' continuous discovery).",
"• **Experimentation**: test assumptions with prototypes, fake doors, and A/B tests before building.",
"• **Product metrics**: activation, retention, engagement, conversion, and the North Star metric.",
"• **Commercial awareness**: pricing, market, competitors, unit economics.",
"The BA-to-product move is common at the 3–5 year mark. Interviewers will ask how you think about the customer and value, not just requirements."],
check:{q:"What's the biggest mindset shift from project BA to product role?",o:["Writing more documentation","Owning outcomes in a problem space over time with continuous discovery","Fewer stakeholders","Using Jira"],a:1,why:"Products persist; outcomes are continuously improved.",hint:"Project vs product."}},
{h:"Requirements for AI-enabled solutions",body:[
"AI systems (machine learning models, large language models) behave probabilistically, so requirements change:",
"• **Define the task and success precisely**: what decisions or outputs, for whom, and what 'good' looks like. Build an **evaluation set**: real examples with expected outputs, including edge cases.",
"• **Performance measures**: accuracy, precision and recall (which matters more: missing a fraud case or flagging a genuine customer?), and for generative AI, faithfulness to sources and rates of hallucination.",
"• **Human oversight**: where must a human review? Confidence thresholds for routing to people.",
"• **Data provenance and quality**: where training or reference data comes from, rights to use it, bias and representativeness.",
"• **Fairness**: test outcomes across groups (e.g. protected characteristics).",
"• **Transparency**: users told when AI is involved; explanations of decisions where required.",
"• **Monitoring**: models drift as the world changes. Define ongoing monitoring of accuracy and complaints, with a retraining or rollback process.",
"• **Failure handling**: what happens when the AI is wrong, unavailable, or uncertain?"],
check:{q:"An AI flags fraudulent claims. Missing fraud costs money; false flags upset genuine customers. What must the requirement specify?",o:["Just 'high accuracy'","The acceptable trade-off between precision and recall, with thresholds and human review for flagged cases","The model type","Nothing; it's technical"],a:1,why:"Error types have different business costs; the business must set the trade-off.",hint:"Which error costs more?"}},
{h:"AI governance and using AI in your own work",body:[
"## Governance frameworks",
"• **NIST AI Risk Management Framework**: four functions: **Govern, Map, Measure, Manage**. Useful structure for AI risk requirements.",
"• **EU AI Act**: classifies AI by risk (unacceptable, high, limited, minimal). High-risk uses (credit scoring, recruitment, some insurance) carry obligations for risk management, data governance, documentation, human oversight and accuracy. Relevant for UK organisations serving EU customers.",
"• **UK approach**: principles-based guidance through existing regulators (ICO, FCA, CMA), plus ICO guidance on AI and data protection.",
"## Using AI assistants as a BA",
"• Good uses: summarising transcripts, drafting first versions of stories and criteria, generating test examples, exploring edge cases, querying data, structuring notes.",
"• Risks: confidential or personal data shared with unapproved tools; hallucinated facts; plausible-but-wrong rules.",
"• Rules: use only approved tools; never paste personal or confidential data into unapproved services; **verify everything** against sources; you remain accountable for the analysis."],
check:{q:"An AI tool drafts acceptance criteria from a workshop transcript. What must you do?",o:["Paste them straight into Jira","Check them against the rules and stakeholders' agreement, and confirm the tool was approved for this data","Delete them","Send them to the developers as final"],a:1,why:"You're accountable; verification and data governance are essential.",hint:"Who is accountable?"}}
],
field:["When a stakeholder asks for 'AI', apply Day 2: what problem, what evidence, what outcome? Many AI requests are better solved by rules or process fixes.","Build the evaluation set before the AI solution. It's the AI equivalent of acceptance criteria.","Ask your organisation's policy on AI tools before using them on project data."],
senior:"For any AI feature, insist on an **evaluation plan** before build: test set, metrics, thresholds for go-live, human oversight design, fairness checks and monitoring. This is fast becoming one of the most valued senior BA contributions.",
res:[["NIST AI Risk Management Framework","https://www.nist.gov/itl/ai-risk-management-framework","Govern, Map, Measure, Manage"],["ICO: Guidance on AI and data protection","https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/","UK data protection and AI"],["Product Talk: Continuous discovery","https://www.producttalk.org/continuous-discovery/","Teresa Torres on discovery habits"],["Google: Precision and recall","https://developers.google.com/machine-learning/crash-course/classification/precision-and-recall","Error trade-offs explained"]],
scenario:{title:"The AI claims assistant",setup:"An insurer wants an AI assistant to read claim documents and recommend settlement amounts to handlers. The vendor demo was impressive. The COO wants it live in 3 months.",
steps:[
{prompt:"What do you establish first?",opts:[
{t:"The specific task, success measures and an evaluation set of real past claims with known correct outcomes, including edge cases",s:2,fb:"Without an evaluation set, you can't judge the AI's quality objectively."},
{t:"Vendor features and pricing",s:1,fb:"Needed later, but not before you know what good looks like."},
{t:"Trust the demo",s:0,fb:"Demos use selected examples."}]},
{prompt:"Testing shows 88% accuracy overall, but 70% for claims involving non-English documents. What do you do?",opts:[
{t:"Flag the fairness and performance gap, require human review for those cases (or improve the model), and set go-live thresholds per segment",s:2,fb:"Segment-level performance and human oversight address fairness and risk."},
{t:"Accept 88% as good",s:0,fb:"Averages hide unfair outcomes for a group."},
{t:"Exclude non-English claims silently",s:0,fb:"Hides a fairness issue rather than addressing it."}]},
{prompt:"What requirements must exist for live service?",opts:[
{t:"Monitoring of accuracy and overrides by segment, a drift alert, complaint tracking, clear disclosure to customers where needed, and a rollback process",s:2,fb:"AI requires ongoing monitoring and governance."},
{t:"None after go-live",s:0,fb:"Models drift."},
{t:"Annual review only",s:1,fb:"Too slow for a model affecting payments."}]}
],
debrief:"You defined what good looks like before buying, tested by segment for fairness, and specified the monitoring and oversight that responsible AI needs."},
quiz:[
{q:"Recall measures…",o:["Of predicted positives, how many are correct","Of actual positives, how many the model found","Speed","Cost"],a:1,why:"Precision is the other one."},
{q:"NIST AI RMF's four functions are…",o:["Plan, Do, Check, Act","Govern, Map, Measure, Manage","Define, Measure, Analyse, Improve","Build, Test, Deploy, Monitor"],a:1,why:"The framework's core."},
{q:"Model drift means…",o:["The model moves servers","Performance degrades as real-world data changes","Users drift away","Requirements change"],a:1,why:"Monitor and retrain."},
{q:"An evaluation set is…",o:["A vendor demo","Real examples with expected outputs used to measure AI quality","Training data only","A survey"],a:1,why:"The AI equivalent of acceptance tests."},
{q:"Using a public AI tool with customer data you should…",o:["Go ahead; it's faster","Only use tools approved for that data and verify outputs","Anonymise nothing","Ask the AI if it's safe"],a:1,why:"Data protection and accountability."}
],
task:{brief:"Specify an AI feature for a process you know: task definition, evaluation set design (20 example types including edge cases), metrics with thresholds (and which error matters more), human oversight design, fairness checks, monitoring and rollback. Map your requirements to NIST's Govern, Map, Measure, Manage.",rubric:["Task and success defined precisely","Evaluation set covers edge cases and segments","Precision/recall trade-off justified by business cost","Human oversight and fairness addressed","Monitoring and rollback specified"]},
iq:{q:"How would you approach requirements for an AI-powered feature, and how do you use AI in your own work?",look:["Evaluation sets and metrics before build","Error trade-offs, fairness and human oversight","Monitoring and governance awareness","Responsible personal use: approved tools, verification"],trap:"Treating AI like any other feature, or uncritical enthusiasm about AI tools."}
},
{d:30,t:"Final checkpoint: the senior interview loop",min:120,gate:true,
why:"You've covered the full senior BA scope. Today you rehearse how senior BAs are assessed: competency interviews, a case study, and a presentation. Then you plan your next 60 days.",
brief:["Senior interviews test judgement, influence and impact, not definitions.","You'll prepare your story bank using STAR+, practise a case study, and prepare a presentation.","Use the Interview tab for a full mock loop with AI scoring.","Then pass the final mastery test."],
sections:[
{h:"How senior BA interviews work",body:[
"Typical senior loops (3–5 years' experience) include:",
"• **Competency / behavioural interview**: stakeholder conflict, influencing seniors, ambiguity, failure, prioritisation, leading without authority.",
"• **Technical / craft interview**: elicitation approaches, requirements techniques, process and data modelling, agile ways of working, NFRs.",
"• **Case study**: often a business problem with ambiguous information, sometimes as a take-home with a presentation. Interviewers assess how you structure, what questions you ask, and your judgement; there's rarely one right answer.",
"• **Presentation**: 10–20 minutes on your case or a past project, then challenge questions.",
"• **Hiring manager / culture**: how you work, what you'd do in your first 90 days.",
"What separates senior answers: **outcomes and numbers**, **judgement and trade-offs**, **influence**, **handling ambiguity**, and **what you learned**."],
check:{q:"In a senior case study, interviewers mainly assess…",o:["Whether you find the one right answer","How you structure the problem, the questions you ask, and the judgement in your recommendation","Your diagram notation","Speed"],a:1,why:"Judgement and structure matter more than a single answer.",hint:"How you think."}},
{h:"The STAR+ story bank",body:[
"Use **STAR+**: **Situation** (brief context), **Task** (your responsibility), **Action** (what *you* did; most of the answer), **Result** (quantified), **+ Reflection** (what you learned or would do differently).",
"Build 8–10 stories that can flex across questions:",
"• Influencing a senior stakeholder who disagreed.",
"• Resolving conflicting requirements.",
"• Reframing a problem (solution-first request).",
"• Handling ambiguity or a vague mandate.",
"• A failure or mistake and what you learned.",
"• Rescuing a troubled project or recovering a relationship.",
"• Using data to change a decision.",
"• Improving a process with measurable results.",
"• Leading UAT or go-live under pressure.",
"• Coaching others or improving BA practice.",
"Keep each story to about 2 minutes. Use 'I', not 'we', for your actions. Always include a number in the result."],
check:{q:"Which part of a STAR answer should be longest?",o:["Situation","Task","Action","Result"],a:2,why:"Interviewers want to hear what you did and how you thought.",hint:"What did YOU do?"}},
{h:"Case study technique and your next 60 days",body:[
"## Case study structure",
"• **Clarify**: restate the problem, ask 3–5 sharp questions (outcome, constraints, stakeholders, data available).",
"• **Frame**: problem statement, success measures, assumptions you're making.",
"• **Analyse**: stakeholders, current state, root causes (with whatever data you have).",
"• **Options**: 3 options including do-minimum, with trade-offs.",
"• **Recommend**: a clear recommendation, phasing, risks and how you'd measure success.",
"• **Next steps**: what you'd do in the first 2 weeks.",
"State assumptions explicitly when information is missing. It shows judgement.",
"## After day 30",
"• Use the **Advanced** tab for a 60-day plan: deeper SQL, a certification (CCBA/CBAP, BCS, or PSPO), a portfolio piece, and interview practice weekly.",
"• Turn your daily tasks into a **portfolio**: anonymised business case, story map, decision table, process VSM, measurement plan."],
check:{q:"In a case study with missing information, you should…",o:["Refuse to answer","State reasonable assumptions explicitly and proceed","Make up data silently","Ask for more time"],a:1,why:"Explicit assumptions show judgement under ambiguity.",hint:"Senior BAs work with ambiguity."}}
],
field:["Practise stories out loud, timed. Written stories always run long when spoken.","In presentations, put the recommendation on slide 2, not slide 15.","Interviewers remember numbers and decisions. They forget methodologies."],
senior:"Prepare a **first 90 days plan** for any senior role you interview for: listen and map (stakeholders, outcomes, pain points), quick win, analysis approach, and how you'll measure your impact. It answers the 'why you?' question before it's asked.",
res:[["Workable: Senior business analyst interview questions","https://resources.workable.com/senior-business-analyst-interview-questions","Common senior competency questions"],["Business Analyst Times: Case study interviews","https://www.batimes.com/","Articles on BA interview and case study practice"],["IIBA: Certifications (CCBA, CBAP)","https://www.iiba.org/business-analysis-certifications/","Next certification steps"],["BCS: Business analysis certifications","https://www.bcs.org/qualifications-and-certifications/certifications-for-professionals/business-analysis","UK BA qualifications"]],
scenario:{title:"The live case study",setup:"In a final interview, you're given 30 minutes to prepare: 'A UK energy supplier's complaints have doubled in a year after a billing system migration. Ombudsman cases are rising. The board wants a plan in 8 weeks. How would you approach it?'",
steps:[
{prompt:"How do you open your answer?",opts:[
{t:"Clarify: what outcome does the board want, what data exists, what's the regulatory exposure, and what's been tried. Then state assumptions",s:2,fb:"Clarifying and stating assumptions shows senior judgement."},
{t:"Jump to recommending a new CRM",s:0,fb:"Solution-first."},
{t:"Describe the BABOK knowledge areas",s:0,fb:"Theory without application."}]},
{prompt:"Your analysis section should focus on…",opts:[
{t:"Complaint drivers from data (billing errors, estimated reads, payment issues), root causes in the migration (data quality, rules), and regulatory risk",s:2,fb:"Data-led root causes linked to the migration and regulation."},
{t:"Listing every stakeholder",s:1,fb:"Stakeholders matter but aren't the core analysis."},
{t:"A detailed process map of complaints handling",s:1,fb:"Handling matters, but the cause is upstream in billing."}]},
{prompt:"How do you close?",opts:[
{t:"A phased recommendation: fix top root causes, remediate affected customers, strengthen complaints handling, with measures, risks and first two weeks' actions",s:2,fb:"Clear, phased, measurable and actionable."},
{t:"'It depends on many factors'",s:0,fb:"Avoids committing; interviewers want judgement."},
{t:"A list of everything you'd analyse",s:0,fb:"Activities, not a recommendation."}]}
],
debrief:"Clarify, frame with assumptions, analyse with data, compare options, recommend with phasing and measures. That's the structure that wins senior case studies."},
quiz:[
{q:"The '+' in STAR+ is…",o:["Extra detail","Reflection: what you learned or would do differently","Another example","Your salary expectation"],a:1,why:"Shows growth and self-awareness."},
{q:"In STAR answers, you should mostly say…",o:["'We'","'I' for your own actions","'They'","'The team'"],a:1,why:"Interviewers assess your contribution."},
{q:"A strong case study recommendation includes…",o:["Only the preferred option","Options with trade-offs, a clear recommendation, phasing, risks and measures","Only questions","Technical architecture"],a:1,why:"Judgement and actionability."},
{q:"Where should the recommendation go in a presentation?",o:["Last slide","Early, e.g. slide 2","Not at all","In the appendix"],a:1,why:"Executives want the answer first."},
{q:"How many stories should your bank have?",o:["1–2","About 8–10 that flex across questions","50","None; improvise"],a:1,why:"Covers the common senior themes."},
{q:"Which answer element most differentiates senior candidates?",o:["Definitions","Quantified outcomes, judgement and influence","Tool names","Certifications"],a:1,why:"Impact and judgement."}
],
task:{brief:"Write your 8 STAR+ stories (bullets are fine) with quantified results. Then answer the energy complaints case as a 6-slide outline: clarifying questions and assumptions, problem and measures, root cause analysis approach, options, recommendation with phasing, first two weeks. Finally, run a full mock loop in the Interview tab.",rubric:["8 stories covering the core senior themes","Each story has your actions and a number","Case study clarifies and states assumptions","Options with trade-offs and a clear recommendation","Mock loop completed with scores reviewed"]},
iq:{q:"Why should we hire you as a senior business analyst rather than someone with more years of experience?",look:["Concrete impact with numbers","Evidence of senior behaviours: influence, judgement, ambiguity","Breadth across the BA lifecycle","A clear first-90-days view"],trap:"Listing duties or certifications instead of impact and judgement."}
}
]);
