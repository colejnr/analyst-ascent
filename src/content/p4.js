window.AA_DAYS=(window.AA_DAYS||[]).concat([
{d:18,t:"Process analysis: BPMN, Lean and improvement",min:85,
why:"Process maps are only valuable if they reveal where time, cost and errors come from. Seniors model at the right level, quantify waste, and redesign processes rather than just drawing them.",
brief:["Most process maps describe; few diagnose.","You'll use BPMN properly: events, gateways, pools and message flows.","Then Lean: value stream mapping, the eight wastes, and flow metrics.","And DMAIC for when you need data-driven root cause analysis."],
sections:[
{h:"BPMN that people can read",body:[
"**BPMN 2.0** is the standard notation. The core you need:",
"• **Events** (circles): start, intermediate (timers, messages), end. A timer event ('wait 5 days') is often where SLAs hide.",
"• **Activities** (rounded rectangles): tasks and sub-processes. Name them verb + noun ('Assess claim').",
"• **Gateways** (diamonds): **exclusive (XOR)** one path; **parallel (AND)** all paths; **inclusive (OR)** one or more paths. Always label the outgoing flows of an exclusive gateway with the condition.",
"• **Pools and lanes**: a **pool** is a participant (your organisation, a customer, a supplier); **lanes** are roles within it. Between pools, use **message flows** (dashed), not sequence flows.",
"• **Boundary events**: attach a timer or error to a task to show what happens if it times out or fails.",
"## Levels",
"Model at the level your audience needs: a level-1 value-chain view for executives, level-2 end-to-end for programmes, level-3 detailed with exceptions for designing systems and procedures. Don't put everything on one diagram.",
"Common errors: gateways without conditions, missing end events, sequence flows crossing pools, and modelling the happy path only."],
check:{q:"A customer (external) sends documents to your claims team. How should BPMN show it?",o:["A sequence flow between lanes","A message flow between two pools","A parallel gateway","A data object only"],a:1,why:"Separate participants are separate pools, connected by message flows.",hint:"Is the customer part of your organisation's process?"}},
{h:"Lean and the value stream",body:[
"**Lean** focuses on flow and waste. The **eight wastes** (often remembered as DOWNTIME):",
"• **Defects**, **Overproduction**, **Waiting**, **Non-utilised talent**, **Transportation**, **Inventory** (work queues, backlogs), **Motion**, **Extra processing**.",
"In office processes, **waiting** dominates: work sits in queues far longer than it's being worked on.",
"**Value stream mapping (VSM)** adds data to each step:",
"• **Process time (PT)**: hands-on time.",
"• **Lead time (LT)**: elapsed time including waiting.",
"• **% complete and accurate (%C&A)**: how often the next step can proceed without rework.",
"• **Flow efficiency** = total process time ÷ total lead time. In many office processes it's under 10%.",
"• **Rolled %C&A** = multiply each step's %C&A; shows how often a case goes through cleanly.",
"Improvements usually target queues, hand-offs and rework, not making individual tasks faster."],
check:{q:"A process has 2 hours of total process time and a lead time of 10 days (80 working hours). What's the flow efficiency?",o:["25%","2.5%","80%","10%"],a:1,why:"2 ÷ 80 = 2.5%. Almost all time is waiting.",hint:"Process time ÷ lead time."}},
{h:"Root cause and redesign",body:[
"When a process has a performance problem with unclear causes, use **DMAIC** (Six Sigma): **Define** the problem and target, **Measure** the baseline, **Analyse** root causes, **Improve** with tested changes, **Control** to sustain gains.",
"Root cause tools:",
"• **Fishbone (Ishikawa)**: causes grouped by categories (people, process, technology, data, policy, environment).",
"• **Pareto analysis**: the 80/20 rule. Rank causes by frequency or cost; tackle the vital few first.",
"• **Five Whys**: drill into one cause, checked with data.",
"Redesign principles:",
"• Remove steps that add no value to the customer or a legal need.",
"• Reduce hand-offs; give one person or team end-to-end ownership.",
"• Get information right first time (fix it at the source).",
"• Move checks earlier; automate rules-based decisions; handle exceptions by exception.",
"• Design for the common case and route exceptions."],
check:{q:"A Pareto chart shows 3 of 15 rework causes account for 75% of rework. What do you do?",o:["Fix all 15 equally","Focus first on the 3 vital causes","Ignore the data","Fix the easiest ones"],a:1,why:"Pareto focuses effort on the vital few.",hint:"80/20."}}
],
field:["Staple yourself to a case: follow one real item through every step with timestamps. It's the fastest way to see waste.","Ask 'what happens on a bad day?' Exceptions drive most of the cost.","Process maps that only show the happy path get built as systems that only handle the happy path."],
senior:"Always present a process with **numbers on it**: volumes, lead times, rework rates and cost per case. A map with data is a business case; a map without data is a drawing.",
res:[["Camunda: BPMN tutorial","https://camunda.com/bpmn/","BPMN 2.0 elements with examples"],["Lean Enterprise Institute: Value stream mapping","https://www.lean.org/lexicon-terms/value-stream-mapping/","Mapping flow and waste"],["ASQ: DMAIC","https://asq.org/quality-resources/dmaic","The improvement cycle"],["ASQ: Fishbone diagram","https://asq.org/quality-resources/fishbone","Cause-and-effect analysis"]],
scenario:{title:"The 24-day onboarding",setup:"Business customer onboarding at a bank takes 24 days on average. The target is 5. The process owner blames slow credit checks. You have 3 weeks to diagnose.",
steps:[
{prompt:"How do you start?",opts:[
{t:"Pull timestamps per step for 3 months of cases and follow 5 live cases end to end, then build a value stream map with PT, LT and %C&A",s:2,fb:"Data and observation show where time actually goes."},
{t:"Speed up credit checks as the owner suggests",s:0,fb:"Acting on a hypothesis without data."},
{t:"Draw a detailed BPMN of the documented process",s:1,fb:"Useful later, but the documented process won't show where the waiting is."}]},
{prompt:"The VSM shows credit checks take 2 days, but cases wait 9 days for missing documents, which occur in 60% of cases. What's your recommendation focus?",opts:[
{t:"Get documents right first time: a dynamic checklist at application by business type, with validation before submission",s:2,fb:"Fix it at the source; this removes the biggest wait and rework loop."},
{t:"Hire more credit analysts",s:0,fb:"Credit isn't the bottleneck."},
{t:"Automate the whole process",s:1,fb:"Automating a broken process makes the waste faster."}]},
{prompt:"The process owner disputes your findings. How do you present them?",opts:[
{t:"Show the VSM with their own data and walk through two real cases together, then propose a pilot with a target measure",s:2,fb:"Their data, real cases, and a pilot make it hard to dismiss and easy to own."},
{t:"Send the analysis to their director",s:0,fb:"Going around them before persuading them destroys trust."},
{t:"Soften the findings",s:0,fb:"Diluting evidence helps nobody."}]}
],
debrief:"Data-backed value stream mapping showed waiting and rework, not the assumed bottleneck, drove lead time. Fixing information at the source beats speeding up a step."},
quiz:[
{q:"A parallel (AND) gateway means…",o:["One path is taken","All outgoing paths are taken","One or more paths","None"],a:1,why:"All branches run."},
{q:"Flow efficiency is…",o:["Lead time ÷ process time","Process time ÷ lead time","Volume ÷ staff","Cost ÷ volume"],a:1,why:"Usually very low in office processes."},
{q:"In DOWNTIME, 'I' stands for…",o:["Innovation","Inventory","Inspection","Integration"],a:1,why:"Work in queues is inventory."},
{q:"DMAIC's 'C' phase is about…",o:["Cost","Control: sustaining the improvement","Communication","Coding"],a:1,why:"Without control, processes drift back."},
{q:"Between two pools, BPMN uses…",o:["Sequence flows","Message flows","Associations only","Gateways"],a:1,why:"Sequence flows stay within a pool."}
],
task:{brief:"Map a process you know as a value stream: 6+ steps with PT, LT and %C&A (estimate if needed). Calculate flow efficiency and rolled %C&A. Build a fishbone for its main problem, a Pareto of causes, and a redesigned to-be process with 3 specific changes and expected impact.",rubric:["VSM has data per step","Flow efficiency and rolled %C&A calculated correctly","Fishbone covers multiple categories","Pareto drives focus","Redesign targets waits, hand-offs and rework"]},
iq:{q:"Tell me about a process you improved. How did you find the problem and measure the result?",look:["Used data (timestamps, volumes) not opinion","Identified waiting, rework or hand-offs","Root cause technique","Quantified before and after"],trap:"Drawing an as-is and to-be map with no data, or automating without fixing the process."}
},
{d:19,t:"Domain and data modelling",min:80,
why:"Most requirement defects in complex systems come from ambiguous terms and misunderstood data. Seniors build a shared language and a conceptual data model that the business, developers and data teams all agree on.",
brief:["'Customer' means three different things in three departments. That's where defects start.","You'll build a glossary, a conceptual model, and understand entities, relationships and cardinality.","Then domain-driven design ideas: ubiquitous language and bounded contexts.","And event storming, a workshop technique for discovering a domain fast."],
sections:[
{h:"Shared language and the glossary",body:[
"Ask three departments 'what is a customer?' and you'll often get: anyone who has ever enquired (Marketing), anyone with an active policy (Operations), the person who pays (Finance). Each definition is valid in its context, and conflating them causes reporting, integration and compliance errors.",
"A **business glossary** defines each important term: name, definition, examples, synonyms, owner, and related terms. It's the cheapest, highest-value artefact on most programmes.",
"**Domain-Driven Design** (Eric Evans) calls this the **ubiquitous language**: the same terms used in conversations, stories, models and code.",
"**Bounded contexts**: a term can legitimately mean different things in different parts of the business. Rather than forcing one definition, make the contexts explicit (Sales 'Customer' vs Billing 'Account Holder') and define how they map at the boundary. This prevents giant, compromised data models."],
check:{q:"Marketing and Finance define 'customer' differently, and both are valid. What's the best approach?",o:["Force a single definition","Make the contexts explicit, define each term, and specify how they map between contexts","Let each system decide","Ignore it"],a:1,why:"Bounded contexts acknowledge legitimate differences and make translations explicit.",hint:"Both are valid in their context."}},
{h:"Conceptual data models",body:[
"A **conceptual data model** (or domain model) shows the business entities, their key attributes, and how they relate. It's not a database design.",
"• **Entities**: things the business cares about (Customer, Policy, Claim, Payment).",
"• **Relationships** with **cardinality**: one-to-one, one-to-many, many-to-many. 'A Policy has many Claims; a Claim belongs to exactly one Policy.'",
"• **Optionality**: zero or one vs exactly one ('A Claim may have zero or many Payments').",
"• **Key attributes and identifiers**: what uniquely identifies each entity.",
"Use crow's foot notation or simple UML class diagrams. Read each relationship aloud in both directions to validate with business users: 'Can a claim ever relate to two policies?' Their answers often reveal important rules (joint policies, transferred claims).",
"Many-to-many relationships usually hide a missing entity: Customer ↔ Policy (many-to-many) becomes Customer — PolicyRole — Policy, where PolicyRole records whether they're holder, named driver or beneficiary."],
check:{q:"A model shows Customer to Policy as many-to-many. What should you look for?",o:["A database error","A hidden associative entity, such as the customer's role on the policy","Nothing","A duplicate customer"],a:1,why:"Many-to-many usually conceals an entity with its own attributes (role, start date).",hint:"What describes the link itself?"}},
{h:"Event storming",body:[
"**Event storming** (Alberto Brandolini) is a fast, visual workshop to explore a business domain:",
"• **Orange stickies**: domain events in past tense ('Claim submitted', 'Payment approved'), laid out on a timeline.",
"• **Blue**: commands that cause events ('Submit claim').",
"• **Yellow**: actors who issue commands.",
"• **Lilac/pink**: hot spots: problems, questions, disagreements.",
"• **Green**: read models (the information someone needs to make a decision).",
"• **Policies** (lilac in some variants): 'whenever X happens, then do Y' automations.",
"Start with a 'big picture' session across the whole domain, then 'process level' and 'design level' sessions. It's especially strong at surfacing disagreements between departments and finding natural bounded contexts. Developers often love it because it maps directly to event-driven designs."],
check:{q:"In event storming, domain events are written…",o:["As commands in the imperative","In the past tense, as things that happened","As user stories","As data tables"],a:1,why:"Events are facts that happened: 'Order placed'.",hint:"Something that has happened."}}
],
field:["Start a glossary on day one. Every term you hear twice with a slightly different meaning goes in it.","Reading cardinality aloud to SMEs ('so a claim can never have two policies?') finds rules nobody wrote down.","Hot spots in event storming are gold: each one is a risk, a question or a missing requirement."],
senior:"Make the glossary and domain model the **first link** in your traceability: stories, rules and interface specs use defined terms only. When the data team builds reports, they'll thank you.",
res:[["Martin Fowler: Ubiquitous language","https://martinfowler.com/bliki/UbiquitousLanguage.html","Shared language in DDD"],["Martin Fowler: Bounded context","https://martinfowler.com/bliki/BoundedContext.html","Handling different meanings in different contexts"],["EventStorming.com","https://www.eventstorming.com/","Alberto Brandolini's workshop format"],["Lucidchart: ER diagram guide","https://www.lucidchart.com/pages/er-diagrams","Entities, relationships and crow's foot notation"]],
scenario:{title:"Three versions of 'active customer'",setup:"A subscription business has three dashboards showing three different numbers of 'active customers' (412k, 389k, 455k). The CEO wants one number by the board meeting. A new CRM is being designed.",
steps:[
{prompt:"Where do you start?",opts:[
{t:"Find out how each dashboard defines 'active customer', who owns each, and what decision each supports",s:2,fb:"Different numbers usually mean different definitions serving different purposes."},
{t:"Pick the middle number",s:0,fb:"Arbitrary and hides the problem."},
{t:"Ask IT which database is correct",s:1,fb:"The data may all be correct; the definitions differ."}]},
{prompt:"Definitions differ: paid in 30 days, logged in within 90 days, and any non-cancelled subscription. What do you propose?",opts:[
{t:"Define each term precisely with owners ('paying customer', 'engaged customer', 'subscribed customer'), agree which one the board reports, and put them in the glossary",s:2,fb:"Distinct, owned definitions, each serving its purpose, with one chosen for board reporting."},
{t:"Force everyone to use one definition",s:0,fb:"Each serves a legitimate purpose; forcing one loses information."},
{t:"Leave it to the CRM vendor",s:0,fb:"A business definition is not a vendor decision."}]},
{prompt:"Designing the CRM data model, you find a customer can hold several subscriptions, and a subscription can be shared by a household. How do you model it?",opts:[
{t:"Introduce a Subscription Member entity linking Customer and Subscription with role (owner, member) and dates",s:2,fb:"The associative entity captures the role and history the business needs."},
{t:"Allow a direct many-to-many link",s:1,fb:"Works technically but loses role and date information."},
{t:"One customer per subscription only",s:0,fb:"Ignores a real business scenario."}]}
],
debrief:"Different numbers came from different valid definitions. Making them explicit and owned solved the board problem, and modelling the associative entity got the CRM right."},
quiz:[
{q:"A ubiquitous language means…",o:["Everyone speaks English","The same well-defined terms are used by business, analysts and code","Using technical jargon","A glossary only for developers"],a:1,why:"Shared terms reduce translation errors."},
{q:"A bounded context…",o:["Limits project scope","Is a part of the domain where a term has a specific, consistent meaning","Is a database","Is a sprint"],a:1,why:"Different contexts can define terms differently."},
{q:"Cardinality describes…",o:["The number of attributes","How many instances of one entity relate to another","Data quality","Security levels"],a:1,why:"One-to-one, one-to-many, many-to-many."},
{q:"In event storming, 'hot spots' mark…",o:["Completed work","Problems, questions and disagreements","Commands","Actors"],a:1,why:"They are where risk and missing requirements live."},
{q:"A conceptual data model is…",o:["A physical database design","Business entities, relationships and key attributes, independent of technology","A list of tables","A report"],a:1,why:"It's business-level."}
],
task:{brief:"For a domain you know: write 10 glossary entries (definition, example, synonyms, owner), draw a conceptual model with 6+ entities and cardinality (resolve any many-to-many), and list 10 domain events in time order with 2 hot spots.",rubric:["Glossary definitions precise with owners","Bounded contexts identified where terms differ","Cardinality and optionality correct","Many-to-many resolved with associative entities","Events in past tense with meaningful hot spots"]},
iq:{q:"How do you make sure the business and technical teams mean the same thing?",look:["Glossary or ubiquitous language","Data or domain models validated with the business","Handles different meanings via contexts","Example of a defect or reporting error prevented"],trap:"Assuming everyone understands common terms like 'customer' or 'order'."}
},
{d:20,t:"SQL and data analysis for BAs",min:90,
why:"Senior BA roles increasingly expect you to query data yourself: to size problems, validate assumptions, profile data quality and check that solutions work. You don't need to be a data engineer, but you need to be dangerous.",
brief:["SQL lets you answer your own questions in minutes instead of waiting days for a report.","You'll learn the queries BAs actually use: filtering, joins, aggregates, and window functions.","Then data profiling: finding quality problems before they become migration disasters.","Practice on the free tools in the resources."],
sections:[
{h:"The core queries",body:[
"• `SELECT ... FROM ... WHERE ...` filters rows. `ORDER BY` sorts. `LIMIT` returns the first N.",
"• `GROUP BY` with aggregates (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) summarises: e.g. claims per status.",
"• `HAVING` filters groups after aggregation (claims types with more than 100 cases). `WHERE` filters rows before.",
"• `CASE WHEN ... THEN ... ELSE ... END` creates categories (bands of claim value).",
"• `COUNT(DISTINCT customer_id)` counts unique customers.",
"## Joins",
"• `INNER JOIN`: only rows matching in both tables.",
"• `LEFT JOIN`: all rows from the left table, plus matches from the right (nulls where none). Essential for finding missing data: customers with no orders, claims with no payment.",
"• Joining on the wrong key, or one-to-many joins, can **duplicate rows** and inflate totals. Always sanity-check row counts before and after a join.",
"Example: claims without a payment after 30 days:",
"`SELECT c.claim_id FROM claims c LEFT JOIN payments p ON p.claim_id = c.claim_id WHERE p.claim_id IS NULL AND c.submitted_at < CURRENT_DATE - 30`"],
check:{q:"You want every customer, including those with no orders. Which join?",o:["INNER JOIN customers to orders","customers LEFT JOIN orders","orders INNER JOIN customers","CROSS JOIN"],a:1,why:"LEFT JOIN keeps all customers; those with no orders get nulls.",hint:"Keep everything from one side."}},
{h:"Window functions and analysis patterns",body:[
"Window functions calculate across related rows without collapsing them:",
"• `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at)`: number each customer's orders; filter to 1 for first orders.",
"• `LAG(status_time) OVER (PARTITION BY case_id ORDER BY status_time)`: previous step's timestamp, so you can calculate time between steps. This is how you build a value stream from event data.",
"• `SUM(amount) OVER (ORDER BY month)`: running totals.",
"• `RANK()` / `DENSE_RANK()`: ranking with ties.",
"Common BA analyses:",
"• **Funnels**: how many start, reach each step, and complete; where's the biggest drop?",
"• **Cohorts**: group customers by start month and track retention.",
"• **Duration analysis**: median and p90 time between steps (use percentiles, not averages).",
"• **Segmentation**: which customer types drive most volume or failures?"],
check:{q:"Which function gets the previous row's value within each case, ordered by time?",o:["SUM()","LAG()","COUNT()","MAX()"],a:1,why:"LAG returns a value from the preceding row in the window.",hint:"Look back one row."}},
{h:"Data profiling",body:[
"Before trusting data (or migrating it), profile it:",
"• **Completeness**: % nulls per column. `SELECT COUNT(*) - COUNT(email) AS missing_email FROM customers`.",
"• **Uniqueness**: duplicates on what should be unique. `SELECT email, COUNT(*) FROM customers GROUP BY email HAVING COUNT(*) > 1`.",
"• **Validity**: values outside allowed sets or formats (status codes nobody recognises, dates in the future, negative amounts).",
"• **Consistency**: the same fact agreeing across systems (customer address in CRM vs billing).",
"• **Distribution**: min, max, percentiles and frequency of values. A spike of birth dates on 01/01/1900 is a default, not real data.",
"• **Referential integrity**: orphan records (orders whose customer doesn't exist).",
"Profiling turns 'the data is bad' into specific, quantified issues that can be prioritised and fixed."],
check:{q:"Profiling shows 12% of customers have a birth date of 01/01/1900. What does this most likely indicate?",o:["Lots of very old customers","A default value used when the real date was unknown","A system clock error","Correct data"],a:1,why:"Spikes on placeholder values signal defaults masking missing data.",hint:"Is that plausible as real data?"}}
],
field:["Ask for read-only access to a reporting replica early. It's the single biggest productivity boost for a BA.","Always check row counts after joins. Silent duplication is the most common analysis error.","Bring a query result, not an opinion, to the next prioritisation meeting."],
senior:"Keep a small **query library** for your programme: volumes, funnels, durations and data quality checks. Re-run them before every steering meeting and after every release. It makes you the person with the facts.",
res:[["SQLBolt: interactive SQL lessons","https://sqlbolt.com/","Free, in-browser SQL practice"],["Mode: SQL tutorial","https://mode.com/sql-tutorial/","Beginner to advanced SQL for analysis"],["Mode: Window functions","https://mode.com/sql-tutorial/sql-window-functions/","ROW_NUMBER, LAG, running totals"],["SQLZoo","https://sqlzoo.net/","Interactive SQL exercises"]],
scenario:{title:"Is the new journey working?",setup:"A new online application journey launched 6 weeks ago. The product owner says 'completion is up'. The sponsor wants evidence before funding phase 2. You have read access to the events table: (application_id, step, event_time, channel).",
steps:[
{prompt:"What analysis do you run first?",opts:[
{t:"A funnel by step for before and after launch, with completion rate and drop-off per step, segmented by channel",s:2,fb:"A funnel shows where change happened and whether it's real across segments."},
{t:"Count total completed applications",s:1,fb:"Totals can rise just because volume rose. Rates matter."},
{t:"Ask the PO for their dashboard",s:0,fb:"Useful context, but you need independent evidence."}]},
{prompt:"Completion rate rose from 41% to 48%, but on mobile the ID verification step drops 35% of users. What do you do next?",opts:[
{t:"Use LAG to measure time on the ID step and break down failures by device and error type, then propose a targeted fix for phase 2",s:2,fb:"Drilling into the drop-off with data gives phase 2 a clear, evidenced target."},
{t:"Report 48% and move on",s:0,fb:"Misses the biggest improvement opportunity."},
{t:"Redesign the whole journey",s:0,fb:"Over-reaction; the data points to one step."}]},
{prompt:"Your join of applications to customers returns more rows than applications. What's happening?",opts:[
{t:"A one-to-many relationship (e.g. joint applicants) is duplicating rows. Check the key, aggregate or use DISTINCT appropriately",s:2,fb:"Silent duplication from joins inflates totals. Always check row counts."},
{t:"There are more applications than you thought",s:0,fb:"The join changed the count, not reality."},
{t:"The database is broken",s:0,fb:"It's your query."}]}
],
debrief:"Rates, segmentation and drill-down turned 'completion is up' into evidence plus a specific phase-2 target. And you caught a classic join error."},
quiz:[
{q:"WHERE vs HAVING: HAVING filters…",o:["Rows before aggregation","Groups after aggregation","Joins","Columns"],a:1,why:"WHERE filters rows; HAVING filters grouped results."},
{q:"To find claims with no payment, you'd use…",o:["INNER JOIN","LEFT JOIN and WHERE payment key IS NULL","GROUP BY","UNION"],a:1,why:"Classic anti-join pattern."},
{q:"ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at) helps you…",o:["Count all rows","Number each customer's rows in order, e.g. to find first orders","Sum amounts","Delete duplicates"],a:1,why:"Partition by customer, order by time."},
{q:"Which is a data quality dimension?",o:["Velocity","Completeness","Story points","Cardinality"],a:1,why:"Completeness, uniqueness, validity, consistency, accuracy, timeliness."},
{q:"Why use median or p90 for durations rather than average?",o:["It's easier","Durations are skewed; a few long cases distort the average","SQL requires it","Averages are always wrong"],a:1,why:"Skewed distributions need percentiles."}
],
task:{brief:"Complete the SQLBolt lessons 1–12 (free). Then write 5 queries for a claims dataset (tables: claims, payments, customers): claims per status; claims older than 30 days with no payment; median days to payment by claim type; each customer's first claim; and a data quality check for duplicates. Explain what each tells a stakeholder.",rubric:["Correct use of GROUP BY and aggregates","LEFT JOIN anti-join correct","Window function used correctly","Data quality check is meaningful","Each query linked to a business question"]},
iq:{q:"How do you use data in your analysis work? Give an example where data changed a decision.",look:["Queries or analyses data directly","Uses rates, segmentation and percentiles","Profiles data quality","Data changed a decision with a measurable result"],trap:"'I ask the data team for reports' with no hands-on capability, or vanity totals without rates."}
},
{d:21,t:"APIs and integration",min:85,
why:"Almost every modern change involves systems talking to each other. Integration is where projects slip: unclear contracts, unhandled failures, mismatched data. Seniors specify integrations clearly enough that two teams can build against them independently.",
brief:["You don't need to code APIs, but you must specify and question them.","You'll learn REST, JSON, status codes and the questions that expose integration risks.","Then events and messaging, idempotency, and failure handling.","And sequence diagrams to make integration flows clear."],
sections:[
{h:"REST APIs in a BA's language",body:[
"An **API** is a contract for how one system asks another for data or actions.",
"• **REST** uses HTTP: **GET** (read), **POST** (create), **PUT/PATCH** (update), **DELETE** (remove), on **resources** (`/customers/123/policies`).",
"• Data is usually **JSON**: `{\"claimId\": \"C-1009\", \"amount\": 450.00, \"status\": \"SUBMITTED\"}`.",
"• **Status codes**: 2xx success (200 OK, 201 Created), 4xx client errors (400 Bad Request, 401 Unauthorised, 403 Forbidden, 404 Not Found, 409 Conflict, 422 Unprocessable, 429 Too Many Requests), 5xx server errors (500, 502, 503 Unavailable, 504 Timeout).",
"• **OpenAPI** (Swagger) specifications document endpoints, fields, types and errors. BAs should be able to read one.",
"What a BA specifies for an integration: purpose, trigger, data fields with definitions and mapping, validation rules, volumes and timing, error handling, security (who can call it), and service levels."],
check:{q:"An API returns 429. What does it mean?",o:["Not found","Too many requests: the caller has hit a rate limit","Server error","Success"],a:1,why:"429 signals rate limiting; the caller should back off and retry later.",hint:"4xx = client side."}},
{h:"Sync, async and events",body:[
"• **Synchronous** calls: the caller waits for a response (checking a postcode). Simple, but if the other system is slow or down, the caller suffers.",
"• **Asynchronous / messaging**: the caller sends a message to a queue and carries on; the receiver processes it later. More resilient, but the user may not get an immediate answer.",
"• **Event-driven**: systems publish events ('PolicyCancelled') and others subscribe. Decouples systems; one event can drive many reactions (billing, CRM, comms).",
"• **Batch / file**: scheduled files (nightly). Still common for payments and legacy systems. Ask: what happens if the file is late, duplicated or partial?",
"Choosing between them is a business question as much as a technical one: does the user need an answer now? What happens if the other system is unavailable? How fresh must the data be?"],
check:{q:"The user needs instant confirmation of an address. Which style is most appropriate?",o:["Nightly batch file","Synchronous API call with a fallback if unavailable","Event published for later processing","Email"],a:1,why:"The user is waiting, so synchronous, but you need a fallback for outages.",hint:"Who's waiting for the answer?"}},
{h:"Failure modes and idempotency",body:[
"Integrations fail. The requirements must say what happens. Ask:",
"• **What if the other system is down?** Retry? Queue and try later? Fallback to manual? Tell the user?",
"• **What if it's slow?** Timeouts and what the user sees.",
"• **What if a request is sent twice?** (e.g. a retry after a timeout). **Idempotency** means repeating the same request has the same effect as doing it once. Payment APIs use **idempotency keys** so a retried payment isn't charged twice.",
"• **What if data is invalid?** Reject, correct, or route to an exception queue with an owner.",
"• **Ordering**: can messages arrive out of order? ('Cancelled' before 'Created'?)",
"• **Reconciliation**: how do we prove both systems agree? Daily counts and totals, with a process for breaks.",
"**Sequence diagrams** show who calls whom, in what order, including error paths. They're the clearest way to agree an integration flow across teams."],
check:{q:"A payment request times out and the system retries. What prevents a double charge?",o:["Faster servers","An idempotency key so the provider recognises the retry as the same request","A bigger timeout","Manual checks"],a:1,why:"Idempotency keys make retries safe.",hint:"Same request, same effect."}}
],
field:["Ask for the error responses, not just the success response. That's where the requirements are.","Agree the data mapping field by field in a spreadsheet with both teams. Ambiguous mapping causes most integration defects.","Every integration needs an owner for its exception queue. Unowned queues fill up silently."],
senior:"Run an **integration walkthrough** per interface with both teams: sequence diagram, mapping, errors, volumes, security and reconciliation. One hour here saves weeks in system integration testing.",
res:[["MDN: HTTP response status codes","https://developer.mozilla.org/en-US/docs/Web/HTTP/Status","Every status code explained"],["Stripe: Idempotent requests","https://docs.stripe.com/api/idempotent_requests","A real-world idempotency example"],["Swagger: What is OpenAPI?","https://swagger.io/docs/specification/about/","Reading API specifications"],["Martin Fowler: What do you mean by event-driven?","https://martinfowler.com/articles/201701-event-driven.html","Event patterns explained"]],
scenario:{title:"The double refunds",setup:"After launching a new returns service, finance finds 140 customers were refunded twice last month. The returns app calls the payments API; when the call times out after 10 seconds, it retries.",
steps:[
{prompt:"What's the likely cause?",opts:[
{t:"The payment succeeded but the response timed out, and the retry created a second refund because the request wasn't idempotent",s:2,fb:"Classic non-idempotent retry after a timeout."},
{t:"Customers clicked twice",s:1,fb:"Possible, but the timeout-retry pattern fits the evidence better. Check both."},
{t:"Finance made a mistake",s:0,fb:"Blaming without evidence."}]},
{prompt:"What requirement do you add?",opts:[
{t:"Each refund request carries a unique idempotency key; retries reuse it; the payments service returns the original result for a repeated key",s:2,fb:"Makes retries safe by design."},
{t:"Remove retries",s:0,fb:"Then genuine failures are never retried."},
{t:"Increase the timeout to 60 seconds",s:0,fb:"Reduces but doesn't eliminate duplicates, and users wait longer."}]},
{prompt:"What else should be specified to catch this kind of issue in future?",opts:[
{t:"Daily reconciliation between returns and payments with alerts on mismatches and an owned exception process",s:2,fb:"Reconciliation detects breaks regardless of cause."},
{t:"Ask finance to check manually each month",s:0,fb:"Slow and finds problems a month late."},
{t:"Nothing; the fix is enough",s:0,fb:"Other failure modes will occur."}]}
],
debrief:"Timeout-plus-retry without idempotency causes duplicates. Idempotency keys and reconciliation are the requirements that prevent and detect it."},
quiz:[
{q:"Which HTTP method typically creates a resource?",o:["GET","POST","DELETE","HEAD"],a:1,why:"POST creates; GET reads."},
{q:"A 503 status means…",o:["Not found","Service unavailable","Unauthorised","Created"],a:1,why:"Server side, temporarily unavailable."},
{q:"An idempotent operation…",o:["Is always fast","Has the same effect whether performed once or many times","Never fails","Is synchronous"],a:1,why:"Makes retries safe."},
{q:"Event-driven integration mainly offers…",o:["Instant user responses","Decoupling: many systems can react to one event independently","Less data","No failures"],a:1,why:"Publishers don't need to know subscribers."},
{q:"Reconciliation is used to…",o:["Speed up APIs","Prove two systems agree and detect breaks","Design screens","Write stories"],a:1,why:"Counts and totals compared regularly."}
],
task:{brief:"Specify one integration you know (or returns → payments): purpose, trigger, sync/async choice with reason, field mapping table (8+ fields), validation rules, 5 failure scenarios with handling, idempotency approach, security, volumes and reconciliation. Draw a sequence diagram including one error path.",rubric:["Integration style justified by business need","Mapping has definitions and transformations","Failure scenarios cover down, slow, duplicate, invalid, out-of-order","Idempotency and reconciliation specified","Sequence diagram includes an error path"]},
iq:{q:"Describe how you've specified or analysed a system integration. What went wrong, or what did you prevent?",look:["Mapping, errors, volumes, security covered","Understands sync vs async trade-offs","Failure handling, idempotency, reconciliation","Collaborated with both technical teams"],trap:"'The developers handled the integration' or only describing the happy path."}
},
{d:22,t:"Data migration and data quality",min:80,
why:"Data migration is one of the riskiest parts of any system replacement. It's routinely underestimated, and bad data on day one destroys user trust in a new system faster than any defect.",
brief:["Migration is a business project, not a technical copy.","You'll learn the migration lifecycle, mapping and transformation rules, and reconciliation.","Then data quality management: dimensions, ownership and remediation.","And cutover planning with clear go/no-go criteria."],
sections:[
{h:"The migration lifecycle",body:[
"• **Scope**: which data, how much history? Migrating 15 years of history is expensive; often only open items plus a defined history window are needed, with an archive for the rest.",
"• **Profile**: data quality in the source (Day 20 techniques). Find the problems early.",
"• **Map**: source fields to target fields, with **transformation rules** (code conversions, splitting names, merging duplicates, defaults).",
"• **Cleanse**: fix in source where possible, during transformation where necessary. Decide who owns each fix.",
"• **Trial migrations (dress rehearsals)**: several full runs into a test environment, each measured for time, errors and reconciliation.",
"• **Reconcile and validate**: counts, totals, and business validation by users on samples.",
"• **Cutover**: the final run, with a freeze, go/no-go decision and rollback plan.",
"BAs typically own or co-own scope, mapping rules, business validation and the business side of cutover."],
check:{q:"Why run several trial migrations?",o:["To use up test environments","To measure timing, find errors and prove reconciliation before the real cutover","Because the vendor requires it","To train users"],a:1,why:"Rehearsals reveal problems and timings when there's still time to fix them.",hint:"What would you rather find before go-live?"}},
{h:"Mapping and reconciliation",body:[
"A **mapping specification** lists for each target field: source field(s), transformation rule, default, validation, and owner. Pay special attention to:",
"• **Code mappings**: source status 'P' might map to 'Pending' or 'Paid' depending on product.",
"• **Splits and merges**: one source record becoming two target records, or duplicates merged (which one survives?).",
"• **Unmappable data**: values with no target equivalent. Decide: drop, map to 'other', or extend the target.",
"• **Mandatory fields** in the target with no source: default or cleanse?",
"**Reconciliation** proves completeness and accuracy:",
"• **Counts**: records in source vs target, by type, accounting for intentional exclusions.",
"• **Financial totals**: balances, sums of open amounts. Must match to the penny (or differences explained).",
"• **Sample validation**: users check real records end to end in the new system.",
"Define tolerances and the approvers before the first trial, not on cutover night."],
check:{q:"Source has 100,000 customers, target 98,500. 1,200 were intentionally excluded as closed. What do you do?",o:["Accept it","Investigate the 300 unexplained records before go-live","Assume they're duplicates","Re-run and hope"],a:1,why:"Every difference must be explained. 300 unexplained records is a reconciliation break.",hint:"100,000 − 1,200 = ?"}},
{h:"Data quality and cutover",body:[
"## Data quality management",
"• Dimensions (the UK Government Data Quality Framework uses six): **completeness, uniqueness, consistency, timeliness, validity, accuracy**.",
"• Each critical data element needs a **data owner** (accountable for quality) and **data steward** (day-to-day).",
"• Quality rules become measurable: '99% of active customers have a valid email address'.",
"• After migration, monitor quality, or the new system degrades back to the old state.",
"## Cutover planning",
"• A detailed runbook with timings, owners and checkpoints.",
"• **Go/no-go criteria** agreed in advance: reconciliation within tolerance, critical defects closed, business validation signed off, support ready.",
"• A **rollback plan** with a point of no return.",
"• Business continuity during the freeze: how do staff work while systems are down?"],
check:{q:"When should go/no-go criteria for cutover be agreed?",o:["On cutover night","Well in advance, with named decision-makers","After go-live","Never; use judgement"],a:1,why:"Agreed criteria remove pressure-driven decisions on the night.",hint:"When are people least under pressure?"}}
],
field:["Migration effort is almost always underestimated. Plan for at least three dress rehearsals.","Business users must validate migrated data on real cases. Technical reconciliation alone misses meaning errors.","'We'll clean it up after go-live' rarely happens. Fix critical quality issues before."],
senior:"Present migration as a **business risk** to steering: scope of history, data quality findings, reconciliation results per rehearsal, and go/no-go criteria. Executives who understand migration risk make better date decisions.",
res:[["UK Government Data Quality Framework","https://www.gov.uk/government/publications/the-government-data-quality-framework","Data quality dimensions and practices"],["DAMA UK: Data quality dimensions","https://www.dama-uk.org/","The data management body of knowledge community"]],
scenario:{title:"Cutover weekend",setup:"A CRM replacement is due to go live Monday. Rehearsal 3 showed: counts reconcile except 2,400 contacts; open balances differ by £18,000; and users found 6 records with wrong addresses in a sample of 200.",
steps:[
{prompt:"Before the go/no-go meeting, what do you prepare?",opts:[
{t:"Explanation and status of each break against the agreed tolerances, root causes, fixes and residual risk, with a clear recommendation",s:2,fb:"Decision-makers need facts against criteria, not just a feeling."},
{t:"Recommend go; the business wants it",s:0,fb:"Pressure isn't a criterion."},
{t:"Recommend no-go to be safe",s:1,fb:"Maybe right, but give the evidence and options, not a reflex."}]},
{prompt:"The £18,000 balance difference traces to a rounding rule on 3,000 accounts. Fixing it needs another rehearsal. What do you recommend?",opts:[
{t:"Present the options to the decision-makers: delay a week for a fix and rehearsal, or go with a documented post-go-live correction, with the customer and finance impact of each",s:2,fb:"Financial errors affect customers and audit; the decision owners must choose with full impact."},
{t:"Go live and fix it later quietly",s:0,fb:"Customer balances wrong is a serious issue."},
{t:"Adjust the target totals to match",s:0,fb:"Falsifying reconciliation."}]},
{prompt:"The decision is a one-week delay. What do you do to keep momentum?",opts:[
{t:"Communicate clearly why and the new plan, fix the rounding rule, run rehearsal 4, and extend user validation to address samples",s:2,fb:"Clear communication and using the time to reduce remaining risks."},
{t:"Wait for the developers",s:0,fb:"A senior BA uses the week."},
{t:"Re-plan for a month",s:0,fb:"Over-reaction."}]}
],
debrief:"You presented migration breaks against criteria, gave decision-makers real options, and used the delay to reduce risk. That's how cutover decisions should work."},
quiz:[
{q:"A mapping specification should include…",o:["Only field names","Source, target, transformation rule, default, validation and owner","Screen designs","Test scripts"],a:1,why:"Rules and ownership matter as much as names."},
{q:"Financial reconciliation should…",o:["Be roughly right","Match or have every difference explained","Be done after go-live","Be optional"],a:1,why:"Money errors affect customers and audit."},
{q:"Which is a UK Government data quality dimension?",o:["Velocity","Timeliness","Scalability","Usability"],a:1,why:"Completeness, uniqueness, consistency, timeliness, validity, accuracy."},
{q:"A data owner is…",o:["The DBA","Accountable for the quality of a data domain","The tester","The vendor"],a:1,why:"A business role."},
{q:"A rollback plan should include…",o:["Nothing; we won't need it","Steps, owners and a point of no return","Only technical steps","A press release"],a:1,why:"Know when rollback is no longer possible."}
],
task:{brief:"Draft a migration approach for a system you know: history scope with reasons, 10-field mapping with transformation rules, 5 data quality rules with owners, reconciliation checks (counts, totals, samples) with tolerances, and go/no-go criteria.",rubric:["History scope justified","Transformation rules handle codes, defaults and unmappable values","Quality rules measurable with owners","Reconciliation covers counts, totals and business samples","Go/no-go criteria agreed in advance with decision-makers"]},
iq:{q:"Tell me about a data migration you were involved in. What did you do to reduce the risk?",look:["Scoping and profiling early","Mapping with business rules and owners","Rehearsals and reconciliation","Go/no-go criteria and business validation"],trap:"'IT did the migration' or no mention of reconciliation."}
},
{d:23,t:"Checkpoint: the integration case",min:90,gate:true,
why:"Phase 4 checkpoint. Real programmes combine process redesign, data, integration and migration under time pressure. This case tests whether you can connect them.",
brief:["A retailer is replacing its order management system.","You'll use process analysis, data modelling, SQL thinking, integration design and migration planning together.","The mastery test is mixed and scenario-based.","Pass it to move to delivery, quality and change."],
sections:[
{h:"The case: order management replacement",body:[
"A home-furnishings retailer (online and 60 stores) is replacing a 20-year-old order management system (OMS). Context:",
"• 12% of orders need manual intervention; 'where is my order' contacts are 45% of customer service volume.",
"• Delivery promises come from a nightly stock file; promised dates are wrong for 18% of orders.",
"• The new OMS integrates with: e-commerce, store POS, warehouse management (WMS), two carriers, payments, and finance.",
"• Customers can have multiple orders, orders can have multiple deliveries, and deliveries can contain items from several orders (consolidated).",
"• Peak season starts in 5 months; the business wants the OMS live before it.",
"## Diagnosis first",
"A value stream of order-to-delivery shows most manual intervention comes from stock mismatches (nightly file) and carrier exceptions with no automated handling."],
check:{q:"Which change most directly addresses wrong delivery promises?",o:["A new website design","Near-real-time stock availability from WMS via events or API rather than a nightly file","More customer service staff","A new carrier"],a:1,why:"Promises are wrong because stock data is up to a day old.",hint:"Where does the promise come from?"}},
{h:"Data and integration design",body:[
"• **Domain model**: Customer 1—* Order; Order 1—* Order Line; Delivery *—* Order Line (consolidated deliveries) via a Shipment Item entity; Delivery *—1 Carrier.",
"• **Integration styles**: stock availability via events from WMS (near real time); carrier status via webhook events; payments via synchronous API with idempotency keys; finance via a daily batch with reconciliation.",
"• **Failure handling**: if WMS events stop, the OMS should detect staleness and fall back to conservative promises; carrier exceptions route to an owned queue with SLAs.",
"• **Data quality**: profiling shows 7% of open orders have invalid postcodes and 3% have duplicate order lines from a historic bug.",
"• **Migration**: only open orders and 2 years of history migrate; older history goes to a read-only archive. Cutover must avoid peak."],
check:{q:"Delivery to Order Line is many-to-many. How should it be modelled?",o:["Direct many-to-many","An associative Shipment Item entity with quantity","Ignore consolidation","One delivery per order"],a:1,why:"Shipment Item captures which quantities of which lines are in each delivery.",hint:"What describes the link?"}},
{h:"Planning the go-live",body:[
"• **Cutover timing**: 5 months to peak is tight. A senior BA should model options: go live 8 weeks before peak with hypercare, or delay until after peak. Going live in peak is almost never acceptable.",
"• **Transition**: phased by channel (online first, stores second) reduces risk; or by region.",
"• **Go/no-go criteria**: reconciliation of open orders and payments, carrier integration proven end to end, peak load test passed, store staff trained, support model ready.",
"• **Benefits**: fewer manual interventions, fewer 'where is my order' contacts, more accurate promises. Baseline now so you can prove it later."],
check:{q:"The best mitigation for a peak-season deadline risk is…",o:["Go live during peak","Agree go/no-go criteria and a decision date well before peak, with 'after peak' as a valid option","Skip testing","Add more developers"],a:1,why:"A clear decision point stops the programme sliding into peak.",hint:"When must the decision be made?"}}
],
field:["In retail, never go live in peak. Agree the last safe date early and make it visible.","Carrier exceptions are a hidden cost centre. Mapping them often pays for the project.","Online-first phasing usually beats store-first: easier rollback and fewer staff to train at once."],
senior:"Show steering the **last responsible moment** for the go-live decision and the criteria that will be applied. It depoliticises the date before pressure builds.",
res:[["Martin Fowler: Event-driven patterns","https://martinfowler.com/articles/201701-event-driven.html","Choosing event patterns"],["Lean Enterprise Institute: Value stream mapping","https://www.lean.org/lexicon-terms/value-stream-mapping/","Diagnosing order-to-delivery flow"]],
scenario:{title:"Five months to peak",setup:"Three months in. Integration testing shows carrier webhooks occasionally arrive out of order ('Delivered' before 'Out for delivery'). Migration rehearsal 2 left 1,100 open orders unreconciled. The Commercial Director insists on go-live 6 weeks before peak.",
steps:[
{prompt:"How should the out-of-order carrier events be handled?",opts:[
{t:"Specify that events carry timestamps and the OMS applies status by event time, ignoring older events that arrive late, with logging",s:2,fb:"Robust handling of ordering in event-driven integration."},
{t:"Ask carriers to always send in order",s:0,fb:"You can't control external systems; design for it."},
{t:"Let developers decide",s:1,fb:"They'll need input on business meaning (which status wins)."}]},
{prompt:"1,100 open orders don't reconcile. What do you do?",opts:[
{t:"Analyse them by cause (invalid postcodes, duplicate lines, mapping gaps), assign fixes and owners, and track to zero unexplained before go/no-go",s:2,fb:"Every open order is a customer. Categorise, fix and track."},
{t:"Accept them as within tolerance",s:0,fb:"Open orders are customers expecting deliveries."},
{t:"Migrate them manually after go-live",s:1,fb:"Possible as a fallback for a few, not 1,100."}]},
{prompt:"Two weeks before the go/no-go date, rehearsal 3 still has 300 unexplained orders, and the peak load test hasn't run. What do you recommend?",opts:[
{t:"Present status against criteria: two criteria not met. Options: delay to after peak, or a phased online-only go-live if criteria can be met for that scope, with risks for each",s:2,fb:"Evidence against agreed criteria, with options, for the decision owners."},
{t:"Go live; it's close enough",s:0,fb:"Ignores criteria and risks peak."},
{t:"Say nothing until the meeting",s:0,fb:"Surprises at go/no-go destroy trust."}]}
],
debrief:"You designed for real integration behaviour, treated migration breaks as customer issues, and held the go/no-go to agreed criteria with options under pressure."},
quiz:[
{q:"Why move stock availability from a nightly file to events?",o:["Cheaper","Promises use up-to-date stock, cutting wrong delivery dates","Required by law","It's trendy"],a:1,why:"Fresher data, better promises."},
{q:"Which integration should use idempotency keys?",o:["Finance daily batch","Payments API","Stock events","Website"],a:1,why:"Retried payments must not double-charge."},
{q:"Out-of-order events are best handled by…",o:["Hoping they don't happen","Applying status by event timestamp and ignoring stale events","Rejecting all events","Manual review of every event"],a:1,why:"Design for the real behaviour."},
{q:"Migrating only open orders plus 2 years of history…",o:["Loses all history","Reduces cost and risk, with older history archived read-only","Is never allowed","Is a technical decision only"],a:1,why:"A business decision balancing cost, risk and need."},
{q:"Phased go-live by channel reduces…",o:["Benefits","Risk and the number of people affected at once","Testing","Data"],a:1,why:"Smaller blast radius."},
{q:"A value stream analysis found manual intervention driven by stock mismatches. The best metric to baseline is…",o:["Number of developers","% of orders needing manual intervention and its causes","Website visits","Budget"],a:1,why:"Measure the outcome you're changing."}
],
task:{brief:"For the OMS case, produce: a domain model with cardinality; an integration table (each system: style, why, failure handling); the top 5 data quality issues with fixes and owners; go/no-go criteria; and a recommendation on go-live timing with options.",rubric:["Domain model handles consolidated deliveries correctly","Integration styles justified with failure handling","Data quality issues have owners and fixes","Go/no-go criteria specific and measurable","Go-live recommendation compares options with risks"]},
iq:{q:"Case: a retailer must replace its order management system before peak season. How would you approach the analysis?",look:["Diagnoses current problems with data first","Data model and integration design with failure handling","Migration and reconciliation","Go-live timing with criteria and phasing"],trap:"Focusing only on features, or accepting a peak-season go-live without challenge."}
}
]);
