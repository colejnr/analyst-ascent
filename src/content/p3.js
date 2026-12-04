window.AA_DAYS=(window.AA_DAYS||[]).concat([
{d:11,t:"Requirements architecture and traceability",min:75,
why:"On large programmes requirements become thousands of items across tools and teams. Seniors design how requirements are structured, linked and changed so the team can answer 'why are we building this?' and 'what breaks if we change it?'",
brief:["Not all requirements are the same kind. Mixing levels creates confusion and gaps.","You'll learn the requirement types, how to structure them, and how much traceability is worth the cost.","Plus impact analysis and baselining: the tools that keep change under control.","This is the backbone of Phase 3."],
sections:[
{h:"Requirement levels and types",body:[
"BABOK distinguishes four classes. Keeping them separate is a hallmark of senior work:",
"• **Business requirements**: goals, objectives and outcomes the organisation needs ('Reduce second repair visits from 22% to under 10% within 12 months').",
"• **Stakeholder requirements**: needs of a group ('Operatives need to see the parts required before travelling to a job').",
"• **Solution requirements**: functional (what the solution does: 'The system shall show the parts list on the job card') and non-functional (how well: performance, security, accessibility).",
"• **Transition requirements**: temporary needs to move from current to future state (data migration, training, parallel running, temporary reports).",
"Also distinguish **business rules** (policies that apply regardless of system, e.g. 'damp and mould reports must be inspected within 10 working days') and **constraints** (limits on the solution: budget, technology standards, regulation).",
"Transition requirements and business rules are the two most often forgotten, and both cause go-live failures."],
check:{q:"'Historical tenancy data must be migrated and reconciled before cutover' is a…",o:["Business requirement","Functional requirement","Transition requirement","Business rule"],a:2,why:"It's a temporary need to move from current to future state.",hint:"Is it needed forever or just to get there?"}},
{h:"Traceability that pays for itself",body:[
"**Traceability** links requirements to their source and to what implements and tests them:",
"• **Backward**: requirement → business objective / source / stakeholder. Answers 'why do we need this?' and helps cut scope.",
"• **Forward**: requirement → design → code/story → test. Answers 'is it built and tested?'",
"• **Sideways**: requirement ↔ related requirements, rules and interfaces. Answers 'what else changes?'",
"Traceability has a cost. Tailor it:",
"• **Regulated or safety-critical**: full, auditable traceability (often required by auditors).",
"• **Typical agile product work**: lightweight: objective → epic → story → acceptance tests, using tool links (Jira epics, test management links).",
"• **Always trace**: regulatory requirements, business rules, and anything contractual.",
"A **requirements traceability matrix (RTM)** is a table view of these links. In modern tooling it's usually generated from links, not maintained by hand."],
check:{q:"A sponsor asks to cut 20% of scope. Which traceability helps most?",o:["Forward to tests","Backward to business objectives","Sideways to interfaces","None"],a:1,why:"Backward traceability shows which requirements serve which objectives, so you cut the ones with least value.",hint:"Which link explains why each item exists?"}},
{h:"Baselines, change control and impact analysis",body:[
"• A **baseline** is an agreed, versioned set of requirements at a point in time. Even agile teams baseline things that are contractual, regulatory or shared with other teams (interfaces, data contracts).",
"• **Change control**: how a change to a baseline is requested, analysed, decided and communicated. Proportionate: a change board for contract changes, a product owner decision for backlog changes.",
"• **Impact analysis**: before any significant change, trace it: which requirements, rules, interfaces, data, tests, training and benefits are affected? What's the effort, cost, schedule and risk impact? Who must be told?",
"A useful impact checklist: **process, people, data, systems, interfaces, reports, rules, tests, training, documentation, benefits, contracts.**",
"Present impact as a decision: 'This change adds 3 weeks and affects two interfaces and 40 tests. Options: accept and move the date, accept and drop X, or defer to release 2.'"],
check:{q:"A late change to a customer status code is requested. Which impact is most often missed?",o:["The user interface","Downstream reports, interfaces and data consumers that rely on the old code","The project plan","The colour scheme"],a:1,why:"Codes flow into reports, integrations and analytics that aren't visible from the change request.",hint:"Who else consumes this data?"}}
],
field:["Ask auditors early what evidence they want. Retrofitting traceability before an audit is miserable.","Trace business rules separately from stories. Stories are temporary; rules outlive every system.","The phrase 'it's just a small change' should trigger a five-minute impact check, every time."],
senior:"Agree a **traceability strategy** in your BA plan: what you trace, to what, in which tool, and who maintains it. Then let tooling do the work. The senior skill is deciding what not to trace.",
res:[["IIBA: BABOK Guide overview","https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/","Requirement classifications and the six knowledge areas"],["Atlassian: Requirements in Jira and Confluence","https://www.atlassian.com/agile/product-management/requirements","Lightweight requirements and linking in agile tools"],["Jama Software: Requirements traceability guide","https://www.jamasoftware.com/requirements-management-guide/requirements-traceability/","Traceability matrices and when they matter"]],
scenario:{title:"The audit is coming",setup:"You inherit a pensions platform programme 6 months in. Requirements are spread across a 300-page specification, 1,200 Jira stories, and spreadsheets of business rules. Internal Audit will review the programme in 6 weeks, and the regulator expects evidence that rules for benefit calculations are tested.",
steps:[
{prompt:"What do you prioritise for traceability?",opts:[
{t:"Benefit calculation rules and regulatory requirements first: trace each to its source, the stories implementing it and the tests proving it",s:2,fb:"Risk-based traceability: the regulated, high-impact items get full evidence first."},
{t:"Trace all 1,200 stories to tests",s:0,fb:"Huge effort, and most of it won't matter to audit."},
{t:"Rewrite the 300-page specification",s:0,fb:"Doesn't produce the evidence auditors need."}]},
{prompt:"You find 14 calculation rules with no test. What do you do?",opts:[
{t:"Raise it as a risk with the PM and test lead, prioritise tests for those rules, and report status honestly to audit",s:2,fb:"Transparent risk management. Auditors respond far better to a known, managed gap than a hidden one."},
{t:"Mark them as tested to pass the audit",s:0,fb:"Falsifying evidence is a career-ending decision."},
{t:"Hope audit doesn't sample them",s:0,fb:"Hope is not a control."}]},
{prompt:"Mid-audit, the business asks to change how early retirement reductions are calculated. How do you respond?",opts:[
{t:"Run an impact analysis across rules, interfaces, data, tests, communications to members and regulatory approval, then present options with effort and risk to the decision owner",s:2,fb:"A structured impact analysis turns a request into a decision."},
{t:"Make the change; it's a small formula",s:0,fb:"Pension calculations affect members' money and regulatory compliance."},
{t:"Refuse until the audit is over",s:1,fb:"May be the right timing, but the decision belongs to the owner after impact analysis."}]}
],
debrief:"You tailored traceability to risk, managed a gap transparently, and turned a 'small change' into a properly analysed decision."},
quiz:[
{q:"'Customers must be able to view their pension forecast online' is best classed as a…",o:["Business requirement","Stakeholder requirement","Transition requirement","Constraint"],a:1,why:"It's the need of a stakeholder group, before being specified as solution behaviour."},
{q:"Backward traceability links a requirement to…",o:["Tests","Its source and business objective","Code","Deployment"],a:1,why:"It answers 'why do we need this?'"},
{q:"Which should always be traced, even in light agile set-ups?",o:["UI colours","Regulatory requirements and business rules","Meeting notes","Team velocity"],a:1,why:"They carry legal and business risk."},
{q:"A baseline is…",o:["A first draft","An agreed, versioned set of requirements at a point in time","The test plan","A risk register"],a:1,why:"It's the reference point for change control."},
{q:"Impact analysis should consider…",o:["Only code","Process, people, data, systems, interfaces, reports, rules, tests, training, benefits and contracts","Only cost","Only the requester's view"],a:1,why:"Change ripples well beyond the code."}
],
task:{brief:"For a system you know, write 2 examples each of business, stakeholder, functional, non-functional and transition requirements, plus 2 business rules and 2 constraints. Then draw (or tabulate) the traceability for one business requirement down to tests, and do an impact analysis for one change request using the 12-point checklist.",rubric:["Each requirement correctly classified","Business rules separated from functional requirements","Traceability goes from objective to tests","Impact analysis covers non-technical impacts","Change presented as options for a decision"]},
iq:{q:"How do you manage requirements traceability and change on a large programme?",look:["Tailors traceability to risk and regulation","Uses tooling rather than manual matrices","Structured impact analysis before change","Presents change as decisions with options"],trap:"'We trace everything in an RTM' with no sense of cost or proportion."}
},
{d:12,t:"Non-functional requirements, security, privacy and accessibility",min:85,
why:"Systems rarely fail because a feature is missing. They fail because they're slow, insecure, inaccessible, or can't cope with peak load. Seniors make NFRs specific, measurable and owned.",
brief:["'The system must be fast and secure' is not a requirement.","You'll use ISO 25010 to make sure nothing is missed, and write NFRs you can test.","Then the three that carry legal risk: security, privacy (UK GDPR) and accessibility (WCAG 2.2).","And SLOs: how modern teams express reliability."],
sections:[
{h:"A structure that misses nothing",body:[
"**ISO/IEC 25010** defines product quality characteristics. The 2023 revision includes: functional suitability, performance efficiency, compatibility, interaction capability (usability), reliability, security, maintainability, flexibility (portability) and safety.",
"Use it as a checklist in elicitation. For each characteristic, ask: does it matter here, how much, and how will we know?",
"## Making NFRs measurable",
"An NFR needs a **measure**, a **target**, **conditions** and a **way to test it**:",
"• Weak: 'The search must be fast.'",
"• Strong: '95% of searches return results within 1.5 seconds, at 500 concurrent users, measured in the production-like performance test environment.'",
"• Weak: 'The system must be available.'",
"• Strong: '99.5% availability between 07:00 and 22:00 UK time, measured monthly, excluding planned maintenance notified 5 days ahead.'",
"Use **percentiles** (p95, p99), not averages. An average of 1 second can hide 10% of users waiting 8 seconds."],
check:{q:"Which is a testable performance requirement?",o:["The page must load quickly","Pages should be as fast as possible","95% of page loads complete within 2 seconds at 1,000 concurrent users in the performance test environment","Performance must be acceptable to users"],a:2,why:"It has a measure, a percentile target, load conditions and a test environment.",hint:"Measure, target, conditions, test."}},
{h:"Reliability as SLOs",body:[
"Google's Site Reliability Engineering practice popularised **SLIs, SLOs and error budgets**:",
"• **SLI (service level indicator)**: a measured signal, e.g. % of requests that succeed within 300ms.",
"• **SLO (service level objective)**: the target for that indicator, e.g. 99.9% over 30 days.",
"• **SLA (service level agreement)**: a contractual promise, usually looser than the SLO, with penalties.",
"• **Error budget**: 100% − SLO. At 99.9%, the budget is about 43 minutes of failure per 30 days. If the budget is spent, the team prioritises reliability over new features.",
"BAs contribute by asking what reliability the business actually needs. Going from 99.9% to 99.99% can multiply cost. Ask: what does an hour of downtime cost, for whom, and when?",
"Also cover **recovery**: RTO (recovery time objective: how quickly service is restored) and RPO (recovery point objective: how much data loss is acceptable)."],
check:{q:"An RPO of 15 minutes means…",o:["The system must recover within 15 minutes","No more than 15 minutes of data can be lost","The SLO is 15 minutes","Backups run daily"],a:1,why:"RPO is about acceptable data loss; RTO is about time to restore.",hint:"Point = data, Time = restore."}},
{h:"Security, privacy and accessibility",body:[
"## Security",
"• Requirements for authentication (MFA for staff and high-risk actions), authorisation (role-based access, least privilege), audit logging (who did what, when), data encryption, session handling and retention.",
"• Use the **OWASP Top 10** to prompt questions with security teams (broken access control is the #1 risk).",
"• Abuse cases: 'As a fraudster, I want to…' Writing these helps find security requirements.",
"## Privacy (UK GDPR)",
"• Principles: lawfulness, purpose limitation, **data minimisation**, accuracy, **storage limitation**, security, accountability.",
"• A **DPIA** (data protection impact assessment) is required for high-risk processing (large-scale special category data, systematic monitoring, new technologies). BAs often drive the inputs: what data, why, lawful basis, retention, who has access, transfers.",
"• Data subject rights generate real requirements: access, rectification, erasure, portability.",
"## Accessibility",
"• **WCAG 2.2 AA** is the common target (and a legal expectation for UK public sector sites). Principles: perceivable, operable, understandable, robust.",
"• Common requirements: keyboard access, visible focus, contrast, text alternatives, error identification, not relying on colour alone, minimum target sizes, accessible authentication."],
check:{q:"A form collects date of birth 'in case we need it later'. Which GDPR principle does this breach?",o:["Accuracy","Data minimisation and purpose limitation","Integrity","Portability"],a:1,why:"Data must be adequate, relevant and limited to what's needed for a specified purpose.",hint:"Do we need it for a stated purpose?"}}
],
field:["Ask 'what happens at month-end, year-end, Black Friday?' Peak load is where performance requirements live.","Get InfoSec and the DPO into discovery, not just sign-off. They're hidden stakeholders with blocking power.","Accessibility retrofits cost far more than building it in. Put WCAG criteria in your definition of done."],
senior:"Write NFRs with an **owner** and a **test**. Every NFR gets: measure, target, conditions, how it's verified, and who is accountable for it in live service. Unowned NFRs are the ones that fail in production.",
res:[["ISO/IEC 25010 quality model","https://iso25000.com/index.php/en/iso-25000-standards/iso-25010","The product quality characteristics"],["Google SRE book: Service Level Objectives","https://sre.google/sre-book/service-level-objectives/","SLIs, SLOs and error budgets"],["OWASP Top 10","https://owasp.org/www-project-top-ten/","The most critical web application security risks"],["ICO: Data protection impact assessments","https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/","When and how to do a DPIA"],["W3C WCAG 2.2 quick reference","https://www.w3.org/WAI/WCAG22/quickref/","All success criteria with techniques"]],
scenario:{title:"The portal that works in test",setup:"A benefits portal passes all functional tests. Three weeks before launch, you notice there are no performance, accessibility or privacy requirements in the backlog. Expected traffic: 200,000 users, mostly in the first week of each month when payments are made.",
steps:[
{prompt:"What do you raise first?",opts:[
{t:"Peak-load performance and accessibility: the first-week spike and a public-sector service's legal accessibility duty are the biggest launch risks",s:2,fb:"You prioritised NFR risks by impact and likelihood at launch."},
{t:"All 9 ISO 25010 characteristics equally",s:1,fb:"Thorough, but with 3 weeks you must prioritise by risk."},
{t:"Nothing; functional tests passed",s:0,fb:"Functional passes say nothing about performance, accessibility or privacy."}]},
{prompt:"The product owner says 'just make it fast'. How do you turn that into a requirement?",opts:[
{t:"Agree p95 response targets for the key journeys at modelled peak concurrency, measured in a performance test, with a launch threshold",s:2,fb:"Measure, target, conditions and test. Now it can pass or fail."},
{t:"Write 'the portal shall be fast'",s:0,fb:"Untestable."},
{t:"Ask developers how fast it is now",s:1,fb:"Useful baseline, but not a requirement."}]},
{prompt:"The DPO asks whether a DPIA was done. It wasn't, and the portal processes health information. What now?",opts:[
{t:"Start the DPIA immediately with the DPO, supply the data inventory and purposes, and flag the launch risk to the sponsor",s:2,fb:"Health data is special category; a DPIA is likely required before processing. Transparency with the sponsor is essential."},
{t:"Launch and do the DPIA afterwards",s:0,fb:"Processing high-risk data without the required DPIA is a compliance breach."},
{t:"Remove the health questions",s:1,fb:"Possibly part of the answer (data minimisation), but only after checking why they're needed."}]}
],
debrief:"You prioritised NFRs by launch risk, made performance testable, and treated privacy as a legal requirement rather than a checkbox."},
quiz:[
{q:"Why use p95 rather than average response time?",o:["It's easier to compute","Averages hide the slow experiences of a significant minority","It's always lower","Regulators require it"],a:1,why:"Percentiles show the tail that users actually feel."},
{q:"An error budget at 99.9% monthly SLO is roughly…",o:["4 minutes","43 minutes","7 hours","1 day"],a:1,why:"0.1% of 30 days ≈ 43 minutes."},
{q:"A DPIA is required when processing is…",o:["Any processing at all","Likely to result in high risk to individuals","Only for marketing","Only for children"],a:1,why:"High-risk processing triggers it."},
{q:"WCAG's four principles are…",o:["Fast, secure, cheap, simple","Perceivable, operable, understandable, robust","Plan, do, check, act","Must, should, could, won't"],a:1,why:"POUR."},
{q:"RTO measures…",o:["Acceptable data loss","Time to restore service","Throughput","Error rate"],a:1,why:"Recovery time objective."}
],
task:{brief:"For a customer-facing service you know, write 8 NFRs covering at least performance, availability, recovery (RTO/RPO), security, privacy and accessibility. Each must have measure, target, conditions, verification method and owner. Then list the inputs you'd give a DPO for a DPIA.",rubric:["Each NFR measurable with conditions","Percentiles used for performance","RTO and RPO correctly distinguished","Privacy requirements reflect data minimisation and retention","Owner and verification named for each"]},
iq:{q:"How do you approach non-functional requirements? Give an example of one you wrote.",look:["Uses a structure (ISO 25010 or similar) to avoid gaps","Measurable with conditions and percentiles","Involves InfoSec, DPO, accessibility early","Ties NFR targets to business impact and cost"],trap:"'The system should be fast and secure' or treating NFRs as the architect's job only."}
},
{d:13,t:"Business rules and decision modelling",min:75,
why:"Business rules are the most valuable, most misunderstood requirements in any organisation. Pricing, eligibility, fraud, credit: the rules are the business. Seniors extract, structure and govern them separately from processes and screens.",
brief:["Rules buried in process maps and code become invisible and impossible to change.","You'll learn to separate rules from processes, write them precisely, and model decisions in decision tables.","Plus DMN, the standard notation for decisions.","And how to test rules thoroughly."],
sections:[
{h:"What a business rule is (and isn't)",body:[
"A **business rule** is a statement that defines or constrains some aspect of the business. It exists independently of any system: if you replaced all IT tomorrow, the rule would still apply.",
"Types (from the Business Rules Group and Ronald Ross):",
"• **Definitional (structural)**: define terms and facts. 'A vulnerable customer is a customer with a recorded vulnerability flag or aged 80+.'",
"• **Behavioural (operative)**: what must or must not happen. 'A refund over £500 must be approved by a team leader.'",
"• **Derivation / calculation**: 'Late payment fee is 5% of the overdue amount, maximum £25.'",
"Rules should be **atomic** (one rule per statement), **declarative** (what, not how), and use defined terms from a **glossary**. 'Must' rules need an enforcement approach: blocked by the system, flagged, or monitored.",
"Separating rules from process flows keeps processes stable when policy changes, and lets the business change rules without redesigning workflows."],
check:{q:"Which is a well-formed business rule?",o:["The system checks the customer's age then sends them to screen 3","If the claim is over £5,000, an investigator must review it before payment","Use a dropdown for claim types","The process is fast"],a:1,why:"Declarative, atomic, independent of screens or system steps.",hint:"Would it still be true without the system?"}},
{h:"Decision tables and DMN",body:[
"When several rules combine to produce an outcome, use a **decision table**: conditions as input columns, outcomes as output columns, one rule per row.",
"Example: motor claim routing.",
"• Inputs: claim value (≤£2k, £2k–£10k, >£10k), injury (yes/no), fraud score (low/high).",
"• Outputs: route (fast-track, handler, investigator).",
"**DMN (Decision Model and Notation)**, an OMG standard, adds:",
"• **Decision requirements diagrams (DRDs)**: show how decisions depend on other decisions, input data and knowledge sources (e.g. 'Eligibility' depends on 'Risk score' and 'Policy status').",
"• **Hit policies**: what happens when several rows match. **Unique (U)**: only one row can match. **First (F)**: first matching row wins. **Any (A)**: several may match but must give the same output. **Collect (C)**: return all matches.",
"• **FEEL**: a simple expression language for conditions.",
"DMN tables are executable in engines like Camunda, so a well-built table can become the actual implementation."],
check:{q:"In a DMN decision table with hit policy 'Unique', what does it mean if two rows match the same input?",o:["The first one wins","The table has an error: the rules overlap","Both outputs are returned","The last one wins"],a:1,why:"Unique requires exactly one matching rule. Overlaps are a defect in the rules.",hint:"Unique means only one can match."}},
{h:"Testing rules for completeness and conflict",body:[
"Decision tables make rule gaps visible:",
"• **Completeness**: does every combination of inputs produce an outcome? With 3 × 2 × 2 inputs there are 12 combinations; if your table covers 9, you have 3 gaps. Gaps in the real world become 'the system crashed' or 'it did something weird'.",
"• **Overlaps and conflicts**: can two rows match the same case with different outcomes?",
"• **Boundaries**: is £2,000 in the lower or middle band? Every boundary needs a test on, just below and just above.",
"Testing techniques that map naturally to rules:",
"• **Equivalence partitioning**: test one value per band.",
"• **Boundary value analysis**: test at and around each boundary.",
"• **Decision table testing**: one test per rule row, plus gaps.",
"Seniors also ask about **rule governance**: who owns each rule, how changes are approved, and when it takes effect (effective dates are crucial for pricing and regulation)."],
check:{q:"Your claim routing table has bands '≤£2,000' and '>£2,000 to £10,000'. Which values should boundary testing include?",o:["£1,000 and £5,000","£1,999.99, £2,000.00 and £2,000.01","Only £10,000","Random values"],a:1,why:"Test at, just below and just above each boundary.",hint:"Where do errors cluster?"}}
],
field:["Ask for the exception and override reports. Where staff override the system, you'll find rules the system doesn't know about.","Legacy code is often the only accurate source of rules. Budget time for developers to walk you through it.","Every pricing or eligibility rule needs an effective-from date. Rules change, and old cases must be evaluated under old rules."],
senior:"Build a **rulebook**: every significant rule with an ID, statement, type, source (policy, regulation), owner, effective dates, enforcement and linked tests. On regulated programmes this one artefact often matters more to auditors than everything else combined.",
res:[["Camunda: DMN tutorial","https://camunda.com/dmn/","Decision tables, hit policies and DRDs"],["Business Rules Group: Business Rules Manifesto","https://www.businessrulesgroup.org/brmanifesto.htm","Principles for independent, declarative rules"],["OMG: DMN specification","https://www.omg.org/dmn/","The official standard"]],
scenario:{title:"The eligibility engine",setup:"A lender's affordability rules live in a 10-year-old system, a policy document, and in underwriters' heads. A new regulatory rule changes how affordability is calculated for customers with variable income. The go-live date is fixed.",
steps:[
{prompt:"How do you establish the current rules?",opts:[
{t:"Triangulate the policy document, code walk-through with developers, and override data, then confirm with underwriters on real cases",s:2,fb:"Policy, code and behaviour often disagree. Triangulation shows the real rules."},
{t:"Use the policy document; it's the official version",s:0,fb:"Policies drift from implemented reality."},
{t:"Ask underwriters to write down the rules",s:1,fb:"Useful, but tacit judgement and code logic will be missing."}]},
{prompt:"You model the rules in a decision table and find 4 input combinations with no outcome. What does that mean?",opts:[
{t:"Gaps the business must decide on. Take each to the rule owner with examples and get a decision recorded",s:2,fb:"Gaps are business decisions, not technical ones."},
{t:"Developers should pick a sensible default",s:0,fb:"That makes developers the policy-setters for affordability."},
{t:"Ignore them; they're rare",s:0,fb:"Rare cases still need a regulated outcome."}]},
{prompt:"The new rule takes effect on a fixed date. Applications in progress span the date. What requirement do you add?",opts:[
{t:"Rules carry effective dates, and each application is evaluated under the rule version in force at a defined point (e.g. application date), agreed with Compliance",s:2,fb:"Effective dating and a clear evaluation point avoid inconsistent decisions."},
{t:"Switch all applications to the new rule on the date",s:1,fb:"Might be valid, but Compliance must decide, and in-flight cases need explicit handling."},
{t:"Nothing; the date is a deployment detail",s:0,fb:"Regulatory rules and in-flight cases are business decisions."}]}
],
debrief:"Triangulating rule sources, treating gaps as business decisions, and designing for effective dates are the core skills of rules analysis on regulated programmes."},
quiz:[
{q:"A business rule should be…",o:["Procedural and system-specific","Atomic, declarative and independent of systems","Written in code","Embedded in process diagrams"],a:1,why:"So it can be owned and changed by the business."},
{q:"DMN hit policy 'First' means…",o:["All matching rows are returned","The first matching row in order wins","Only one row may match","The table is invalid"],a:1,why:"Order matters with First."},
{q:"A decision requirements diagram shows…",o:["Process steps","How decisions depend on other decisions, inputs and knowledge sources","Data models","User journeys"],a:1,why:"DRDs show decision dependencies."},
{q:"With inputs of 3, 2 and 2 values, how many combinations must a complete decision table cover?",o:["7","12","6","3"],a:1,why:"3 × 2 × 2 = 12."},
{q:"Why do rules need effective dates?",o:["For reporting","So cases are evaluated under the rule in force at the right time","To save storage","For accessibility"],a:1,why:"Rules change; history must stay correct."}
],
task:{brief:"Choose a decision you know (e.g. refund approval, loan eligibility, claim routing). Write 6 atomic rules with types, then build a full decision table with at least 3 inputs, check completeness and overlaps, choose a hit policy with reasons, and list boundary test cases.",rubric:["Rules are atomic, declarative and typed","Decision table complete across all combinations","Hit policy justified","Boundary tests at, below and above each limit","Owner and effective date captured"]},
iq:{q:"How do you capture and manage complex business rules?",look:["Separates rules from process and UI","Uses decision tables or DMN","Tests for completeness, overlaps and boundaries","Governance: ownership, effective dates, change"],trap:"Rules buried in user stories or process notes with no structure or testing approach."}
},
{d:14,t:"Story mapping and slicing",min:75,
why:"Big backlogs of disconnected stories hide what users actually do and lead to releases that don't hang together. Seniors use story maps to plan coherent releases and slice work so the team delivers value every sprint.",
brief:["A flat backlog loses the user's journey.","Story mapping (Jeff Patton) arranges work by the user's activities, then slices releases horizontally.","Then you split stories so each delivers value: SPIDR and other patterns.","And INVEST to check quality."],
sections:[
{h:"Story maps",body:[
"A **story map** has:",
"• A **backbone**: the user's high-level activities left to right in narrative order (Discover, Apply, Get decision, Accept offer, Manage account).",
"• **Steps / tasks** under each activity.",
"• **Details and alternatives** below each step, ordered top to bottom by priority.",
"Then draw horizontal **release lines**. The first slice above the line is the **walking skeleton** or **minimum viable release**: the thinnest end-to-end path that delivers value and lets you learn.",
"Story maps help you:",
"• Spot gaps (a step nobody wrote stories for).",
"• Avoid building one activity to perfection while others have nothing.",
"• Talk about releases in terms of outcomes ('in release 1, a customer with a simple case can apply and get a decision online')."],
check:{q:"What's the main purpose of the first horizontal slice on a story map?",o:["Include all high-priority features","Deliver the thinnest end-to-end path that provides value and enables learning","Complete the first activity fully","Satisfy the most senior stakeholder"],a:1,why:"A walking skeleton across the whole journey beats a perfect first step with no way to finish.",hint:"End to end, thin."}},
{h:"Splitting stories well",body:[
"Stories should be small enough to finish in a few days, but each must still deliver value. Mike Cohn's **SPIDR** patterns:",
"• **Spikes**: research to reduce uncertainty, when you can't estimate yet. Time-boxed.",
"• **Paths**: split by alternative paths through the flow (pay by card vs pay by bank transfer).",
"• **Interfaces**: split by device, channel or interface (web first, app later; basic UI then rich UI).",
"• **Data**: split by data types or subsets (UK addresses first, international later).",
"• **Rules**: relax rules for an early version, then add them (validate postcode format later).",
"Other useful splits: by **workflow step**, by **happy path then exceptions**, by **operations** (create, read, update, delete), by **performance** (works first, fast later).",
"**Avoid**: horizontal splitting by technical layer (database story, API story, UI story). None delivers value alone and none can be tested by a user."],
check:{q:"Which split delivers value in each story?",o:["Story 1: database tables; Story 2: API; Story 3: screens","Story 1: pay by card; Story 2: pay by bank transfer","Story 1: design; Story 2: build; Story 3: test","Story 1: backend; Story 2: frontend"],a:1,why:"Splitting by path gives each story a usable outcome. Layer splits don't.",hint:"Could a user benefit from story 1 alone?"}},
{h:"INVEST and story quality",body:[
"Bill Wake's **INVEST** checks:",
"• **Independent**: can be delivered in any order (as far as possible).",
"• **Negotiable**: a conversation starter, not a contract.",
"• **Valuable**: delivers value to a user or the business.",
"• **Estimable**: the team understands it well enough to size it.",
"• **Small**: fits comfortably in a sprint.",
"• **Testable**: has clear acceptance criteria.",
"Remember the **three Cs** (Ron Jeffries): **Card** (the short statement), **Conversation** (the discussion that builds shared understanding), **Confirmation** (acceptance criteria). The card is the least important part.",
"Enablers, technical stories and spikes are legitimate; be honest about them rather than disguising them as user stories ('As a developer I want a database…')."],
check:{q:"In Ron Jeffries' three Cs, which is least important?",o:["Card","Conversation","Confirmation","All equal"],a:0,why:"The card is a token for the conversation; shared understanding and acceptance criteria matter more.",hint:"Which one is just a placeholder?"}}
],
field:["Build the story map with the team and the business together in one session. The conversation is the point.","If a story has more than about 7 acceptance criteria, it probably needs splitting.","When a stakeholder says 'it's all needed for release 1', walk the map with them and ask which customers could succeed with just the top slice."],
senior:"Frame releases as **outcomes** on the map: 'Release 1: first-time buyers with simple income apply and get a decision online (about 40% of volume).' This lets you negotiate scope in business terms and measure release success.",
res:[["Jeff Patton: Story mapping","https://jpattonassociates.com/story-mapping/","The original story mapping resources"],["Mike Cohn: SPIDR story splitting","https://www.mountaingoatsoftware.com/blog/five-simple-but-powerful-ways-to-split-user-stories","Five ways to split stories"],["Bill Wake: INVEST in good stories","https://xp123.com/articles/invest-in-good-stories-and-smart-tasks/","The INVEST checklist"],["Humanizing Work: Story splitting flowchart","https://www.humanizingwork.com/the-humanizing-work-guide-to-splitting-user-stories/","Detailed splitting patterns"]],
scenario:{title:"The 6-month first release",setup:"A team is building a mortgage application journey. The backlog has 180 stories. The product owner wants 'everything' in release 1, estimated at 6 months. The business wants something live in 3.",
steps:[
{prompt:"How do you approach this?",opts:[
{t:"Run a story mapping session with the PO, team and key stakeholders to lay out the journey and identify a thin first slice",s:2,fb:"The map makes the journey visible and creates a shared basis for slicing."},
{t:"Prioritise the 180 stories with MoSCoW",s:1,fb:"Prioritisation helps, but a flat list hides whether the result is a coherent journey."},
{t:"Ask the team to work faster",s:0,fb:"Not analysis."}]},
{prompt:"The map shows that 40% of applicants are employed, single-applicant, no complex income. What do you propose?",opts:[
{t:"Release 1 serves simple single-applicant cases end to end; complex cases route to advisers; joint and self-employed come in later slices",s:2,fb:"A coherent outcome for a real segment, with a safe fallback for others."},
{t:"Release 1 includes all application steps but only for the first page",s:0,fb:"Partial journeys deliver nothing."},
{t:"Release 1 is the back-office tools only",s:1,fb:"Might be valuable, but doesn't serve the customer outcome the business wants."}]},
{prompt:"A story 'Customer enters income details' is estimated at 3 sprints. How do you split it?",opts:[
{t:"By data and rules: salaried income first, then bonuses, then self-employed; basic validation first, cross-checks later",s:2,fb:"SPIDR data and rules splits, each delivering usable value."},
{t:"Into database, API and UI stories",s:0,fb:"Layer splits deliver no value independently."},
{t:"Leave it; it's one feature",s:0,fb:"A 3-sprint story hides risk and delays feedback."}]}
],
debrief:"Story mapping made the journey and a thin, valuable first slice visible. Splitting by data and rules kept each story valuable and small."},
quiz:[
{q:"The backbone of a story map is…",o:["Technical components","The user's high-level activities in narrative order","Sprint numbers","Stakeholder names"],a:1,why:"Activities left to right tell the user's story."},
{q:"In SPIDR, the 'R' stands for…",o:["Risks","Rules","Reports","Roles"],a:1,why:"Relax business rules first, add them later."},
{q:"Which split is an anti-pattern?",o:["By path","By data subset","By technical layer","By rule"],a:2,why:"Layer splits produce stories with no independent value."},
{q:"The 'E' in INVEST is…",o:["Efficient","Estimable","Essential","Easy"],a:1,why:"The team must understand it well enough to size it."},
{q:"A walking skeleton is…",o:["A minimal end-to-end implementation through the whole journey","A list of skeleton requirements","A test framework","A project plan"],a:0,why:"Thin, but complete across the journey."}
],
task:{brief:"Build a story map for a product journey you know: 5+ activities, 3+ steps each, details below. Draw two release lines with outcome statements. Then take one large story and split it three different ways using SPIDR, choosing the best with reasons.",rubric:["Backbone is user activities in order","First release is a coherent end-to-end outcome","Release outcomes are stated in business terms","Three splits using different SPIDR patterns","No layer splits; best split justified by value and learning"]},
iq:{q:"How do you break down a large feature into deliverable pieces?",look:["Story mapping or journey thinking","Value-preserving splits (SPIDR, paths, data, rules)","Avoids technical layer splits","Ties slices to outcomes and learning"],trap:"Splitting by frontend/backend/database, or 'I let the developers split it'."}
},
{d:15,t:"Acceptance criteria, BDD and Example Mapping",min:80,
why:"Ambiguous acceptance criteria are where most requirement defects are born. Seniors use concrete examples to build shared understanding before development starts, and turn those examples into tests.",
brief:["'The system should handle errors appropriately' is not an acceptance criterion.","You'll write criteria as rules and examples, using Given-When-Then where it helps.","Then Example Mapping: a 25-minute technique for exploring a story with the team.","This is specification by example: one of the highest-leverage practices a BA can bring."],
sections:[
{h:"Acceptance criteria that work",body:[
"Acceptance criteria define the conditions a story must meet to be accepted. Two common forms:",
"• **Rule-oriented**: a list of rules. 'Refunds over £500 require team leader approval.' 'Approved refunds are paid within 2 working days.'",
"• **Scenario-oriented (Gherkin)**: Given (context) / When (action) / Then (outcome).",
"Example:",
"• Given a customer has an order delivered 10 days ago",
"• When they request a refund for a damaged item",
"• Then the refund is approved automatically and they see the expected payment date",
"Good criteria are **specific** (no 'appropriately', 'quickly', 'user-friendly'), **testable**, **independent of UI implementation** where possible, and cover **happy path, alternatives, errors and edge cases**.",
"Martin Fowler notes Given-When-Then is a style of representing tests, ideally capturing behaviour rather than UI clicks."],
check:{q:"Which acceptance criterion is testable?",o:["The search is user-friendly","Errors are handled appropriately","Given no products match, when the customer searches, then they see 'No results' and three suggested categories","The page looks good"],a:2,why:"Specific context, action and observable outcome.",hint:"Could two testers agree whether it passed?"}},
{h:"Example Mapping",body:[
"**Example Mapping**, introduced by Matt Wynne (Cucumber) in 2015, is a short, structured conversation, usually 25 minutes, with the three amigos (business/BA, developer, tester). Using four colours of cards:",
"• **Yellow**: the story.",
"• **Blue**: the rules (acceptance criteria) the story must follow.",
"• **Green**: concrete examples illustrating each rule, placed under it.",
"• **Red**: questions nobody can answer yet.",
"Reading the map tells you about the story:",
"• Lots of blue cards → the story is too big; split it by rule.",
"• Lots of red cards → not ready; uncertainty must be resolved first.",
"• A rule with many examples → complex; consider splitting.",
"• Done in 25 minutes with few reds → ready for development.",
"Examples are often written as 'friends episodes': 'The one where the customer returns an item after 31 days.' Concrete, memorable, easy to test."],
check:{q:"An example mapping session ends with 9 red cards. What does that tell you?",o:["The story is ready","The story is too big","There's too much uncertainty; questions must be answered before development","The team is inexperienced"],a:2,why:"Red cards are open questions. Many of them means the story isn't ready.",hint:"Red = unanswered questions."}},
{h:"From examples to living documentation",body:[
"**Specification by example** (Gojko Adzic) uses concrete examples as the single source of truth for requirements and tests:",
"• Examples agreed in Example Mapping become Gherkin scenarios.",
"• Developers and testers automate them (with tools such as Cucumber or SpecFlow).",
"• The scenarios run continuously, so documentation can't drift from the system: **living documentation**.",
"Good Gherkin practice:",
"• Write in **business language**, not UI steps ('When the customer submits a claim', not 'When I click the blue button').",
"• **One behaviour per scenario**.",
"• Use **Scenario Outlines** with example tables for rules with many values (boundary tests).",
"• Keep Given steps to the context that matters for this behaviour.",
"BAs don't need to automate tests, but should be able to read and write good scenarios and spot bad ones."],
check:{q:"Which Gherkin step is written well?",o:["When I click the submit button on the claim form","When the customer submits a claim for £3,000","When I navigate to page 4 and press enter","When the user does stuff"],a:1,why:"Business language describing behaviour, not UI mechanics.",hint:"Behaviour, not clicks."}}
],
field:["Run Example Mapping in refinement for any story with business rules. It routinely finds misunderstandings that would have become defects.","Testers are your best allies in writing criteria. Invite them early and they'll find edge cases you'd miss.","If developers ask 'what should happen if…?' during a sprint, the criteria weren't complete. Add it to the story and learn for next time."],
senior:"Introduce Example Mapping to a team by running it on one tricky story and showing what it found. Don't mandate it; demonstrate the value. Track defects linked to misunderstood requirements before and after.",
res:[["Cucumber: Example Mapping introduction","https://cucumber.io/blog/bdd/example-mapping-introduction/","Matt Wynne's original description"],["Cucumber: Gherkin reference","https://cucumber.io/docs/gherkin/reference/","Keywords, outlines and good practice"],["Martin Fowler: Given When Then","https://martinfowler.com/bliki/GivenWhenThen.html","The style and its origins"],["Gojko Adzic: Specification by Example","https://gojko.net/books/specification-by-example/","Collaborative specification using examples"]],
scenario:{title:"The refund story",setup:"Story: 'As a customer, I want to request a refund online so I don't have to call.' The PO's acceptance criteria are: 'Customer can request a refund. Refund is processed correctly.' Refinement is tomorrow.",
steps:[
{prompt:"How do you prepare?",opts:[
{t:"Book a 25-minute Example Mapping session with a developer and tester, and come with known rules (time limits, amounts, item conditions) from the refunds policy",s:2,fb:"Prepared rules plus the three amigos will turn vague criteria into examples."},
{t:"Rewrite the criteria yourself overnight",s:1,fb:"Better criteria, but you lose the shared understanding and the edge cases the team would find."},
{t:"Accept the criteria; the PO wrote them",s:0,fb:"'Processed correctly' can't be tested."}]},
{prompt:"Mapping produces 6 rules, 15 examples and 5 red questions, including 'what about items bought with a gift card?'. What do you do?",opts:[
{t:"Split the story by rule (standard refunds first), assign owners and dates to the red questions, and keep the gift-card rule in a later story",s:2,fb:"Splitting by rule lets the team start on what's clear while questions are resolved."},
{t:"Start development and answer questions as they come up",s:0,fb:"Developers will guess, and guesses become defects."},
{t:"Hold the whole story until all questions are answered",s:1,fb:"Safe, but you block work that's ready."}]},
{prompt:"A developer writes: 'Given I'm on the refunds page, When I click Request and enter 50 in the amount box and click Submit, Then I see a green tick'. What feedback do you give?",opts:[
{t:"Rewrite in business language around the rule: 'Given an order delivered 10 days ago, When the customer requests a refund for a damaged item, Then the refund is approved automatically'",s:2,fb:"Behaviour and rules, not UI clicks; robust to UI changes."},
{t:"It's fine as long as it passes",s:0,fb:"UI-bound scenarios break whenever the screen changes and don't document the rule."},
{t:"Remove Gherkin altogether",s:0,fb:"The problem is the style, not the format."}]}
],
debrief:"Example Mapping turned vague criteria into rules and examples, revealed open questions before development, and kept scenarios focused on behaviour rather than clicks."},
quiz:[
{q:"In Example Mapping, blue cards represent…",o:["Questions","Rules","Examples","Stories"],a:1,why:"Yellow = story, blue = rules, green = examples, red = questions."},
{q:"Example Mapping was introduced by…",o:["Mike Cohn","Matt Wynne","Jeff Patton","Ken Schwaber"],a:1,why:"Matt Wynne of Cucumber, 2015."},
{q:"Lots of blue cards on a story suggests…",o:["It's ready","It's too big and should be split by rule","It needs more examples","It's a spike"],a:1,why:"Many rules = many behaviours = split."},
{q:"Living documentation means…",o:["Documents with photos","Executable specifications that stay in sync with the system because they run as tests","Wiki pages","Video walkthroughs"],a:1,why:"Automated scenarios fail if behaviour drifts."},
{q:"A Scenario Outline is useful for…",o:["Long narratives","Testing a rule across many values with an examples table","UI design","Estimation"],a:1,why:"Great for boundaries and equivalence classes."}
],
task:{brief:"Take a story you know with real business rules. Run (or simulate) an Example Mapping session: list the rules, 2–3 friends-episode examples per rule, and questions. Then write 4 Gherkin scenarios in business language, including one Scenario Outline for a boundary.",rubric:["Rules distinct from examples","Examples concrete and memorable","Questions captured with owners","Gherkin in business language, one behaviour per scenario","Scenario Outline tests boundaries correctly"]},
iq:{q:"How do you make sure developers and testers share the same understanding of a requirement?",look:["Collaborative techniques (three amigos, Example Mapping)","Concrete examples over abstract statements","Criteria cover edge cases and errors","Measures or evidence that it reduced defects"],trap:"'I write detailed specs and they read them' with no collaboration."}
},
{d:16,t:"Prioritisation and roadmaps",min:80,
why:"Senior BAs are expected to bring rigour to prioritisation: comparing options economically, handling competing executives, and turning priorities into a roadmap that communicates intent without overpromising.",
brief:["Everyone thinks their item is a priority. Your job is to make priority a transparent, defensible decision.","You'll learn MoSCoW, Kano, RICE and WSJF/Cost of Delay, and when each fits.","Then outcome-based roadmaps: Now / Next / Later.","And how to say no without making enemies."],
sections:[
{h:"Choosing a prioritisation technique",body:[
"• **MoSCoW** (Must, Should, Could, Won't this time): good for agreeing scope within a fixed timebox. DSDM recommends Musts are no more than about 60% of effort, so there's contingency. Weakness: everything becomes a Must without discipline.",
"• **Kano model**: classifies features by customer response. **Basic** (expected; absence causes dissatisfaction), **performance** (more is better), **delighters** (unexpected, cause delight), plus indifferent and reverse. Useful for product decisions; basics must come first.",
"• **RICE** (Intercom): (Reach × Impact × Confidence) ÷ Effort. Good for comparing many product ideas with data.",
"• **WSJF** (Weighted Shortest Job First, from Don Reinertsen and SAFe): Cost of Delay ÷ Job Duration (or size). Prioritises items that lose the most value per unit time relative to their size.",
"• **Cost of Delay** in SAFe is the sum of user-business value, time criticality, and risk reduction / opportunity enablement, usually scored relatively with modified Fibonacci numbers.",
"No technique replaces judgement. Use them to structure conversation and expose assumptions."],
check:{q:"Two items have equal Cost of Delay. Item A takes 2 weeks, item B takes 8 weeks. What does WSJF say?",o:["Do B first; it's bigger","Do A first; higher CoD ÷ duration","They're equal","Do both in parallel"],a:1,why:"Same cost of delay, shorter job: A has higher WSJF and delivers value sooner.",hint:"Divide CoD by duration."}},
{h:"Roadmaps that communicate intent",body:[
"Date-driven feature roadmaps become broken promises. Many product organisations now use **outcome-based roadmaps**:",
"• **Now / Next / Later** columns rather than dates. Now is committed and detailed; Later is directional.",
"• Items are **problems or outcomes** ('Reduce failed payments for direct debit customers'), not features.",
"• Each item shows the **metric** it should move.",
"• Fixed dates appear only where genuinely fixed (regulatory deadlines, contractual dates, seasonal events).",
"Different audiences need different views: the board sees outcomes and big bets; the team sees the next two to three months in detail; customers see themes.",
"A roadmap is a communication tool and a hypothesis. Review it on a set cadence (e.g. quarterly) against what you've learned."],
check:{q:"Which is an outcome-oriented roadmap item?",o:["Build a new dashboard","Migrate to a new database","Reduce failed payments for direct debit customers by 30%","Add five new fields to the form"],a:2,why:"It names a measurable change in results. The others are deliverables.",hint:"Which describes a change in results?"}},
{h:"Handling competing executives",body:[
"When three directors each say their item is top priority:",
"• **Agree criteria first**, with the sponsor: strategic fit, value, urgency (regulatory or time-critical), risk reduction, effort. Weight them.",
"• **Score transparently**, with the directors in the room or reviewing the scores.",
"• **Make capacity visible**: 'We can deliver about 4 of these 9 this quarter.' Prioritisation without capacity is a wish list.",
"• **Trade explicitly**: 'Adding this means X moves to next quarter. Who agrees?'",
"• **Escalate with a framed decision** if needed: the sponsor or portfolio board decides, with the scoring and trade-offs as evidence.",
"## Saying no well",
"• 'Not now' is more honest and acceptable than 'no'. Explain where it sits and what would change its priority.",
"• Show the requester their item against the criteria. People accept decisions they understand."],
check:{q:"Three directors each claim top priority. What should you establish first?",o:["Who is most senior","Agreed, weighted prioritisation criteria with the sponsor","Which items are easiest","A vote among developers"],a:1,why:"Agreed criteria turn a political contest into a structured decision.",hint:"Agree how to decide before deciding."}}
],
field:["If more than 60% of your scope is Must, you have no contingency. Something will slip and it'll be a Must.","Cost of Delay conversations reveal hidden urgency: 'If we're late, we miss the contract renewal' changes everything.","Keep a visible 'not now' list. It shows stakeholders they were heard."],
senior:"Use **Cost of Delay** language with executives: 'Every month we delay item A costs roughly £80k in lost renewals; item B costs £15k.' It turns opinion into economics and is the fastest way to win a prioritisation argument honestly.",
res:[["Scaled Agile: WSJF","https://framework.scaledagile.com/wsjf","Cost of Delay and Weighted Shortest Job First"],["Intercom: RICE prioritisation","https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/","Reach, Impact, Confidence, Effort"],["MoSCoW method (overview)","https://en.wikipedia.org/wiki/MoSCoW_method","MoSCoW rules including the 60% guideline"],["ProdPad: Now / Next / Later roadmaps","https://www.prodpad.com/blog/how-to-build-a-product-roadmap-everyone-understands/","Outcome-based roadmapping"]],
scenario:{title:"Nine priorities, capacity for four",setup:"Your team can deliver about 4 major items next quarter. Nine are requested: three by the Sales Director, three by Operations, two by Compliance (one with a regulatory date in 4 months), and one by the CEO's office.",
steps:[
{prompt:"Where do you start?",opts:[
{t:"Agree weighted criteria with the sponsor (value, time criticality, risk reduction, effort), with regulatory deadlines treated as constraints",s:2,fb:"Criteria first, and you correctly treat a regulatory date as a hard constraint."},
{t:"Do the CEO's item first",s:0,fb:"Seniority isn't a prioritisation method, and it might not be the most valuable."},
{t:"Give each department one item",s:0,fb:"Fair-looking but ignores value and regulation."}]},
{prompt:"Scoring with WSJF puts a Sales item first, but the regulatory item ranks fifth. What do you do?",opts:[
{t:"The regulatory item goes into the quarter as a constraint regardless of score, and WSJF ranks the rest of the capacity",s:2,fb:"Non-negotiable obligations are handled as constraints, not scored."},
{t:"Follow the WSJF ranking",s:0,fb:"Missing a regulatory deadline carries risks WSJF scores rarely capture."},
{t:"Re-score until it comes out first",s:0,fb:"Gaming the scores destroys trust in the method."}]},
{prompt:"The Operations Director has none of their three items in the quarter and is angry. How do you respond?",opts:[
{t:"Walk them through the criteria and scores, show where their items sit in Next, ask what we may have missed, and agree what would change the order",s:2,fb:"Transparent, respectful, and open to new information. They may not be happy, but they'll accept it."},
{t:"Tell them the sponsor decided",s:1,fb:"True, but it deflects rather than helping them understand."},
{t:"Squeeze in a small Ops item to keep them happy",s:0,fb:"Overcommits the team and teaches people that complaining works."}]}
],
debrief:"Criteria first, regulatory deadlines as constraints, WSJF for the rest, and transparency with those who don't get their items. That's credible, defensible prioritisation."},
quiz:[
{q:"In the Kano model, a feature whose absence causes dissatisfaction but whose presence is just expected is…",o:["A delighter","A basic (must-be) feature","A performance feature","Indifferent"],a:1,why:"Basics are expected; you get no credit for them, only blame if missing."},
{q:"RICE scores are calculated as…",o:["Reach + Impact + Confidence + Effort","(Reach × Impact × Confidence) ÷ Effort","Effort ÷ Reach","Impact × Effort"],a:1,why:"Value per unit effort, discounted by confidence."},
{q:"In SAFe, Cost of Delay combines…",o:["Cost and effort","User-business value, time criticality, and risk reduction/opportunity enablement","Story points and velocity","Budget and headcount"],a:1,why:"Three components, relatively scored."},
{q:"DSDM's guideline for Must-haves is…",o:["100% of effort","About 60% of effort maximum","10%","No limit"],a:1,why:"Leaves contingency to protect the Musts."},
{q:"A Now / Next / Later roadmap avoids…",o:["Priorities","Specific dates for uncertain work","Outcomes","Stakeholders"],a:1,why:"Dates only where genuinely fixed."}
],
task:{brief:"Take 8 real or invented backlog items. Score them with WSJF (value, time criticality, risk reduction, size), identify any constraints that override scoring, and produce a Now / Next / Later roadmap with an outcome metric per item. Write the message to the stakeholder whose items didn't make Now.",rubric:["WSJF components scored relatively and calculated correctly","Constraints (regulatory, contractual) handled outside scoring","Roadmap items are outcomes with metrics","Capacity reflected in Now","Stakeholder message is transparent and respectful"]},
iq:{q:"How do you prioritise when multiple senior stakeholders all say their requirements are top priority?",look:["Agreed criteria and decision owner","An economic technique (WSJF, CoD) used sensibly","Capacity and trade-offs made visible","Constraints handled; communication to those who lose out"],trap:"'I use MoSCoW' with no criteria, or deferring to the most senior person."}
},
{d:17,t:"Checkpoint: from discovery to a ready backlog",min:90,gate:true,
why:"Phase 3 checkpoint. You'll take a discovered problem through requirements architecture, NFRs, rules, story mapping, acceptance criteria and prioritisation to a backlog a team can start on. This is the core of most senior BA job specs.",
brief:["A single case runs across Days 11–16.","You'll make the calls a senior BA makes in the two weeks before a team starts building.","The mastery test is mixed and harder.","Pass it and you're operating at the level most senior BA roles describe."],
sections:[
{h:"The case: digital claims for a travel insurer",body:[
"A travel insurer wants customers to submit claims online (currently by post and email). Discovery found:",
"• 70% of claims are cancellation or medical; 30% are baggage and delay.",
"• 35% of claims are returned to customers for missing documents; average settlement is 24 days.",
"• Claims handlers check eligibility rules manually: policy dates, excess, exclusions, pre-existing conditions.",
"• Medical claims involve health data (special category under UK GDPR).",
"• The insurer's FCA obligations include treating vulnerable customers fairly and handling complaints within set timeframes.",
"Outcome agreed with the sponsor: **reduce average settlement from 24 to 10 days and returned claims from 35% to under 10% within 9 months.**",
"Your job: make a team of 7 ready to start sprint 1 in two weeks."],
check:{q:"Which artefact should you build first to shape release 1?",o:["A 200-page specification","A story map of the claim journey, sliced by claim type and outcome","Detailed UI designs","The test plan"],a:1,why:"A story map shows the whole journey and lets you choose a coherent first slice.",hint:"Coherent first release."}},
{h:"Making the key calls",body:[
"• **First slice**: baggage and delay claims (simpler rules, no health data, 30% of volume) end to end, or cancellation (bigger volume but more complex)? A strong answer: start with delay claims to prove the journey and document upload, while running DPIA and rules work for medical in parallel.",
"• **Rules**: eligibility (policy dates, cover type, exclusions) goes into a decision table with effective-dated rules owned by the claims manager. Gaps go to the rule owner, not developers.",
"• **NFRs**: document upload size and formats, availability around peak travel periods, accessibility (WCAG 2.2 AA), retention for health data, MFA where claim payments change bank details.",
"• **Acceptance criteria**: Example Mapping on the document-upload and eligibility stories; Gherkin scenarios for rules with boundaries (policy start dates, excess amounts).",
"• **Prioritisation**: returned claims (missing documents) are the biggest driver of delay. Guided document checklists by claim type have high Cost of Delay and small size: high WSJF.",
"• **Traceability**: outcome → epics → stories → tests, with rules traced to the policy wording and FCA obligations."],
check:{q:"Why might delay claims be a smart first slice despite lower volume?",o:["They're more profitable","Simpler rules and no health data let you prove the end-to-end journey quickly while DPIA and complex rules work proceed in parallel","The sponsor prefers them","They're easier to market"],a:1,why:"Lower risk, faster learning, and the platform pieces (upload, tracking) are reused for bigger claim types.",hint:"Risk and learning, not just volume."}},
{h:"Readiness and Definition of Ready",body:[
"Before sprint 1, a senior BA checks that the top of the backlog is genuinely ready. A practical **Definition of Ready** (used as guidance, not a gate that blocks everything):",
"• Story has a clear user, value and link to the outcome.",
"• Acceptance criteria with examples; red questions resolved or explicitly parked.",
"• Business rules referenced from the rulebook.",
"• NFRs that apply are linked.",
"• Dependencies identified (other teams, data, vendors).",
"• Small enough for a sprint; the team has discussed and sized it.",
"Aim for about 1.5–2 sprints of ready stories. Also check the transition requirements are on the plan: communications to customers, handler training, a parallel run of paper claims, and data retention for existing claims."],
check:{q:"How much ready backlog should you aim for before sprint 1?",o:["The whole product","About 1.5–2 sprints of ready stories","One story","None; refine during the sprint"],a:1,why:"Enough to flow without investing in detail that will go stale.",hint:"Flow without waste."}}
],
field:["The two weeks before a team starts are the highest-leverage two weeks of a BA's year. Protect them.","Customers can't tell you which documents an insurer needs. A dynamic checklist by claim type is usually the single biggest improvement to returned claims.","Health data changes everything: DPO in the room from day one."],
senior:"Present sprint-1 readiness to the sponsor as a one-pager: first release outcome, the slice and why, top risks (DPIA, rules gaps), what's ready, and what decisions you need from them this week.",
res:[["FCA: Consumer Duty","https://www.fca.org.uk/firms/consumer-duty","Regulatory expectations on customer outcomes"],["Scrum.org: Definition of Ready","https://www.scrum.org/resources/blog/ready-or-not-demystifying-definition-ready-scrum","Using a DoR sensibly"]],
scenario:{title:"Two weeks to sprint one",setup:"The travel claims team starts in two weeks. The sponsor wants medical claims in release 1 because they're highest value. The DPO hasn't seen the design. The claims manager says eligibility rules are 'all in the policy wording'.",
steps:[
{prompt:"What do you recommend for release 1?",opts:[
{t:"Delay and baggage claims end to end first, with DPIA and medical rules work in parallel so medical can follow in release 2 safely; show the sponsor the risk and timing trade-off",s:2,fb:"You protect the outcome and compliance, while giving the sponsor a clear path to medical claims."},
{t:"Medical claims first as the sponsor asked",s:0,fb:"Processing health data without a DPIA and with unclear rules is a significant risk."},
{t:"All claim types at once",s:0,fb:"Too much risk and no early learning."}]},
{prompt:"The policy wording turns out to be ambiguous on 'pre-existing conditions' for medical claims. What do you do?",opts:[
{t:"Build a decision table from the wording, mark ambiguous cases, and take them to the claims manager and Compliance with real examples for a recorded decision",s:2,fb:"Ambiguity in policy wording is a business and regulatory decision, not a development one."},
{t:"Let the developers interpret it",s:0,fb:"That makes developers the underwriters."},
{t:"Ask handlers what they usually do",s:1,fb:"Useful input, but practice may be inconsistent. Get a decision."}]},
{prompt:"Sprint 1 starts in 3 days. 6 stories are ready; 4 have open questions. What do you tell the team?",opts:[
{t:"Start with the 6 ready stories, list the 4 with owners and dates for their questions, and protect time to resolve them in sprint 1",s:2,fb:"Flow continues and risk is visible and owned."},
{t:"Delay sprint 1",s:0,fb:"6 ready stories is enough to start."},
{t:"Start all 10 and resolve questions as they arise",s:0,fb:"Stories with open questions become rework."}]}
],
debrief:"You sliced for learning and risk, kept ambiguous policy decisions with the business and Compliance, and started the team on genuinely ready work."},
quiz:[
{q:"Which requirement type is 'Paper claims will be accepted for 3 months after launch'?",o:["Business","Functional","Transition","Constraint"],a:2,why:"Temporary need during the move to the future state."},
{q:"For a medical claims journey, what's needed before processing health data?",o:["A story map","A DPIA, likely required for special category data at scale","A Kano analysis","A dot vote"],a:1,why:"High-risk processing triggers a DPIA."},
{q:"An eligibility decision table with gaps means…",o:["Developers should choose defaults","The rule owner must decide the missing outcomes","It's complete enough","Use hit policy Collect"],a:1,why:"Gaps are business decisions."},
{q:"Guided document checklists score high on WSJF because…",o:["They're large","They have high cost of delay (biggest cause of returned claims) and are small","The sponsor likes them","They're regulatory"],a:1,why:"High CoD, small size."},
{q:"A Definition of Ready should be used…",o:["As a rigid gate","As guidance to make sure stories are understood enough to start","Only by testers","Only for epics"],a:1,why:"It supports flow; it shouldn't block everything."},
{q:"Which Gherkin scenario tests a boundary well?",o:["Given a policy, when a claim is made, then it's processed","A Scenario Outline testing trip dates on, the day before and the day after the policy start date","When I click submit","Given the page loads"],a:1,why:"Boundaries at, below and above."}
],
task:{brief:"For the travel claims case, produce: a story map with release 1 and release 2 lines and outcome statements; a decision table for delay-claim eligibility (at least 3 inputs); 5 NFRs; Gherkin for two stories including one Scenario Outline; and a WSJF-ranked top 8 backlog.",rubric:["Release 1 is a coherent end-to-end slice with a rationale","Decision table complete with boundaries","NFRs measurable, including privacy and accessibility","Gherkin is business language with a correct outline","WSJF scored and constraints handled"]},
iq:{q:"You have two weeks to get a new team ready to start building a claims journey. What do you do?",look:["Story map and a coherent first slice","Rules, NFRs and privacy addressed early","Collaborative criteria with the three amigos","A ready backlog of 1–2 sprints with risks owned"],trap:"Writing a big specification, or starting the team with no refined stories."}
}
]);
