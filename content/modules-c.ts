import type { Module } from "./types";

export const MODULES_C: Module[] = [
  {
    id: "m10",
    num: 10,
    title: "Screening",
    short: "Radar Sweep",
    stars: 3,
    hue: 190,
    icon: "search",
    blurb:
      "Name, entity, vessel, wallet, PEP and adverse media screening — and the discipline of dispositioning hits properly.",
    lessons: [
      {
        id: "m10:name-entity",
        title: "Name & Entity Screening",
        mins: 7,
        summary: "Data quality in, decisions out. Garbage in = false-positive hell.",
        sections: [
          {
            h: "What gets screened, and when",
            p: "Screen at onboarding, continuously against list updates, and on material events (name change, new counterparty, new wallet). Coverage includes customers, beneficial owners, directors, authorised signatories and payment counterparties. Batch screening catches list updates; event screening catches new relationships.",
            bullets: ["Onboarding + ongoing + event-driven screening", "Include UBOs and controllers — lists are full of hidden owners", "Counterparty screening for transfers where required"],
          },
          {
            h: "Matching quality",
            p: "Fuzzy matching handles transliterations (Mohamed/Mohammed), name order, diacritics and OCR noise. Configure match thresholds deliberately: too strict and you miss sanctioned aliases; too loose and analysts drown. Every configuration choice should be evidenced.",
            bullets: ["Alias handling is where sanctions evasion hides", "Secondary identifiers (DOB, nationality) decide close matches", "Review the not-just-hits: sample 'near misses' for QA"],
          },
          {
            h: "Common failures",
            bullets: ["Screening the marketing name but not the legal entity name", "No re-screening after list updates", "Thresholds changed without testing or approval"],
          },
        ],
        terms: [
          { t: "Fuzzy matching", d: "Approximate string matching for name variants." },
          { t: "Batch screening", d: "Re-screening the whole base against updated lists." },
        ],
        proTip: "Name screening is the matchmaking lobby. Bad settings = everyone gets paired with 'Osama Bin Laden (disambiguation)'.",
      },
      {
        id: "m10:vessel-wallet",
        title: "Vessel & Wallet Screening",
        mins: 7,
        summary: "Ships go dark; wallets get designated. Screen both.",
        sections: [
          {
            h: "Vessel screening",
            p: "Trade finance and shipping are sanctions-evasion theatres: vessels rename, reflag, spoof AIS locations and do ship-to-ship transfers to hide origin. Screen vessels by name and IMO number against sanctions lists and track AIS gaps for high-risk corridors.",
            bullets: ["IMO numbers persist through renames — screen by IMO, not just name", "AIS dark periods in sanctioned corridors = red flag", "Ship-to-ship transfers: legitimate and evasive — context decides"],
          },
          {
            h: "Wallet screening",
            p: "OFAC designates wallet addresses directly (Tornado Cash, Lazarus, ransomware crews). Screen customer deposit/withdrawal addresses and transaction counterparties against designated-address lists and risk databases. A designated-address hit is a sanctions event, full stop.",
            bullets: ["Designated addresses are on the SDN list — same legal force as names", "Screen at onboarding and per-transaction for withdrawals", "Analytics exposure scores complement, not replace, list screening"],
          },
        ],
        terms: [
          { t: "IMO number", d: "Permanent ship identifier that survives renames." },
          { t: "AIS", d: "Automatic Identification System — vessel tracking feed." },
        ],
        proTip: "A ship turning off its AIS is the maritime version of going invisible in the lobby. Suspicious by design.",
      },
      {
        id: "m10:pep-media",
        title: "PEP & Adverse Media Screening",
        mins: 7,
        summary: "Two screens, two very different signal-to-noise problems.",
        sections: [
          {
            h: "PEP screening nuances",
            p: "PEP databases vary wildly in quality: some include every junior councillor on Earth, others miss ministers. Calibrate to your risk appetite — over-inclusion burns analyst time, under-inclusion invites findings. Screen relatives and associates where data permits, and re-screen continuously.",
            bullets: ["Define which PEP categories matter for your business", "Domestic vs foreign PEP treatment differs — encode it", "Continuous screening catches promotions and newly exposed RCAs"],
          },
          {
            h: "Adverse media screening",
            p: "Media screening sweeps negative news for allegations relevant to ML/TF and predicate crimes. The craft is weighting: allegation severity, source credibility, recency, outcome. Deduplicate aggregator noise, and remember a hit is an investigation trigger — not a verdict.",
            bullets: ["Risk-rate categories: fraud, corruption, ML, trafficking weigh most", "Exclude noise: celebrity gossip, resolved minor matters", "Document the weighting methodology, not just the outcome"],
          },
        ],
        terms: [{ t: "PEP database", d: "Commercial or internal list of politically exposed persons." }],
        proTip: "PEP lists are patch notes about who got promoted to boss-level visibility.",
      },
      {
        id: "m10:hits",
        title: "Hit Disposition & QA",
        mins: 6,
        summary: "The unglamorous workflow that keeps screening defensible.",
        sections: [
          {
            h: "The disposition workflow",
            p: "Hit → analyst review with identifiers → decision (false positive / true match / escalate) → second pair of eyes → record. True matches follow the sanctions or PEP playbook; unresolved doubts go up, not down.",
            bullets: ["Standardised decision codes make reporting possible", "Escalate uncertainty — never 'close as FP to clear the queue'", "Keep average disposition time as a monitored KPI"],
          },
          {
            h: "QA over screening",
            bullets: ["Sample closed hits monthly — including false positives", "Test list-update latency with known new designations", "Review match-threshold changes with before/after noise metrics"],
          },
        ],
        terms: [{ t: "QA sampling", d: "Independent re-review of a sample of decisions." }],
        proTip: "QA is the replay review. It exists because everyone plays worse than they think.",
      },
    ],
    quiz: [
      {
        q: "Why screen vessels by IMO number rather than name?",
        options: ["Names are too long", "IMO numbers persist through renames and reflagging", "IMO numbers are optional", "It's cheaper"],
        a: 1,
        why: "Sanctioned vessels rename; the IMO number is the stable identifier.",
      },
      {
        q: "A customer's withdrawal address is on OFAC's SDN list. This is…",
        options: ["A mild concern", "A sanctions event — block and follow sanctions procedure", "Only relevant to US banks", "Fixable by using another address"],
        a: 1,
        why: "Designated addresses carry the same force as designated names.",
      },
      {
        q: "The main quality problem with adverse media screening is…",
        options: ["Too few sources", "Signal-to-noise: allegations need weighting by severity, source, recency", "It's illegal in the EU", "It only covers newspapers"],
        a: 1,
        why: "Weighting methodology separates intelligence from aggregator noise.",
      },
      {
        q: "Closing a doubtful sanctions hit as 'false positive' to clear the queue is…",
        options: ["Efficient", "Unacceptable — escalate unresolved doubts", "Fine if senior knows later", "Standard practice"],
        a: 1,
        why: "Uncertain hits must be escalated; disposition requires genuine resolution.",
      },
      {
        q: "When should screening run?",
        options: ["Only at onboarding", "Onboarding, continuously on list updates, and on material events", "Annually", "Only for high-risk customers"],
        a: 1,
        why: "Lists and people change; screening must be continuous and event-driven.",
      },
    ],
  },
  {
    id: "m11",
    num: 11,
    title: "Internal Controls",
    short: "Base Building",
    stars: 4,
    hue: 100,
    icon: "grid",
    blurb:
      "Three Lines of Defence, the MLRO, compliance monitoring, QA, audit, governance and model validation.",
    lessons: [
      {
        id: "m11:3lod",
        title: "Three Lines of Defence",
        mins: 7,
        summary: "Who owns risk, who oversees it, who checks the checkers.",
        sections: [
          {
            h: "The model",
            p: "First line: the business itself — onboarding staff, relationship managers, operations — owns and manages risk day to day. Second line: compliance and the MLRO function set rules, monitor, advise and challenge. Third line: internal audit independently tests whether the whole system works.",
            bullets: ["1LoD executes controls; risk ownership lives here", "2LoD designs, monitors and challenges — independence required", "3LoD gives the board independent assurance"],
          },
          {
            h: "Where it breaks",
            bullets: ["Second line doing first-line work (approving its own onboarding)", "Audit sampling that never touches the risky corners", "Everyone assuming someone else checked"],
          },
          {
            h: "Making it real",
            bullets: ["RACI maps per control: who does, who checks, who owns", "Second-line monitoring plans with documented findings and remediation", "Audit reports go to the board, unfiltered"],
          },
        ],
        terms: [
          { t: "1LoD/2LoD/3LoD", d: "Business / compliance / internal audit lines of defence." },
          { t: "Assurance", d: "Independent confidence that controls work." },
        ],
        proTip: "Three lines, one health bar. If the front line face-checks bushes, compliance can't save the base.",
      },
      {
        id: "m11:mlro",
        title: "The MLRO — Duties, Power & Liability",
        mins: 8,
        summary: "The most exposed person in the building. Possibly you, one day.",
        sections: [
          {
            h: "The role",
            p: "The Money Laundering Reporting Officer receives internal suspicions, decides on reporting to the FIAU, acts as the contact point for the authorities and drives the AML/CFT programme. In Malta the MLRO must be approved, senior enough to be effective, and resourced — independence is not decorative.",
            bullets: ["Receives and assesses internal reports; decides on FIAU reporting", "Advises the board; annual report on the AML/CFT system", "Contact point for FIAU, MFSA and law enforcement"],
          },
          {
            h: "Independence and resources",
            p: "An MLRO who reports to the sales director and has no analysts is a compliance theatre prop. The FIAU expects direct board access, sufficient staff and tools, and protection from commercial pressure. Document resourcing requests — denied requests are evidence.",
            bullets: ["Direct reporting line to the board", "Budget for tools (analytics, screening) and headcount", "No retaliation for good-faith reporting — ever"],
          },
          {
            h: "Personal liability",
            bullets: ["Maltese law criminalises failure to report suspicion — including for the MLRO", "Regulators name individuals in enforcement actions", "Documented dissent protects; silence doesn't"],
          },
        ],
        terms: [
          { t: "MLRO", d: "Money Laundering Reporting Officer." },
          { t: "FIAU report", d: "Suspicious transaction report filed with Malta's FIU." },
        ],
        proTip: "The MLRO is the shot-caller. Everyone has an opinion; the MLRO has the button — and the liability.",
      },
      {
        id: "m11:monitoring-qa",
        title: "Compliance Monitoring & QA",
        mins: 7,
        summary: "The second line's daily grind: test, find, fix, retest.",
        sections: [
          {
            h: "The monitoring plan",
            p: "Compliance monitoring is a risk-based annual plan: sample onboarding files, re-review TM decisions, check screening coverage, test record keeping. Findings get owners and deadlines; remediation gets verified. A finding without a fix date is a wish.",
            bullets: ["Risk-based sampling — weight toward high-risk populations", "Findings tracked to closure with evidence", "Repeat findings = control failure, escalate to the board"],
          },
          {
            h: "TM and screening QA",
            bullets: ["Re-perform a sample of alert dispositions — agree or challenge", "QA on false positives catches systematic blindness", "Feed QA results back into scenario tuning and training"],
          },
          {
            h: "The fix loop",
            bullets: ["Root-cause the finding, not just the symptom", "Update procedures and retrain the affected staff", "Verify the fix with a follow-up sample"],
          },
        ],
        terms: [{ t: "Monitoring plan", d: "Risk-based schedule of second-line testing." }],
        proTip: "QA finds the bugs before the regulator speedruns your entire codebase.",
      },
      {
        id: "m11:governance",
        title: "Governance & Model Validation",
        mins: 7,
        summary: "Boards can't outsource accountability; models can't grade their own homework.",
        sections: [
          {
            h: "Governance that examiners can see",
            p: "The board approves the BWRA, policies, risk appetite and resourcing, and receives regular MI: STR volumes, backlog, breaches, regulatory correspondence, audit findings. Minutes are evidence. 'The board was aware' requires a paper trail showing what, when and what was decided.",
            bullets: ["Approved policies with owners and version history", "MI packs that a director can actually understand", "Training records per role, including the board"],
          },
          {
            h: "Model validation",
            p: "TM scenarios, screening matchers and CRA models are models — they need validation: does the logic do what the documentation claims, on current data, without unjustified bias? Validate at build, on material change, and periodically. For CASPs this includes blockchain-analytics vendor outputs you rely on.",
            bullets: ["Independent validation — not by the model's author", "Test on representative data; document outcomes", "Vendor reliance still requires your own due diligence"],
          },
          {
            h: "Outsourcing doesn't outsource responsibility",
            bullets: ["Retain competence in-house to oversee the provider", "Access, audit rights and exit plans in every contract", "The FIAU still holds you responsible for the outsourced control"],
          },
        ],
        terms: [
          { t: "Model validation", d: "Independent testing that a model performs as documented." },
          { t: "MI", d: "Management Information — the metrics packs boards read." },
        ],
        proTip: "Outsourcing is co-op mode. The raid still counts against your guild's record.",
      },
    ],
    quiz: [
      {
        q: "Risk ownership day-to-day sits with…",
        options: ["Internal audit", "The first line — the business itself", "The FIAU", "External consultants"],
        a: 1,
        why: "1LoD owns and manages risk; 2LoD oversees; 3LoD independently assures.",
      },
      {
        q: "Which is a red flag for MLRO independence?",
        options: ["Direct board access", "The MLRO reporting to the sales director with no analysts", "An annual report to the board", "FIAU contact-point duties"],
        a: 1,
        why: "Commercial reporting lines and zero resources undermine independence and effectiveness.",
      },
      {
        q: "A compliance finding without an owner and deadline is…",
        options: ["Complete", "A wish, not a finding", "The auditor's problem", "Acceptable if minor"],
        a: 1,
        why: "Findings must be tracked to evidenced closure.",
      },
      {
        q: "Model validation should be performed…",
        options: ["By the model's author", "Independently, at build, on material change and periodically", "Never — vendors guarantee accuracy", "Only for banks"],
        a: 1,
        why: "Independence and periodicity keep models honest.",
      },
      {
        q: "After outsourcing TM to a provider, the FIAU holds responsible…",
        options: ["The provider", "The regulated entity — you", "The board secretary", "No one"],
        a: 1,
        why: "Outsourcing transfers tasks, never regulatory responsibility.",
      },
    ],
  },
  {
    id: "m12",
    num: 12,
    title: "Risk Assessment",
    short: "Theorycrafting",
    stars: 4,
    hue: 55,
    icon: "chart",
    blurb:
      "Building CRAs, product and geography risk, transaction risk and the business-wide risk assessment that anchors everything.",
    lessons: [
      {
        id: "m12:cra",
        title: "Building a Customer Risk Assessment",
        mins: 8,
        summary: "From factor list to defensible rating — with the maths to prove it.",
        sections: [
          {
            h: "Anatomy of a CRA",
            p: "A sound CRA scores weighted risk factors across customer type, product/service, geography, delivery channel and behaviour, aggregates them under a documented methodology, and outputs a rating that changes downstream treatment. The methodology itself — weights, bands, overrides — is governed documentation.",
            bullets: ["Factor → weight → score → band → rating", "Outputs drive CDD depth, review frequency, monitoring intensity", "Overrides: allowed, approved, and rare enough to mean something"],
          },
          {
            h: "Validation and back-testing",
            p: "Do ratings predict reality? Compare CRA outputs against actual alert/STR experience: if 'low-risk' customers generate most of your reports, the model is lying. Back-test at least annually and after material change.",
            bullets: ["Correlate ratings with outcomes (alerts, cases, STRs)", "Stale models are a finding; re-calibrate with evidence", "Document every methodological change with impact analysis"],
          },
          {
            h: "CRA anti-patterns",
            bullets: ["Everything lands in 'medium' — the model has no opinion", "Factors copied from another firm's manual, weights unexplained", "Ratings that never move despite behaviour changes"],
          },
        ],
        terms: [
          { t: "Risk band", d: "Score range mapped to a rating level." },
          { t: "Back-testing", d: "Checking model outputs against actual outcomes." },
        ],
        proTip: "A CRA that rates everyone 'medium' is a difficulty selector stuck on Normal. Fix the sliders.",
      },
      {
        id: "m12:product-geo",
        title: "Product, Geography & Delivery Channel Risk",
        mins: 7,
        summary: "Not all products, places and pipes are equal.",
        sections: [
          {
            h: "Product risk",
            p: "For a CASP: privacy coins and mixer exposure outrank plain spot BTC/EUR; OTC desks and high-velocity transfer services outrank long-term custody; staking and NFT marketplaces add valuation opacity. Rate products on anonymity, velocity, cross-border reach and cash-convertibility.",
            bullets: ["Anonymity-enhancing features = highest product risk", "New products need a risk assessment before launch", "Product ratings feed the BWRA and per-customer CRAs"],
          },
          {
            h: "Geography risk",
            p: "Weight jurisdictions by FATF lists, EU high-risk lists, sanctions exposure, corruption indices and your own corridor experience. Geography risk applies to customer residence, incorporation, funding sources and transaction counterparties — all of them.",
            bullets: ["FATF grey/black lists and EU lists are mandatory inputs", "Malta's NRA adds the local lens", "Corridor risk can differ from country risk"],
          },
          {
            h: "Delivery channel risk",
            bullets: ["Non-face-to-face onboarding: mitigate with strong IDV, then document", "Intermediaries and introducers: whose CDD are you relying on?", "Pure-digital channels need compensating controls, not blind trust"],
          },
        ],
        terms: [{ t: "Delivery channel", d: "How the customer accesses the service (branch, app, intermediary)." }],
        proTip: "Channel risk is input lag — the remoter the channel, the more compensating controls you need.",
      },
      {
        id: "m12:transaction",
        title: "Transaction Risk",
        mins: 6,
        summary: "Risk lives at the transaction level too — size is only the opener.",
        sections: [
          {
            h: "Transaction-level risk factors",
            p: "Amount vs customer profile, asset type (privacy coin vs stablecoin), counterparty risk (new exchange vs sanctioned cluster), geography corridor, velocity within the relationship, and delivery context (device change, coercion indicators). Transaction risk decides real-time actions: allow, delay, block, escalate.",
            bullets: ["Deviation from the customer's own baseline is the core signal", "Counterparty risk: screen who's on the other side", "Context: new device + large amount + urgency = classic takeover setup"],
          },
          {
            h: "From risk to action",
            bullets: ["Thresholds set from BWRA appetite, not round numbers", "Real-time screening for sanctions and designated wallets", "Documented decision rules so actions are explainable later"],
          },
        ],
        terms: [{ t: "Transaction risk", d: "Per-transaction risk assessment feeding real-time controls." }],
        proTip: "Every transaction is a frame of gameplay. One weird frame deserves a replay review.",
      },
      {
        id: "m12:bra",
        title: "The Business-Wide Risk Assessment",
        mins: 8,
        summary: "The document examiners open first — make it honest.",
        sections: [
          {
            h: "What the BWRA must do",
            p: "The BWRA identifies and assesses the ML/TF risks the business faces across customers, products, geographies and channels, then sets how resources align to them. It is a legal requirement (PMLFTR, AMLR) and the anchor for policies, CRAs, scenarios and training.",
            bullets: ["Methodology documented and defensible", "Inputs: NRA, typologies, internal data (STRs, alerts), market intel", "Outputs: risk appetite statements that actually constrain behaviour"],
          },
          {
            h: "Keeping it alive",
            p: "A BWRA is a living document: refreshed at least annually and on material change — new product, new market, new typology hitting your alerts, regulatory shift (say, MiCA going live). Version history is evidence of a functioning mind, not a file.",
            bullets: ["Annual minimum refresh; event-driven updates in between", "Board approval with genuine discussion, minuted", "Trace a line from BWRA threat → scenario → alert → STR"],
          },
          {
            h: "Examiner favourites",
            bullets: ["'Show me where your BWRA changed a decision'", "'Walk me from a typology report to a monitoring scenario'", "'Who approved the risk appetite — and when?'"],
          },
        ],
        terms: [
          { t: "BWRA", d: "Business-Wide Risk Assessment." },
          { t: "Risk appetite", d: "Board-approved statement of acceptable risk levels." },
        ],
        proTip: "The BWRA is your world map. If it says the volcano region is 'low risk', everyone downstream walks into lava.",
      },
    ],
    quiz: [
      {
        q: "A healthy CRA model should…",
        options: ["Rate most customers 'medium'", "Produce ratings that predict actual alert/STR outcomes", "Never change once built", "Exclude behavioural factors"],
        a: 1,
        why: "Back-testing against outcomes is what makes a CRA defensible.",
      },
      {
        q: "Which product feature raises CASP product risk the most?",
        options: ["EUR deposits", "Anonymity enhancement (privacy coins/mixers)", "Long-term custody", "Price charts"],
        a: 1,
        why: "Anonymity directly undermines identification and tracing.",
      },
      {
        q: "Geography risk must consider…",
        options: ["Only the customer's residence", "Residence, incorporation, funding sources and counterparties", "Only FATF lists", "Only EU countries"],
        a: 1,
        why: "Money touches many jurisdictions; all of them count.",
      },
      {
        q: "The BWRA is best refreshed…",
        options: ["Every five years", "At least annually and on material change", "Only when the regulator asks", "Never — it's a snapshot"],
        a: 1,
        why: "Annual minimum plus event-driven updates keep it a living document.",
      },
      {
        q: "Which chain of logic should be traceable in a mature firm?",
        options: ["BWRA threat → monitoring scenario → alert → STR", "Marketing plan → BWRA", "STR → marketing plan", "NRA → holiday policy"],
        a: 0,
        why: "Examiners trace risk from the BWRA all the way to individual reports.",
      },
    ],
  },
  {
    id: "m13",
    num: 13,
    title: "Investigations",
    short: "Detective Mode",
    stars: 4,
    hue: 320,
    icon: "file",
    blurb:
      "Case management, evidence, narrative writing, STR quality and living happily with the regulator afterwards.",
    lessons: [
      {
        id: "m13:cases",
        title: "Case Management & Escalation",
        mins: 7,
        summary: "A case without a lifecycle is just a folder with feelings.",
        sections: [
          {
            h: "The case lifecycle",
            p: "Open → investigate → decide → report or close → archive. Each state has an owner, an SLA and a record. Case systems should link alerts, documents, screening hits and decisions into one timeline an outsider can follow years later.",
            bullets: ["SLAs by severity, with breach reporting", "One case = one narrative thread, not twenty screenshots", "Conflict checks: does the investigator know the customer?"],
          },
          {
            h: "Escalation mechanics",
            bullets: ["Escalation criteria written down before the crisis", "Timeboxed: 'senior review within 24h' not 'soon'", "MLRO independence: commercial views are inputs, not vetoes"],
          },
          {
            h: "Case hygiene",
            bullets: ["Every action stamped with author and time", "Decisions cite the evidence they relied on", "Closed cases retain the 'why not report' rationale too"],
          },
        ],
        terms: [{ t: "Case", d: "The structured investigation unit around a suspicion." }],
        proTip: "Case files are your VOD review. Future-you is the audience — be kind to them.",
      },
      {
        id: "m13:evidence",
        title: "Evidence Gathering & Narrative Writing",
        mins: 8,
        summary: "Facts first, story second, adjectives never.",
        sections: [
          {
            h: "Gathering evidence",
            p: "Collect before concluding: transaction data, on-chain trails, KYC file, communications, screening hits, third-party data. Preserve originals and metadata; note where each fact came from and when. In crypto cases, export analytics screenshots with hashes, tool versions and dates.",
            bullets: ["Source everything: system, date, extractor", "On-chain evidence: addresses, tx hashes, provider and version", "Preserve, don't curate — exculpatory material stays too"],
          },
          {
            h: "The narrative",
            p: "A good STR narrative answers who, what, when, where, how and why-suspicious in plain language: the customer's profile, the observed behaviour, why it deviates, what was ruled out, and the request to the FIU. Tight beats long — examiners and FIU analysts read hundreds.",
            bullets: ["Structure: profile → facts → analysis → suspicion → annexes", "Distinguish fact from inference — label inferences", "Include negative findings: what you checked and cleared"],
          },
          {
            h: "Narrative sins",
            bullets: ["'Customer seems shady' — observation, not analysis", "Copying alert text verbatim as 'investigation'", "Missing the ask: what should the FIU do with this?"],
          },
        ],
        terms: [
          { t: "Narrative", d: "The written analysis at the heart of a report." },
          { t: "Chain of evidence", d: "Documented provenance of every fact relied upon." },
        ],
        proTip: "Write the narrative like patch notes: what happened, what changed, why it matters.",
      },
      {
        id: "m13:str",
        title: "STR Quality & FIAU Reporting",
        mins: 8,
        summary: "The report is the product. Make it useful.",
        sections: [
          {
            h: "Maltese reporting",
            p: "Suspicion of ML/TF goes to the FIAU as the FIU, promptly and on the firm's own initiative. The report carries the suspicion, the underlying facts and the evidence. Quality matters: thin, defensive reports dilute the system and waste analyst time on both sides.",
            bullets: ["'Promptly' means days, not quarters", "Include all relevant customers and accounts, not just the obvious one", "Consent regime: certain transactions need FIAU consent before proceeding"],
          },
          {
            h: "Quality markers",
            bullets: ["Clear suspicion statement tied to specific facts", "Complete transaction schedule with dates and amounts", "On-chain identifiers where crypto is involved", "What was ruled out — shows genuine analysis"],
          },
          {
            h: "Defensive reporting is still a problem",
            bullets: ["Reporting 'just in case' with no analysis degrades the system", "But never let quality concerns become an excuse for silence", "When in doubt: escalate internally, let the MLRO decide"],
          },
        ],
        terms: [
          { t: "STR", d: "Suspicious Transaction Report to the FIAU." },
          { t: "Consent regime", d: "FIAU consent required before proceeding with certain transactions." },
        ],
        proTip: "A good STR is a well-built replay file: anyone can load it and see what you saw.",
      },
      {
        id: "m13:regulator",
        title: "Regulatory Reporting & Cooperation",
        mins: 7,
        summary: "Life after the STR: FIAU queries, MFSA visits and cross-border channels.",
        sections: [
          {
            h: "After you report",
            p: "The FIAU may come back for more: additional records, updated analysis, consent decisions. Respond fully and on time; the cooperation record matters. Internally, keep the subject in appropriate darkness — no tipping off — while business decisions (exit, restrictions) follow policy.",
            bullets: ["Track every FIAU query with deadlines and owners", "Consent decisions: document the wait and the action taken", "Relationship decisions are separate from the investigation — but informed by it"],
          },
          {
            h: "MFSA and other supervisors",
            p: "The MFSA may ask thematic questions or inspect: have the BWRA, monitoring MI, STR log and training records ready. Cooperation posture — candid, organised, quick — measurably softens outcomes.",
            bullets: ["Maintain a supervisory correspondence register", "Thematic reviews: answer what's asked, completely, once", "Never surprise your own board about regulator contact"],
          },
          {
            h: "Cross-border",
            bullets: ["Egmont Group channels connect FIUs — your STR can ripple internationally", "Group-wide sharing must respect local confidentiality rules", "Document what was shared, with whom, and on what legal basis"],
          },
        ],
        terms: [
          { t: "Egmont Group", d: "Global network of FIUs." },
          { t: "Tipping off", d: "Unlawful disclosure about reporting — still applies post-STR." },
        ],
        proTip: "Regulator relations are ranked matchmaking. Play consistently or eat the ELO penalty.",
      },
    ],
    quiz: [
      {
        q: "The correct order for a case is…",
        options: ["Decide → investigate → open", "Open → investigate → decide → report/close → archive", "Report → investigate → decide", "Archive → open → decide"],
        a: 1,
        why: "Investigation precedes decision; everything is recorded and archived.",
      },
      {
        q: "A strong STR narrative includes…",
        options: ["Adjectives about the customer's character", "Profile, facts, analysis, ruled-out alternatives and annexes", "Only the alert text", "Legal threats"],
        a: 1,
        why: "Structure and completeness make the report actionable for the FIU.",
      },
      {
        q: "'Promptly' reporting to the FIAU means…",
        options: ["Within days, not months", "Within five years", "Whenever convenient", "Only after conviction"],
        a: 0,
        why: "Suspicion must be reported without delay once formed.",
      },
      {
        q: "Exculpatory (favourable) evidence should be…",
        options: ["Deleted", "Preserved alongside the rest", "Hidden in annexes", "Only shown to defence lawyers"],
        a: 1,
        why: "Investigations preserve all relevant material — cherry-picking destroys credibility.",
      },
      {
        q: "After filing an STR, staff may tell the customer…",
        options: ["Everything — transparency first", "Nothing that reveals suspicion or reporting — tipping off is an offence", "Only if the customer is polite", "Only the MLRO's name"],
        a: 1,
        why: "Tipping off criminalises disclosure; use approved neutral responses.",
      },
    ],
  },
  {
    id: "m14",
    num: 14,
    title: "Soft Skills",
    short: "Charisma Build",
    stars: 3,
    hue: 275,
    icon: "brain",
    blurb:
      "Critical thinking, interviewing, report writing, decision documentation and reading regulation like a professional.",
    lessons: [
      {
        id: "m14:critical",
        title: "Critical Thinking & Bias Control",
        mins: 6,
        summary: "Your brain has aim assist — in the wrong direction.",
        sections: [
          {
            h: "The analyst's cognitive traps",
            p: "Confirmation bias makes you collect only evidence supporting your first impression; anchoring lets the alert text frame everything after; availability bias overweights whatever typology you saw last week. Name the traps and build rituals against them.",
            bullets: ["Write the hypothesis before deep-diving — then actively attack it", "Assign a devil's advocate on serious cases", "Ask 'what would exonerate this customer?' and go find it"],
          },
          {
            h: "Structured analysis habits",
            bullets: ["Separate facts, inferences and assumptions — label them", "Consider at least two alternative explanations", "Timebox grey zones: decide by a deadline, don't drift"],
          },
        ],
        terms: [
          { t: "Confirmation bias", d: "Favouring evidence that supports the existing belief." },
          { t: "Hypothesis testing", d: "Actively seeking disconfirming evidence." },
        ],
        proTip: "Red-team your own conclusions. If your case survives you, it might survive the FIAU.",
      },
      {
        id: "m14:interviewing",
        title: "Investigative Interviewing",
        mins: 6,
        summary: "Ask like a journalist, not like an interrogator.",
        sections: [
          {
            h: "The approach",
            p: "The goal is information, not confession. Prepare from the file, open with broad questions, let the customer talk, then drill into specifics. PEACE-style models (planning, engage, account, closure, evaluation) keep interviews professional and usable.",
            bullets: ["Open questions first: 'walk me through this transaction'", "Pin specifics: dates, amounts, counterparties, purpose", "Silence is a tool — let it sit"],
          },
          {
            h: "After the interview",
            bullets: ["Record contemporaneous notes; memory decays fast", "Test the account against the data — inconsistencies are leads", "Never reveal that a report exists or is contemplated"],
          },
        ],
        terms: [{ t: "PEACE model", d: "Structured, non-coercive interviewing framework." }],
        proTip: "Good interviews are dialogue trees. Pick the branches that reveal the map.",
      },
      {
        id: "m14:writing",
        title: "Report Writing & Decision Documentation",
        mins: 6,
        summary: "Decisions that aren't written down are decisions that didn't happen.",
        sections: [
          {
            h: "Writing that survives scrutiny",
            p: "Every material decision — onboard, escalate, report, exit, override — gets a short written record: what was decided, on what facts, by whom, when, and why the alternatives lost. Years later, under questioning, the record is the only witness left.",
            bullets: ["Lead with the decision, then the supporting facts", "Cite exhibits by reference — 'see annex B'", "Write for a hostile reader with no context"],
          },
          {
            h: "Root cause analysis",
            p: "When things go wrong (a missed case, a breach), find the system cause, not just the human one. Five Whys: the analyst missed the alert → why? queue overloaded → why? no tuning since launch → why? no owner assigned… Fix the owner problem, not just the alert.",
            bullets: ["Five Whys to reach the systemic cause", "Remediation targets the system, training targets the symptom", "Document the RCA — regulators ask for exactly this"],
          },
        ],
        terms: [{ t: "Five Whys", d: "Iterative root-cause technique." }],
        proTip: "Decision notes are save states. No save, no progress — just a very long respawn.",
      },
      {
        id: "m14:interpretation",
        title: "Regulatory Interpretation",
        mins: 6,
        summary: "How to read the rulebook without summoning a lawyer every paragraph.",
        sections: [
          {
            h: "The hierarchy of sources",
            p: "Read top-down: EU regulations and directives → national law (PMLA/PMLFTR) → FIAU Implementing Procedures → ESA guidelines → your internal policies. When layers conflict, the higher layer wins, and the FIAU's binding procedures are the practical truth for daily work.",
            bullets: ["Identify which layer each obligation comes from", "Note recitals and definitions — they do quiet legal work", "Version-control: obligations change; pin the version you relied on"],
          },
          {
            h: "When to ask",
            bullets: ["Genuine ambiguity on a material point → formal query to the FIAU/MFSA", "Document the interpretation chosen and the reasoning", "Industry fora help, but 'another firm does X' is not a legal basis"],
          },
        ],
        terms: [{ t: "Recital", d: "Contextual preamble text explaining a law's intent." }],
        proTip: "Reading regulation is lore diving: the main quest text is short; the item descriptions decide your fate.",
      },
    ],
    quiz: [
      {
        q: "The best defence against confirmation bias is…",
        options: ["Working faster", "Actively seeking disconfirming evidence and alternatives", "Trusting your gut", "Ignoring the alert text"],
        a: 1,
        why: "Structured hypothesis-testing counters the brain's filtering habits.",
      },
      {
        q: "Investigative interviews should primarily use…",
        options: ["Leading questions", "Open questions, then drilling into specifics", "Threats", "Silence only"],
        a: 1,
        why: "Open questions elicit the account; specifics pin it down.",
      },
      {
        q: "A material decision record should state…",
        options: ["Only the outcome", "What, on what facts, by whom, when, and why alternatives lost", "Only the author's name", "Nothing — verbal is fine"],
        a: 1,
        why: "The record must stand alone years later, without its author present.",
      },
      {
        q: "Five Whys is used to…",
        options: ["Interrogate customers", "Reach systemic root causes of failures", "Count STRs", "Satisfy auditors quickly"],
        a: 1,
        why: "It iterates past symptoms to the system-level cause.",
      },
      {
        q: "When legal layers conflict, daily practice follows…",
        options: ["Whatever is most convenient", "The hierarchy: EU law → national law → FIAU procedures → internal policy", "Industry rumour", "The oldest document"],
        a: 1,
        why: "Higher layers prevail; FIAU binding procedures operationalise them.",
      },
    ],
  },
];
