import type { Module } from "./types";

export const MODULES_B: Module[] = [
  {
    id: "m6",
    num: 6,
    title: "Enhanced Due Diligence (EDD)",
    short: "Boss Level",
    stars: 4,
    hue: 45,
    icon: "scale",
    blurb:
      "PEPs, sanctions, adverse media, source of wealth, complex structures — the measures you apply when the risk meter glows red.",
    lessons: [
      {
        id: "m6:peps",
        title: "Politically Exposed Persons (PEPs)",
        mins: 8,
        summary: "Prominent public function comes with extra paperwork — for them and for you.",
        sections: [
          {
            h: "Who counts as a PEP?",
            p: "PEPs are individuals entrusted with prominent public functions: heads of state, ministers, MPs, senior judges, ambassadors, military brass, executives of state-owned enterprises — plus directors of international organisations. The definition extends to family members and known close associates. PEP status is a risk signal, not an accusation.",
            bullets: ["Foreign PEPs always require EDD; domestic PEPs per risk assessment", "Family members & close associates ('RCAs') inherit the treatment", "Former PEPs: risk-based, typically at least 12 months after leaving office"],
          },
          {
            h: "The EDD checklist for PEPs",
            p: "Before onboarding (and periodically after): establish source of wealth and source of funds, obtain senior management approval to commence/continue, and apply enhanced ongoing monitoring. Screening must run at onboarding and continuously — people get promoted, and relatives get discovered.",
            bullets: ["SoW + SoF established with evidence before funds flow", "Senior management approval — recorded, not verbal", "Enhanced monitoring of transactions consistent with the SoW story"],
          },
          {
            h: "Practical traps",
            bullets: ["The customer who is a PEP 'through a cousin' — RCAs are real", "State-owned enterprise executives: check ownership, not just job titles", "PEP hits need disposition: is it really the same person? Document it"],
          },
        ],
        terms: [
          { t: "PEP", d: "Politically Exposed Person." },
          { t: "RCA", d: "Family member or known close associate of a PEP." },
        ],
        proTip: "PEP onboarding is a quest with required objectives, not skippable dialogue. SoW, approval, monitoring — all three.",
      },
      {
        id: "m6:sanctions-media",
        title: "Sanctions & Adverse Media in EDD",
        mins: 7,
        summary: "When the name rings a bell: hits, headlines and how to weigh them.",
        sections: [
          {
            h: "Sanctions hits during onboarding",
            p: "A potential sanctions match on an applicant is a hard stop until dispositioned. True matches mean refusal and, where assets are involved, freezing and reporting under the applicable sanctions regime. Fuzzy matches are normal — names collide; dispositioning exists for this.",
            bullets: ["No funds movement while a live hit is unresolved", "Two-eyes disposition, evidencing why a match is or isn't the person", "True match → sanctions officer + regulatory reporting path"],
          },
          {
            h: "Adverse media as an EDD trigger",
            p: "Negative news is risk intelligence with a quality problem. Assess severity of allegation, recency, source credibility, whether proceedings concluded, and relevance to ML/TF. A decade-old dismissed case weighs differently from an active fraud investigation. Give the customer a chance to explain — then decide.",
            bullets: ["Weight: allegation type × status × source × recency", "Distinguish investigative journalism from clickbait aggregators", "Document the weighing — 'found nothing concerning' is not a weighing"],
          },
          {
            h: "When does media alone justify EDD or exit?",
            bullets: ["Active criminal proceedings for financial crime → EDD at minimum", "Pattern of allegations across credible sources → reconsider the relationship", "Single uncorroborated blog post → note, monitor, move on"],
          },
        ],
        terms: [
          { t: "Adverse media", d: "Negative news screening for risk-relevant allegations." },
          { t: "Disposition", d: "Documented decision on a screening hit." },
        ],
        proTip: "Adverse media is player reports. Some are legit, some are griefing — review the replay before you ban.",
      },
      {
        id: "m6:sowsof",
        title: "Source of Wealth vs Source of Funds",
        mins: 7,
        summary: "Two questions, one answer each — with receipts.",
        sections: [
          {
            h: "The distinction",
            p: "Source of Funds: where the money in this transaction came from (sale of a property, exchange withdrawal, salary). Source of Wealth: how the customer's overall net worth was generated (career, business ownership, inheritance, investments). EDD requires both. A clean SoF on dirty SoW is still dirty.",
            bullets: ["SoF is transaction-level; SoW is portfolio-level", "Evidence: statements, contracts, filings — not narratives alone", "The story must fit the customer's age, career and geography"],
          },
          {
            h: "Corroboration ladder",
            bullets: ["Tier 1: independent third-party documents (bank statements, tax returns)", "Tier 2: verifiable records the customer controls (exchange history, on-chain trails)", "Tier 3: declarations — weakest; never sufficient alone for high risk"],
          },
          {
            h: "Red flags",
            bullets: ["Wealth appears suddenly with no activity history", "Funds routed through unrelated third parties 'as a favour'", "Documents that look templated or internally inconsistent", "Customer knows the compliance script suspiciously well"],
          },
        ],
        terms: [
          { t: "SoW", d: "Origin of the customer's total wealth." },
          { t: "SoF", d: "Origin of funds in the specific transaction." },
        ],
        proTip: "SoW is the player's whole career stat sheet. SoF is this one match. Check both.",
      },
      {
        id: "m6:complex",
        title: "Complex Structures & High-Risk Customers",
        mins: 7,
        summary: "Trusts, shells, nominees and customers whose profiles scream for a closer look.",
        sections: [
          {
            h: "Complex ownership structures",
            p: "Multi-layer holdings, trusts stacked on foundations, nominee arrangements across secrecy jurisdictions — complexity is legitimate for some families and businesses, but it is also the standard ML toolkit. Your job: understand the commercial rationale. If the structure only makes sense as concealment, it doesn't make sense.",
            bullets: ["Ask 'why this structure?' and 'why this jurisdiction?' at every layer", "Trusts: identify all parties and controllers, not just the trustee", "Complexity + secrecy + no rationale = EDD or decline"],
          },
          {
            h: "High-value and high-risk occupations",
            p: "High-value customers merit proportionate EDD (size amplifies impact). Certain occupations carry elevated risk: cash-intensive businesses, dealers in high-value goods, money-services, gambling operators — and, increasingly, influencers and OTC crypto brokers whose income is opaque.",
            bullets: ["Cash-intensive: verify turnover against plausible volumes", "High-value goods dealers: watch for round-tripping of assets", "Opaque-income profiles need stronger SoW evidence"],
          },
          {
            h: "Proportionality",
            bullets: ["EDD measures must match the specific risk, not be a blanket ritual", "Senior management stays accountable — approval means ownership", "Exit decisions also need rationale, approval and record"],
          },
        ],
        terms: [
          { t: "Shell company", d: "Entity with no real operations, existing to move or hide value." },
          { t: "High-risk third country", d: "Jurisdiction with strategic AML deficiencies (FATF/EU lists)." },
        ],
        proTip: "If the org chart looks like a raid-boss skill tree, treat it like one.",
      },
    ],
    quiz: [
      {
        q: "Onboarding a foreign PEP requires…",
        options: ["Nothing special", "SoW/SoF evidence + senior management approval + enhanced monitoring", "A police certificate", "Refusal — PEPs are banned"],
        a: 1,
        why: "Being a PEP isn't prohibited; the EDD trio is mandatory.",
      },
      {
        q: "A sanctions hit during onboarding means…",
        options: ["Proceed and note it", "Hard stop until dispositioned; true match → refuse/freeze/report", "Ask the customer to change their name", "Report to the press"],
        a: 1,
        why: "No funds may move while a live hit is unresolved; true matches trigger freezing/reporting.",
      },
      {
        q: "Which weighs most heavily in adverse media assessment?",
        options: ["Volume of articles", "Severity, credibility, status and recency of allegations", "The headline's capital letters", "Google rank"],
        a: 1,
        why: "Quality factors determine whether the media actually changes the risk picture.",
      },
      {
        q: "SoW differs from SoF because SoW…",
        options: ["Describes this transaction only", "Explains how total net worth was generated", "Is optional under EDD", "Only applies to cash"],
        a: 1,
        why: "SoW is the portfolio-level story; SoF is transaction-level.",
      },
      {
        q: "A structure that only makes sense as concealment should…",
        options: ["Be accepted with a disclaimer", "Lead to EDD or decline, documented", "Be ignored if funds are small", "Be reported to the customer's lawyer"],
        a: 1,
        why: "Unexplained complexity is a core ML risk factor — act and document.",
      },
    ],
  },
  {
    id: "m7",
    num: 7,
    title: "Transaction Monitoring",
    short: "The Grind",
    stars: 5,
    hue: 300,
    icon: "radar",
    blurb:
      "Scenarios, alert triage, behavioural analysis, velocity and networks — and how analysts decide between false positive and SAR.",
    lessons: [
      {
        id: "m7:scenarios",
        title: "Monitoring Scenarios & Alert Generation",
        mins: 9,
        summary: "Rules, thresholds and the art of not drowning your own analysts.",
        sections: [
          {
            h: "How alerts are born",
            p: "Monitoring systems run scenarios against transaction data: threshold rules ('cash deposit > €10,000'), behavioural rules ('volume 5× 90-day average'), and list/screening events. Each fired rule creates an alert; an analyst (or a well-governed model) decides whether it becomes a case.",
            bullets: ["Scenarios must trace back to your BWRA threats", "Thresholds without behavioural context = noise machines", "Alert lifecycle: alert → triage → case → decision → report/close"],
          },
          {
            h: "Tuning without cheating",
            p: "Tuning adjusts thresholds and suppressions so alerts are worth investigating. Legitimate tuning is evidenced and approved; 'tuning' that exists only to shrink the backlog is a supervisory horror story. Backlog and false-positive rates are KPIs, not enemies.",
            bullets: ["Every suppression needs rationale, owner and expiry", "Test changes on historical data before going live", "Document who approved each scenario change and why"],
          },
          {
            h: "The alert-to-case funnel",
            bullets: ["Triage: quick disposition of obvious false positives", "Case: anything needing investigation gets a case with SLA", "Escalation paths defined before you need them"],
          },
        ],
        terms: [
          { t: "Scenario", d: "A detection rule or model that generates alerts." },
          { t: "False positive", d: "Alert with no underlying suspicion after review." },
          { t: "Tuning", d: "Adjusting detection logic based on evidenced analysis." },
        ],
        proTip: "An untuned scenario library is like playing with inverted controls — technically functional, practically unplayable.",
      },
      {
        id: "m7:behaviour",
        title: "Behavioural, Velocity & Network Analysis",
        mins: 8,
        summary: "Baselines, speed-runs and spider webs — reading patterns instead of amounts.",
        sections: [
          {
            h: "Behavioural analysis",
            p: "Each customer gets an implicit or explicit baseline: typical volumes, frequencies, counterparties, geographies, asset types. Monitoring flags deviation from the customer's own normal, not just from global thresholds. A €2,000 transfer is noise for a whale and a boss fight for a dormant student account.",
            bullets: ["Profile first: expected products, volumes, corridors", "Deviation = change in amount, frequency, counterparties or geography", "Dormant account activation is a classic re-activation pattern"],
          },
          {
            h: "Velocity & threshold monitoring",
            p: "Velocity looks at speed: how much moved how fast. Rapid in-and-out with little residual balance (pass-through) is layering's fingerprint. Threshold monitoring watches cumulative amounts against reporting or risk limits — useful, but trivially evaded by structuring, so pair it with pattern rules.",
            bullets: ["Pass-through: funds in ≈ funds out within hours/days", "Cumulative thresholds catch what single-transaction rules miss", "Round-number clustering suggests automation or intent"],
          },
          {
            h: "Network analysis",
            bullets: ["Find hubs: accounts receiving from many and paying to many (mule herding)", "Fan-out/fan-in shapes reveal coordination between accounts", "Shared devices, IPs or wallets link seemingly unrelated customers"],
          },
        ],
        terms: [
          { t: "Velocity", d: "Speed/throughput of funds — a layering indicator." },
          { t: "Baseline", d: "The customer's normal behaviour profile." },
          { t: "Network analysis", d: "Mapping relationships and flows between entities." },
        ],
        proTip: "Network analysis is the kill cam. It shows you the whole lobby, not just your screen.",
      },
      {
        id: "m7:typologies-tm",
        title: "Structuring, Smurfing, Layering & Mule Networks in TM Data",
        mins: 8,
        summary: "What the classics look like in a transaction feed.",
        sections: [
          {
            h: "Structuring & smurfing",
            p: "Structuring splits value into sub-threshold chunks; smurfing adds multiple people/accounts doing it. In data: repeated amounts just under limits, multiple deposits across branches or accounts, third parties funding one beneficiary.",
            bullets: ["9,800 / 9,900 / 9,950 patterns — the oldest trick, still shipping", "Multiple unrelated senders → one beneficiary = smurf network", "Look across customers, not just within one account"],
          },
          {
            h: "Layering patterns",
            p: "Chains of transfers with no economic purpose: U-turns (A→B→A), round-trips through related entities, conversion cascades (EUR→BTC→ETH→USDT→fiat elsewhere). In crypto, add chain hops, bridge crossings and mixer exposure to the same logic.",
            bullets: ["U-turns and circular flows", "Conversion chains across assets/chains", "Funds touching high-risk clusters then 'cleaning' at an exchange"],
          },
          {
            h: "Mule accounts",
            bullets: ["Recruited individuals: young profiles, sudden activity spikes", "Money arrives and leaves same-day to a different beneficiary", "Mules often don't know — the recruiter is the target of the report"],
          },
        ],
        terms: [
          { t: "Structuring", d: "Splitting transactions to evade thresholds." },
          { t: "Mule", d: "Person whose account moves criminal funds, often unwittingly." },
        ],
        proTip: "Mules are the NPC escorts of money laundering — escorting value they'll never keep.",
      },
      {
        id: "m7:decisions",
        title: "Analyst Decisions: FP, TP, Escalation & the SAR/STR",
        mins: 9,
        summary: "The decision framework that separates analysts from button-clickers.",
        sections: [
          {
            h: "False positive vs true positive",
            p: "A false positive is an alert with no suspicion after reasonable review — document why, fast. A true positive is an alert that survives investigation as genuine suspicion. Between them lives the grey zone: 'can't determine' is not 'no suspicion' — unexplained strangeness may itself be the suspicion.",
            bullets: ["FP: evidence-based closure in the case notes", "TP: escalate to the MLRO with a narrative and exhibits", "Grey zone: gather one more data point, set a deadline, then decide"],
          },
          {
            h: "Escalation discipline",
            p: "Escalation is a defined path, not a panic button: analyst → senior analyst → MLRO, with timeboxes. Escalate early when in doubt — the MLRO decides on reporting, and the law protects good-faith reporting far more than silence.",
            bullets: ["SLAs per severity; breaches are monitored", "The MLRO is independent — escalation lines bypass commercial pressure", "No customer contact about the alert. Ever. (Tipping off.)"],
          },
          {
            h: "STR/SAR decision making",
            bullets: ["The test is suspicion, not proof — low threshold, honest belief", "Quality over quantity: a thin report wastes FIU resources", "Record the decision either way: report, or not-report with reasons", "After reporting: no tipping off, cooperate with the FIAU, preserve records"],
          },
        ],
        terms: [
          { t: "STR/SAR", d: "Suspicious Transaction/Activity Report to the FIU." },
          { t: "Escalation", d: "Formal hand-up of a case to senior decision-makers." },
          { t: "Tipping off", d: "Disclosing that suspicion/reporting exists — a criminal offence." },
        ],
        proTip: "Your case notes are the replay file. If it's not in the notes, it didn't happen in the match.",
      },
    ],
    quiz: [
      {
        q: "Legitimate scenario tuning requires…",
        options: ["Deleting the noisiest rules quietly", "Evidence, testing, approval and documentation", "Analyst vote", "Vendor default settings"],
        a: 1,
        why: "Supervisors expect tuning to be governed: why, tested how, approved by whom.",
      },
      {
        q: "Funds arrive and leave an account within 24 hours with near-zero residual, repeatedly. This pattern is…",
        options: ["Efficient treasury management, obviously", "Pass-through layering / possible mule activity", "Structuring", "Integration"],
        a: 1,
        why: "Rapid in-and-out with no economic residue is the classic pass-through signature.",
      },
      {
        q: "Repeated deposits of €9,850 from several unrelated people into one account indicate…",
        options: ["Coincidence", "Smurfing/structuring network", "A payroll", "High-risk investing"],
        a: 1,
        why: "Sub-threshold amounts plus multiple senders = coordinated structuring.",
      },
      {
        q: "The legal threshold for filing an STR is…",
        options: ["Proof beyond reasonable doubt", "Suspicion — an honest belief that does not require proof", "A court order", "Three separate alerts"],
        a: 1,
        why: "Suspicion is a low threshold; waiting for proof misses the point of the regime.",
      },
      {
        q: "A customer calls to ask why their transfer is delayed during a live investigation. You…",
        options: ["Explain the alert honestly", "Say nothing about the alert/report — tipping off is an offence", "Hint they should move banks", "Post about it anonymously"],
        a: 1,
        why: "Disclosing that suspicion exists is tipping off; use approved, neutral responses.",
      },
    ],
  },
  {
    id: "m8",
    num: 8,
    title: "Financial Crime Typologies",
    short: "Bestiary",
    stars: 4,
    hue: 15,
    icon: "flag",
    blurb:
      "The enemy bestiary: trafficking, scams, pig butchering, ransomware, darknet markets, TBML and more — with their red flags.",
    lessons: [
      {
        id: "m8:trafficking",
        title: "Human & Drug Trafficking Red Flags",
        mins: 7,
        summary: "Cash-heavy, movement-heavy, misery-heavy. Learn the tells.",
        sections: [
          {
            h: "Human trafficking signals",
            p: "Trafficking finances leave traces: multiple people funded by one controller, victims' wages collected by others, payments to recruitment agencies in source countries, transport and document-forgery costs. At CASPs, watch victims cashing out under another person's direction.",
            bullets: ["One device/IP controlling several accounts", "Wages routed to a third party, not the earner", "Clusters of accounts opened together with shared documents"],
          },
          {
            h: "Drug trafficking signals",
            p: "Classic drug-money patterns: structured cash deposits, round-number transfers between dealers and suppliers, use of money mules, and — in crypto — darknet market proceeds moving to exchanges. Street-level dealing is cash; wholesale moves through accounts and coins.",
            bullets: ["Cash intensity inconsistent with the declared business", "Counterparties in known source/transit geographies", "On-chain exposure to darknet-flagged clusters"],
          },
          {
            h: "Why typology knowledge matters",
            bullets: ["Scenarios are built from typologies — know the source material", "Narratives cite typology patterns to give the FIU context", "FIAU and FATF typology reports are your patch notes"],
          },
        ],
        terms: [
          { t: "Typology", d: "A recurring pattern of financial crime." },
          { t: "Red flag", d: "An indicator that may signal illicit activity." },
        ],
        proTip: "Typologies are enemy attack patterns. Learn them once, dodge them forever.",
      },
      {
        id: "m8:scams",
        title: "Romance, Investment Scams & Pig Butchering",
        mins: 8,
        summary: "The scam funnel that feeds mule accounts and crypto exchanges.",
        sections: [
          {
            h: "The romance scam engine",
            p: "A 'relationship' develops online, then a crisis arrives: customs fees, medical bills, a once-in-a-lifetime investment. Victims move money via banks and crypto exchanges to mule accounts. At a CASP, the victim is your customer — deposits accelerating toward an unknown counterparty wallet are the rescue window.",
            bullets: ["Victim behaviour: urgency, secrecy, coached answers", "First-time crypto buyers moving large sums to one new wallet", "Payments to wallets flagged as scam-cluster exposure"],
          },
          {
            h: "Pig butchering (sha zhu pan)",
            p: "The long game: build trust over weeks, introduce a fake 'investment platform' with convincing returns, fatten the deposits, then slaughter — the platform vanishes. The fake platform's wallets are your on-chain evidence; victims often deposit from exchange accounts they were told to open.",
            bullets: ["Victims shown fake dashboards with growing 'profits'", "Funds flow to exchange wallets, then bridge/mixer, then cash-out", "Intervention questions about 'the platform' often break the spell"],
          },
          {
            h: "Investment & advance-fee fraud",
            bullets: ["Guaranteed returns, pressure to deposit now", "Upfront fees to 'release' funds that never arrive", "Clone firms impersonating licensed entities — verify the domain"],
          },
        ],
        terms: [
          { t: "Pig butchering", d: "Long-con investment fraud grooming victims before draining them." },
          { t: "Mule account", d: "Account used to receive and move victim funds." },
        ],
        proTip: "Pig butchering is a gacha scam with real-money drains. The fake dashboard is the loading screen that never ends.",
      },
      {
        id: "m8:ransomware",
        title: "Ransomware & Darknet Markets",
        mins: 7,
        summary: "Extortion economics and marketplace laundering — on-chain and proud.",
        sections: [
          {
            h: "Ransomware money flows",
            p: "Victims pay in Bitcoin or Monero to attacker wallets; funds are layered through mixers, chain hops and nested services, then cashed out at exchanges — ideally ones with weak KYC. Ransomware is designated as a priority threat in most national risk assessments, and paying ransoms has its own legal landmines (sanctions!).",
            bullets: ["Ransom wallets get tagged fast by analytics providers", "Cashing out is the choke point — that's your detection moment", "Sanctions: paying a designated group can itself be an offence"],
          },
          {
            h: "Darknet markets",
            p: "DNMs sell drugs, data and worse, settling in crypto with escrow. Proceeds are washed through tumblers and P2P exchangers before reaching 'clean' exchange accounts. Red flags: high-frequency small deposits from P2P platforms, then consolidation and withdrawal.",
            bullets: ["Market escrow wallets are known entities to analytics tools", "Vendor cash-out patterns: steady small inflows, lump outflows", "Law-enforcement takedowns periodically re-shuffle the ecosystem"],
          },
          {
            h: "What a CASP must do",
            bullets: ["Screen deposits for ransomware/DNM exposure — treat hits seriously", "Report with on-chain evidence attached; FIUs love usable trails", "Don't facilitate 'recovery services' that re-victimise customers"],
          },
        ],
        terms: [
          { t: "Ransomware", d: "Extortion via encrypted systems, paid in crypto." },
          { t: "DNM", d: "Darknet marketplace." },
        ],
        proTip: "Ransomware crews speedrun cash-outs. Your job is to be the lag spike.",
      },
      {
        id: "m8:tbml",
        title: "TBML, Tax Evasion & Sanctions Evasion",
        mins: 8,
        summary: "When the invoice is the weapon: trade-based laundering and its cousins.",
        sections: [
          {
            h: "Trade-Based Money Laundering",
            p: "TBML moves value through trade by misrepresenting price, quantity or quality: over-invoicing imports, under-invoicing exports, phantom shipments, multiple invoicing. Crypto adds new rails — paying inflated 'consulting' invoices in stablecoins, or NFT sales at absurd prices between related parties.",
            bullets: ["Price deviates wildly from market benchmarks", "Counterparties are related but presented as independent", "Goods descriptions vague: 'general merchandise', 'consulting services'"],
          },
          {
            h: "Tax evasion as a predicate",
            p: "Tax crimes are predicate offences for ML in most EU states. Signals: structures designed to hide beneficial ownership from tax authorities, cash sales suppression, transfer pricing abuse, and crypto gains that never reach a tax return. CRS/DAC8 data flows are making crypto tax evasion much more visible.",
            bullets: ["Crypto exchange data now reported to tax authorities (DAC8)", "Mismatch between lifestyle and declared income", "Offshore entities with no substance"],
          },
          {
            h: "Sanctions evasion patterns",
            bullets: ["Goods routed through third countries with paperwork 'laundered'", "Front companies with new ownership but old staff and addresses", "Crypto used to settle trade where banking channels are cut off"],
          },
        ],
        terms: [
          { t: "TBML", d: "Trade-Based Money Laundering." },
          { t: "Over/under-invoicing", d: "Mispricing trade to move value across borders." },
          { t: "DAC8", d: "EU rules for crypto-asset tax reporting." },
        ],
        proTip: "TBML is pay-to-win with forged receipts. Follow the goods, not just the gold.",
      },
    ],
    quiz: [
      {
        q: "One device controls five accounts whose wages all flow to a sixth person. Best typology fit?",
        options: ["TBML", "Human trafficking / labour exploitation", "Tax evasion", "Insider trading"],
        a: 1,
        why: "Centralised control of many earners' funds is a trafficking pattern.",
      },
      {
        q: "In pig butchering, the fake platform primarily exists to…",
        options: ["Mine Bitcoin", "Show fabricated returns to fatten deposits before vanishing", "Provide real liquidity", "Comply with MiCA"],
        a: 1,
        why: "The dashboard is theatre; the scam cashes out the victim's deposits.",
      },
      {
        q: "Where is the best detection point for ransomware proceeds at a CASP?",
        options: ["At the encryption stage", "When funds are cashed out at exchanges", "When the victim pays", "Never"],
        a: 1,
        why: "Cash-out concentrates laundered value where KYC exists — the choke point.",
      },
      {
        q: "Over-invoicing imports is a form of…",
        options: ["Smurfing", "Trade-Based Money Laundering", "Structuring", "Staking"],
        a: 1,
        why: "Mispriced trade to move value is classic TBML.",
      },
      {
        q: "A customer's crypto gains never appear on any tax return while lifestyle inflates. This suggests…",
        options: ["Great investing", "Possible tax evasion — a predicate offence for ML", "Nothing reportable", "A staking reward"],
        a: 1,
        why: "Tax crimes predicate ML; undeclared crypto gains with lifestyle mismatch warrant review.",
      },
    ],
  },
  {
    id: "m9",
    num: 9,
    title: "Sanctions",
    short: "No-Fly List",
    stars: 5,
    hue: 230,
    icon: "ban",
    blurb:
      "UN, EU, OFAC and UK HMT — regimes, the 50% Rule, sectoral measures and what a hit actually obliges you to do.",
    lessons: [
      {
        id: "m9:lists",
        title: "UN, EU, OFAC & UK HMT",
        mins: 8,
        summary: "Four list publishers, four scopes of pain. Know which one bites you.",
        sections: [
          {
            h: "The four regimes",
            p: "UN Security Council sanctions bind all UN members and are transposed locally. EU sanctions (Council regulations) bind EU persons and any business operating in the EU — your baseline in Malta. OFAC (US Treasury) binds US persons, but reaches everyone through dollar clearing and US nexus — most CASPs screen OFAC anyway. UK HMT/OFSI binds UK persons.",
            bullets: ["EU: asset freezes, prohibitions — directly applicable regulations", "OFAC SDN list: the 800-pound gorilla of screening", "UN lists feed EU law; screen both", "Malta: Sanctions Monitoring Board oversees implementation"],
          },
          {
            h: "What an asset freeze means",
            p: "Frozen means no funds or economic resources may be made available to the designated person — directly or indirectly. Transactions must be blocked, reported to the competent authority (in Malta via the Sanctions Monitoring Board / FIAU channels), and records kept. A freeze is not a confiscation; ownership doesn't change, access does.",
            bullets: ["Freeze first, ask questions via the proper channel", "Licences/derogations exist — but only from the authority", "'Indirectly' is doing enormous work in that sentence"],
          },
          {
            h: "Keeping the list stack current",
            bullets: ["List updates can be immediate — intraday screening refresh matters", "Alias and transliteration quality decides your false-positive rate", "Screen customers, counterparties, wallets, vessels — everything that touches funds"],
          },
        ],
        terms: [
          { t: "SDN", d: "OFAC's Specially Designated Nationals list." },
          { t: "Asset freeze", d: "Prohibition on making funds available to a designated person." },
          { t: "OFSI", d: "UK Office of Financial Sanctions Implementation." },
        ],
        proTip: "Sanctions lists are the server ban list. Unlike game bans, there's no appeal via support ticket — only licences.",
      },
      {
        id: "m9:fifty",
        title: "Ownership, Control & the 50% Rule",
        mins: 9,
        summary: "Sanctions don't stop at the named entity — they cascade down ownership chains.",
        sections: [
          {
            h: "OFAC's 50% Rule",
            p: "Entities owned 50% or more, in aggregate, by one or more blocked persons are themselves blocked — even if not named on the list. Ownership stacks: a blocked parent's 60% subsidiary is blocked, and that subsidiary's 60% sub-subsidiary is blocked too. Multiple blocked holders aggregate: 30% + 25% = 55% = blocked.",
            bullets: ["Aggregate multiple blocked owners' stakes", "The cascade continues down the chain", "Below 50%? Not automatic — but control analysis still applies"],
          },
          {
            h: "EU: 'owned or controlled'",
            p: "EU freezes extend to entities owned or controlled by designated persons. Control is broader than ownership: power over the board, dominant influence, or the ability to dispose of assets. Even sub-50% stakes can freeze an entity if control indicators are present.",
            bullets: ["Ownership: >50% or majority voting rights", "Control: board dominance, veto rights, de facto direction", "Reasonable grounds to believe assets belong to a designated person → freeze"],
          },
          {
            h: "Working a chain in practice",
            bullets: ["Map the chain layer by layer with registry evidence", "Compute direct + indirect percentages; flag aggregation cases", "Document negative conclusions too — 'not owned/controlled because…'", "Ambiguous control situations go to the sanctions officer, not the bin"],
          },
        ],
        terms: [
          { t: "50% Rule", d: "OFAC: 50%+ aggregate blocked ownership = blocked entity." },
          { t: "Control test", d: "EU: freezing also reaches entities controlled by designated persons." },
        ],
        proTip: "The 50% Rule is damage-over-time: it ticks down the whole ownership tree.",
      },
      {
        id: "m9:sectoral",
        title: "Sectoral Sanctions & Dual-Use Goods",
        mins: 7,
        summary: "Not every sanction freezes — some just forbid specific business.",
        sections: [
          {
            h: "Sectoral measures",
            p: "Sectoral sanctions prohibit specific activities with a country or sector without blanket asset freezes: capital markets restrictions, technology export bans, service prohibitions. The Russia packages are the live example — and they explicitly include crypto: providing crypto-asset wallet, account or custody services to Russian nationals/residents is prohibited, with narrow carve-outs.",
            bullets: ["Check the activity, not just the name", "Crypto-specific prohibitions exist in the Russia regime", "Carve-outs and thresholds change with each package — version-control your procedures"],
          },
          {
            h: "Dual-use goods",
            p: "Dual-use items have civilian and military applications and are export-controlled. Financing or settling dual-use trade to restricted destinations is a sanctions/export-control breach — and TBML and sanctions evasion love dual-use invoices because the pricing is opaque anyway.",
            bullets: ["Dual-use lists define controlled items", "Trade finance + dual-use + third-country routing = triple red flag", "Crypto settlement of restricted trade is still settlement"],
          },
          {
            h: "Operational posture",
            bullets: ["Maintain a sanctions matrix: which regime, which obligation, which screen", "Train staff that 'not on the list' ≠ 'no sanctions risk'", "Escalate sectoral questions early — interpretation belongs to specialists"],
          },
        ],
        terms: [
          { t: "Sectoral sanctions", d: "Activity-specific prohibitions short of full freezes." },
          { t: "Dual-use", d: "Goods/tech with civilian and military applications." },
        ],
        proTip: "Asset freezes ban the player. Sectoral sanctions ban specific moves — and the move list keeps patching.",
      },
      {
        id: "m9:screening-hits",
        title: "Sanctions Hits & What Comes Next",
        mins: 7,
        summary: "From fuzzy match to frozen account: the disposition workflow.",
        sections: [
          {
            h: "Hit disposition",
            p: "Most hits are false matches: name collisions, transliterations, common names. Disposition with structured checks — identifiers (DOB, nationality, registration number), geography, and context. True or 'can't rule out' matches stop the transaction and route to the sanctions officer immediately.",
            bullets: ["Two-eyes minimum on dispositions", "Evidence recorded: which fields matched, which refuted", "True match: freeze + report to the Sanctions Monitoring Board/FIAU per procedure"],
          },
          {
            h: "After the freeze",
            bullets: ["Notify the customer only within what the regime permits — no tipping off", "Preserve records; the authority may request the full file", "De-listing happens: unfreeze only on official confirmation"],
          },
          {
            h: "KPIs that matter",
            bullets: ["False-positive rate and disposition time", "List update latency — how fast new entries reach your screens", "Training completion for staff who touch screening"],
          },
        ],
        terms: [{ t: "Disposition", d: "The documented true/false decision on a screening hit." }],
        proTip: "A hit is a quick-time event. Button-mash and you freeze the wrong villager; hesitate and the funds are gone.",
      },
    ],
    quiz: [
      {
        q: "OFAC's 50% Rule: SDN-A owns 30% and SDN-B owns 25% of Company X. Company X is…",
        options: ["Not blocked — no single owner hits 50%", "Blocked — stakes aggregate to 55%", "Only blocked if named on the list", "Blocked only for US persons"],
        a: 1,
        why: "Multiple blocked persons' stakes aggregate; 55% ≥ 50% means blocked.",
      },
      {
        q: "An EU asset freeze means…",
        options: ["The state confiscates the assets", "No funds or economic resources may be made available, directly or indirectly", "The account is closed permanently", "Only cash is frozen"],
        a: 1,
        why: "Freeze = no making available of funds/economic resources; ownership is unchanged.",
      },
      {
        q: "Which binds a Malta-based CASP directly?",
        options: ["Only UN press releases", "EU sanctions regulations (and Maltese implementation)", "Only OFAC", "Nothing until the US says so"],
        a: 1,
        why: "EU regulations are directly applicable; most firms also screen OFAC for US-nexus risk.",
      },
      {
        q: "Sectoral sanctions differ from asset freezes because they…",
        options: ["Freeze everything", "Prohibit specific activities without blanket freezes", "Apply only to banks", "Are optional"],
        a: 1,
        why: "Sectoral measures target activities (services, tech, capital) rather than persons' assets.",
      },
      {
        q: "Providing crypto wallet/custody services to Russian nationals under the EU Russia regime is…",
        options: ["Unrestricted", "Prohibited (with narrow carve-outs)", "Only restricted above €1m", "Allowed if the customer asks nicely"],
        a: 1,
        why: "The Russia packages prohibit crypto wallet/account/custody services to Russian persons.",
      },
    ],
  },
];
