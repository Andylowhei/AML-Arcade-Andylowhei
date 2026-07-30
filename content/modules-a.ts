import type { Module } from "./types";

export const MODULES_A: Module[] = [
  {
    id: "m1",
    num: 1,
    title: "International Standards",
    short: "Foundation",
    stars: 5,
    hue: 210,
    icon: "globe",
    blurb:
      "Why AML controls exist at all. FATF's 40 Recommendations, the Risk-Based Approach, and how money laundering actually works.",
    lessons: [
      {
        id: "m1:fatf-40",
        title: "The FATF 40 Recommendations",
        mins: 8,
        summary: "The single most important document in financial crime prevention — and the reason your job exists.",
        sections: [
          {
            h: "Who sets the rules of the game?",
            p: "The Financial Action Task Force (FATF) is the inter-governmental standard-setter for anti-money laundering, counter-terrorist financing and proliferation financing. Its 40 Recommendations are the global rulebook that almost every jurisdiction — including the EU and Malta — turns into law. FATF doesn't prosecute anyone; it peer-reviews countries through mutual evaluations and publishes grey and black lists that move markets.",
            bullets: [
              "R1 — the Risk-Based Approach: the backbone of everything else",
              "R10 — Customer Due Diligence: know who you're dealing with",
              "R15 — New technologies, including virtual assets and VASPs",
              "R16 — Wire transfers: the origin of the Travel Rule",
              "R20 — Reporting of suspicious transactions to the FIU",
            ],
          },
          {
            h: "Key FATF guidance you must know as a CASP/VASP",
            p: "FATF publishes guidance that interprets the Recommendations. For crypto businesses, the 2021 Updated Guidance for a Risk-Based Approach to Virtual Assets and VASPs is the canonical text: it defines what a VA and a VASP are, how the Travel Rule applies to VA transfers, and how to treat DeFi, NFTs and stablecoins.",
            bullets: [
              "Virtual Assets & VASPs — ownership/control tests for DeFi",
              "Risk-Based Approach — allocate effort where risk is highest",
              "Beneficial Ownership — looking through legal veils",
              "Digital Identity — when remote IDV is reliable",
              "Correspondent Banking & PEPs — higher-risk relationships",
            ],
          },
          {
            h: "Why this matters to a regulated entity",
            p: "When the FIAU or MFSA inspects you, they are ultimately checking whether your controls deliver the outcomes FATF describes. Grey-listing of a country is a direct input to your business-wide risk assessment, and FATF typology reports are free intelligence for your monitoring scenarios.",
            bullets: [
              "Mutual evaluations shape national law (MONEYVAL evaluates Malta)",
              "FATF grey/black lists must feed your geography risk ratings",
              "Recommendations are principles — national law is what you actually comply with",
            ],
          },
        ],
        terms: [
          { t: "FATF", d: "Financial Action Task Force — global AML/CFT standard-setter." },
          { t: "Mutual Evaluation", d: "Peer review of a country's AML/CFT regime." },
          { t: "VASP", d: "Virtual Asset Service Provider — exchange, custodian, transfer service, etc." },
        ],
        proTip: "Think of the 40 Recommendations as the game's base code. The EU and Malta are 'mods' — they can add difficulty, but they run on the same engine.",
      },
      {
        id: "m1:rba",
        title: "Risk-Based Approach (RBA)",
        mins: 7,
        summary: "Not all customers are equal. Spend your compliance energy where the risk actually is.",
        sections: [
          {
            h: "The core idea",
            p: "The RBA says resources should be directed where ML/TF risks are highest. High-risk situations require Enhanced Due Diligence; genuinely low-risk situations may allow Simplified Due Diligence. Treating every customer identically is not 'safe' — it drowns analysts in noise and starves the genuinely risky cases of attention. Regulators explicitly warn against de-risking: cutting off whole categories of customers instead of managing their risk.",
            bullets: [
              "Identify risks → assess them → mitigate proportionately → document",
              "Higher risk = EDD, senior approval, more frequent review",
              "Lower risk = SDD is a permission, not an obligation",
              "The RBA must be applied at customer, product, geography and channel level",
            ],
          },
          {
            h: "Where the RBA lives in your day-to-day",
            p: "Every artefact you touch is an RBA artefact: the business-wide risk assessment sets the house view, the customer risk assessment scores each relationship, and transaction monitoring thresholds encode which behaviour is worth an alert. If your CRA model gives a student the same score as a PEP trading privacy coins, the RBA is broken.",
            bullets: [
              "Business-wide risk assessment (BWRA) → house risk appetite",
              "Customer risk assessment (CRA) → per-customer rating",
              "Monitoring tuning → thresholds matched to risk appetite",
              "Document deviations: risk decisions must be explainable to the FIAU",
            ],
          },
          {
            h: "Common RBA failures examiners love to find",
            bullets: [
              "Copy-paste risk assessments that never change",
              "Everything rated 'medium' because nobody wants to decide",
              "Risk factors listed but never weighted or evidenced",
              "SDD applied without a supporting risk assessment",
            ],
          },
        ],
        terms: [
          { t: "RBA", d: "Risk-Based Approach — proportionate controls driven by assessed risk." },
          { t: "Inherent risk", d: "Risk before controls are applied." },
          { t: "Residual risk", d: "Risk remaining after controls." },
        ],
        proTip: "Boss fight strategy: you can't tank every hit. A good RBA is aggro management — pull the dangerous adds, let the trash mobs walk past.",
      },
      {
        id: "m1:ml-stages",
        title: "The Three Stages of Money Laundering",
        mins: 6,
        summary: "Placement, layering, integration — the classic model, and where crypto bends it.",
        sections: [
          {
            h: "Placement",
            p: "Dirty cash enters the financial system: cash deposits, purchase of casino chips, buying crypto with cash via a peer-to-peer broker. This is the riskiest stage for the launderer because large physical cash is hard to explain.",
            bullets: ["Cash structuring (smurfing) is the classic placement move", "Crypto ATMs and cash-funded OTC desks are modern placement rails", "Controls: CDD, source of funds, cash/transaction thresholds"],
          },
          {
            h: "Layering",
            p: "The money is moved to distance it from its crime: chains of transfers, shell companies, conversion between assets, cross-jurisdictional hops. Crypto is a layering dream for criminals — hops between chains, mixers and privacy coins can be executed in minutes.",
            bullets: ["On-chain: chain-hopping, bridges, mixers, privacy coins", "Off-chain: round-tripping through related companies", "Controls: transaction monitoring, blockchain analytics, network analysis"],
          },
          {
            h: "Integration",
            p: "Funds reappear as apparently legitimate wealth: real estate, luxury goods, 'consulting' invoices, or a clean-looking exchange balance withdrawn to a bank. This is where Source of Wealth questions bite — the customer's lifestyle suddenly doesn't match their profile.",
            bullets: ["Lifestyle-vs-profile mismatch is your integration radar", "Controls: ongoing monitoring, SoW/SoF reviews, adverse media"],
          },
        ],
        terms: [
          { t: "Placement", d: "Dirty money enters the system." },
          { t: "Layering", d: "Movement to obscure origin." },
          { t: "Integration", d: "Funds re-enter as 'clean' wealth." },
        ],
        proTip: "In most crypto cases you'll see layering first. Placement happened in cash somewhere else; integration is the cash-out you might still catch.",
      },
      {
        id: "m1:tf-risk",
        title: "Terrorist Financing, Terrorist Proliferation & Risk Assessments",
        mins: 7,
        summary: "TF money can be perfectly clean — that's what makes it sneakier than ML.",
        sections: [
          {
            h: "How TF differs from ML",
            p: "Money launderers start dirty and end clean. Terrorist financiers often start clean (salary, donations, business profits) and end dirty (violence). Amounts can be small — a terrorist cell doesn't need millions. That means threshold-based monitoring alone will miss TF; you need purpose-and-behaviour analysis.",
            bullets: ["Clean-source, low-value funds are the TF signature", "Charities and NPOs are classic abuse vehicles (FATF R8)", "Proliferation financing: funds for WMD programmes — sanctions-led controls"],
          },
          {
            h: "Customer Risk Assessment (CRA)",
            p: "A CRA scores each customer on risk factors: customer type, products used, geography, delivery channel, behaviour. The output drives CDD depth, review frequency and monitoring intensity. A CRA is a decision, not a form — it must be evidenced, weighted and revisited when triggers fire.",
            bullets: ["Inputs: identity, occupation, expected activity, geographies, channels", "Output: a rating that changes what you do, not just what you file", "Malta: FIAU Implementing Procedures Part I, Chapter 3 sets the floor"],
          },
          {
            h: "Business Risk Assessment (BRA/BWRA)",
            p: "Before scoring customers, the firm must understand its own exposure: which products, corridors and customer types it offers, and how criminals could abuse them. The BWRA is the document examiners open first.",
            bullets: ["Must cover products, customers, geographies, channels", "Feeds risk appetite, policies, monitoring scenarios and training", "A stale BWRA is a finding in itself"],
          },
        ],
        terms: [
          { t: "TF", d: "Terrorist financing — funds from any source for terrorist purposes." },
          { t: "CRA", d: "Customer Risk Assessment." },
          { t: "BWRA", d: "Business-Wide Risk Assessment." },
        ],
        proTip: "ML is a money-laundering minigame; TF is a hidden-object level. Same map, completely different clues.",
      },
    ],
    quiz: [
      {
        q: "Which FATF Recommendation establishes the Risk-Based Approach?",
        options: ["Recommendation 10", "Recommendation 1", "Recommendation 16", "Recommendation 40"],
        a: 1,
        why: "R1 requires countries and institutions to identify, assess and understand ML/TF risks and apply proportionate measures.",
      },
      {
        q: "A new crypto customer sends funds through three chains and a mixer within an hour. Which ML stage is this?",
        options: ["Placement", "Integration", "Layering", "Structuring"],
        a: 2,
        why: "Rapid movement and conversion to obscure the origin is textbook layering.",
      },
      {
        q: "What makes terrorist financing harder to catch with threshold monitoring?",
        options: ["It always uses cash", "Funds may be legitimate and amounts small", "It only happens in high-risk countries", "It avoids banks entirely"],
        a: 1,
        why: "TF funds often have clean origins and low values, so amount-based rules miss them.",
      },
      {
        q: "Under the RBA, genuinely low-risk situations may permit…",
        options: ["No CDD at all", "Simplified Due Diligence", "Skipping monitoring", "Ignoring sanctions screening"],
        a: 1,
        why: "SDD is the only flexibility — CDD obligations, sanctions and monitoring still apply in some form.",
      },
      {
        q: "What is the first document an FIAU examiner typically wants to see?",
        options: ["The marketing plan", "The business-wide risk assessment", "The holiday calendar", "The IT asset register"],
        a: 1,
        why: "The BWRA shows whether the firm understands its own ML/TF exposure — everything else flows from it.",
      },
    ],
  },
  {
    id: "m2",
    num: 2,
    title: "EU AML Framework",
    short: "The Rulebook",
    stars: 5,
    hue: 195,
    icon: "layers",
    blurb:
      "AMLD5, AMLD6, the new AML Regulation, AMLA, the Travel Rule and MiCA — why CASPs now play by harmonised EU rules.",
    lessons: [
      {
        id: "m2:directives",
        title: "AMLD5 & AMLD6",
        mins: 8,
        summary: "The directives that dragged crypto into the AML perimeter and hardened criminal law.",
        sections: [
          {
            h: "AMLD5 — crypto enters the arena",
            p: "The Fifth Anti-Money Laundering Directive (2018) brought custodian wallet providers and crypto-asset exchange platforms within the EU AML perimeter as obliged entities. It also strengthened beneficial ownership transparency, PEP rules and the treatment of high-risk third countries.",
            bullets: ["CASP/VASP became 'obliged entities' with CDD & reporting duties", "BO registers made publicly accessible (later adjusted by CJEU)", "Stricter rules for high-risk third countries and prepaid instruments"],
          },
          {
            h: "AMLD6 — harmonising the offence side",
            p: "The Sixth Directive focuses on criminal law: a harmonised list of 22 predicate offences (including cybercrime and environmental crime), definitions of money laundering conduct, liability of legal persons, and tougher sanctions. It also extends jurisdiction rules so prosecutors can chase laundering across borders.",
            bullets: ["22 predicate offences, minimum maximum sentences", "Aiders, abettors and self-laundering in scope", "Firms (legal persons) can be held liable, not just individuals"],
          },
          {
            h: "Directives vs Regulations — why it matters",
            p: "Directives need national transposition, which created 27 slightly different rulebooks. The EU's answer is the 'single rulebook': a directly applicable AML Regulation plus a new supervisor. Directives still matter as the floor and as criminal-law harmonisation.",
          },
        ],
        terms: [
          { t: "AMLD5", d: "5th AML Directive — brought CASPs into scope (2018)." },
          { t: "AMLD6", d: "6th AML Directive — harmonised ML criminal offences." },
          { t: "Predicate offence", d: "The underlying crime generating dirty money." },
        ],
        proTip: "Directives are like region-locked game releases — same game, 27 slightly different versions. The AMLR is the global simultaneous launch.",
      },
      {
        id: "m2:amlr-amla",
        title: "AMLR & the New Sheriff: AMLA",
        mins: 9,
        summary: "One directly applicable regulation and a Frankfurt-based authority with real teeth.",
        sections: [
          {
            h: "The AML Regulation (EU 2024/1624)",
            p: "The AMLR replaces most of the directive's CDD content with a directly applicable regulation: one set of CDD, BO, PEP and record-keeping rules across the EU. For CASPs it clarifies risk factors, bans anonymous crypto accounts outright, and tightens rules on self-hosted wallet transfers.",
            bullets: ["Direct effect — no transposition roulette", "Detailed CDD measures, including digital identity solutions", "High-risk third-country measures and the EU's own high-risk list", "Most AMLR provisions apply from 10 July 2027; the crypto Travel Rule has applied since 30 December 2024"],
          },
          {
            h: "AMLA — the Anti-Money Laundering Authority",
            p: "AMLA, seated in Frankfurt, will directly supervise a set of the riskiest cross-border entities (including selected crypto-asset service providers) and coordinate national supervisors. It also runs the central FIU support platform and drafts regulatory technical standards.",
            bullets: ["Direct supervision of selected obliged entities", "Coordinates FIUs and national supervisors", "Issues guidelines and supervisory convergence tools"],
          },
          {
            h: "What this means for a Malta-based CASP",
            p: "You keep the FIAU as your day-to-day supervisor unless AMLA selects you — but the rulebook you apply is increasingly the AMLR itself, interpreted by AMLA and the ESAs. 'The FIAU said X' increasingly means 'as the AMLR and AMLA require'.",
          },
        ],
        terms: [
          { t: "AMLR", d: "AML Regulation — directly applicable EU CDD rulebook." },
          { t: "AMLA", d: "EU Anti-Money Laundering Authority (Frankfurt)." },
          { t: "Direct effect", d: "Applies as-is in every Member State." },
        ],
        proTip: "AMLA is the new raid boss with a supranational health bar. Keep your documentation ready — it reads logs.",
      },
      {
        id: "m2:travel-rule",
        title: "The Travel Rule: Transfer of Funds Regulation",
        mins: 8,
        summary: "Originator and beneficiary data must travel with every crypto transfer. Yes, every one.",
        sections: [
          {
            h: "What the TFR requires",
            p: "Regulation (EU) 2023/1113 extends the wire-transfer Travel Rule to crypto-assets. When a CASP executes a transfer, it must obtain, hold and transmit accurate originator and beneficiary information to the counterparty CASP — with no de minimis threshold for crypto (unlike the €1,000 fiat allowance).",
            bullets: ["CASP-to-CASP: full originator/beneficiary data both ways", "Batch transfers and unhosted wallets have specific rules", "Information must be transmitted securely and kept available to authorities"],
          },
          {
            h: "Self-hosted (unhosted) wallets",
            p: "Transfers between a CASP and a customer's self-hosted wallet trigger ownership verification: the CASP must verify that the customer actually owns/controls the external wallet. Above certain thresholds, enhanced measures apply. This is where wallet-ownership tooling and on-chain screening meet compliance.",
            bullets: ["Verify customer ownership/control of the unhosted wallet", "Risk-assess the counterparty exposure of the external address", "Document the verification — screenshots of tooling aren't optional decoration"],
          },
          {
            h: "Operational reality",
            p: "Travel Rule compliance is a data-availability problem: not every VASP can receive TRISA/Notabene-style payloads. Firms build risk-based fallbacks (e.g. pre-screening the counterparty, restricting transfers) while still meeting the obligation.",
          },
        ],
        terms: [
          { t: "Travel Rule", d: "Originator/beneficiary data travels with the transfer." },
          { t: "Unhosted wallet", d: "Wallet not held by a CASP — 'self-hosted'." },
          { t: "TFR", d: "Transfer of Funds Regulation (EU) 2023/1113." },
        ],
        proTip: "There is no €0 fast-travel point for crypto transfers. Budget data fields for every hop.",
      },
      {
        id: "m2:mica",
        title: "MiCA in One Sitting",
        mins: 9,
        summary: "The Markets in Crypto-Assets Regulation: authorisation, whitepapers, and Title VI duties for CASPs.",
        sections: [
          {
            h: "What MiCA actually is",
            p: "MiCA (Regulation (EU) 2023/1114) creates a single EU regime for crypto-assets that aren't financial instruments: it harmonises issuance (asset-referenced and e-money tokens) and the authorisation and conduct of crypto-asset service providers. A CASP authorised in one Member State can passport across the EU.",
            bullets: ["Scope: utility tokens, ARTs, EMTs; NFTs largely out of scope", "CASP authorisation with prudential & governance requirements", "Market abuse rules for crypto-assets (Title VI + MAR-lite)"],
          },
          {
            h: "Where MiCA meets AML",
            p: "MiCA makes AML compliance a condition of authorisation and ongoing supervision. National supervisors (MFSA in Malta) and ESMA check governance and conduct; the AML rulebook (AMLR/TFR) rides alongside. In practice: one licence, two parallel compliance engines.",
            bullets: ["Fit & proper management, including AML competence", "Complaints handling, conflicts of interest, custody safeguards", "AMLR applies to the same entity — MiCA does not replace AML duties"],
          },
          {
            h: "Malta's transition",
            p: "Malta's VFA framework was the EU's test kitchen. Its MiCA transitional measures expired on 30 June 2026: operational VASPs needed an MFSA CASP authorisation by that deadline or had to wind down in an orderly way while safeguarding clients and continuing to meet AML obligations.",
          },
        ],
        terms: [
          { t: "MiCA", d: "Markets in Crypto-Assets Regulation (EU) 2023/1114." },
          { t: "CASP", d: "Crypto-Asset Service Provider under MiCA." },
          { t: "ART/EMT", d: "Asset-Referenced Token / E-Money Token." },
        ],
        proTip: "MiCA is the platform; AMLR is the anti-cheat. You need both running or you're getting banned from the server.",
      },
      {
        id: "m2:esa",
        title: "EBA, ESMA & the Guidelines Machine",
        mins: 6,
        summary: "Soft law with hard consequences: how ESA guidelines quietly become your procedure manual.",
        sections: [
          {
            h: "Who writes what",
            p: "The European Supervisory Authorities issue the technical layer under the AML package: the EBA leads on ML/TF risk factors and the AML/CFT supervisory college; ESMA covers MiCA conduct guidelines and crypto market abuse; EIOPA touches insurance-linked products. Their guidelines are 'comply or explain' — and 'we forgot' is not an explanation.",
            bullets: ["EBA Guidelines on ML/TF Risk Factors — the CRA bible", "EBA Guidelines on CDD — remote onboarding, reliance", "ESMA MiCA guidelines — authorisation forms, conduct, continuity"],
          },
          {
            h: "How they land in Malta",
            p: "The FIAU and MFSA adopt ESA guidelines into local expectations and the Implementing Procedures. So the chain is: FATF → EU legislation → ESA guidelines → FIAU/MFSA rules → your procedures. Examiners test the whole chain.",
          },
          {
            h: "Practical reading order",
            bullets: ["EBA Risk Factors Guidelines first — it maps directly to your CRA", "Then ESMA's MiCA conduct material for your licence obligations", "Re-read after every FIAU Implementing Procedures update"],
          },
        ],
        terms: [
          { t: "EBA/ESMA/EIOPA", d: "The European Supervisory Authorities." },
          { t: "Comply or explain", d: "Follow the guideline or document why not." },
        ],
        proTip: "Guidelines are patch notes. Skip them and you'll wonder why the meta changed.",
      },
    ],
    quiz: [
      {
        q: "Which instrument brought custodian wallet providers and exchanges into the EU AML perimeter?",
        options: ["AMLD4", "AMLD5", "MiCA", "AMLR"],
        a: 1,
        why: "AMLD5 (2018) added custodian wallet providers and exchange platforms as obliged entities.",
      },
      {
        q: "What is different about the crypto Travel Rule threshold?",
        options: ["It applies above €1,000", "It applies above €10,000", "There is no de minimis threshold", "It only applies to banks"],
        a: 2,
        why: "Unlike fiat wire transfers, crypto transfers have no minimum — data travels from the first euro.",
      },
      {
        q: "AMLA's headline power is…",
        options: ["Issuing crypto licences", "Directly supervising selected high-risk cross-border entities", "Setting interest rates", "Replacing all national FIUs"],
        a: 1,
        why: "AMLA directly supervises selected entities (including CASPs) and coordinates national supervisors.",
      },
      {
        q: "Under MiCA, a CASP authorised in Malta may…",
        options: ["Operate only in Malta", "Passport services across the EU", "Ignore the AMLR", "Issue e-money freely"],
        a: 1,
        why: "MiCA provides an EU passport; AML obligations continue to apply in full.",
      },
      {
        q: "EBA/ESMA guidelines are best described as…",
        options: ["Optional suggestions", "Comply-or-explain instruments that supervisors enforce in practice", "Criminal law", "Binding only on banks"],
        a: 1,
        why: "They're soft law, but supervisors examine against them — 'explain' must be genuine and documented.",
      },
    ],
  },
  {
    id: "m3",
    num: 3,
    title: "Malta Regulations",
    short: "Daily Drivers",
    stars: 5,
    hue: 355,
    icon: "shield",
    blurb:
      "Your daily working documents: PMLA, PMLFTR, the FIAU Implementing Procedures Parts I & II, MFSA rulebooks and Malta's risk picture.",
    lessons: [
      {
        id: "m3:pmla",
        title: "PMLA & the PMLFTR",
        mins: 8,
        summary: "Chapter 373 and its Regulations — the statutory spine of Maltese AML.",
        sections: [
          {
            h: "The Prevention of Money Laundering Act (Cap. 373)",
            p: "The PMLA creates the criminal offences of money laundering and funding of terrorism in Malta, designates the FIAU as the national FIU and supervisor, and imposes duties on 'subject persons'. It sets the maximum penalties and the legal basis for freezing and confiscation.",
            bullets: ["ML offence: handling property knowing/suspecting it is criminal property", "TF offence: providing funds for a terrorist act — no need for a completed act", "Subject persons include CASPs, financial institutions, company service providers"],
          },
          {
            h: "The PMLFTR (S.L. 373.01)",
            p: "The Prevention of Money Laundering and Funding of Terrorism Regulations transpose the EU directives into Maltese law: CDD measures, ongoing monitoring, reporting to the FIAU, record keeping and internal controls. This is the instrument you cite when someone asks 'says who?'",
            bullets: ["Regulation 5–11 territory: CDD, EDD, SDD measures", "Obligation to report suspicions to the FIAU — promptly and on the firm's own initiative", "Failure to report is itself a criminal offence"],
          },
          {
            h: "How the pair works together",
            p: "The Act is the 'what happens if you don't' (offences and powers); the Regulations are the 'what you must do'. The FIAU Implementing Procedures then say 'here is how, specifically'. Read them as one stack.",
          },
        ],
        terms: [
          { t: "PMLA", d: "Prevention of Money Laundering Act, Cap. 373." },
          { t: "PMLFTR", d: "The Regulations (S.L. 373.01) under the Act." },
          { t: "Subject person", d: "Maltese term for an obliged entity." },
        ],
        proTip: "Cap. 373 is the EULA nobody reads until the ban hammer drops. Read it before, not after.",
      },
      {
        id: "m3:fiau-part1",
        title: "FIAU Implementing Procedures — Part I",
        mins: 9,
        summary: "Binding, cross-sector guidance. If it's in Part I, it's not a suggestion.",
        sections: [
          {
            h: "What Part I is",
            p: "The FIAU Implementing Procedures are binding guidance issued to subject persons under the PMLFTR, regularly updated. Part I applies across all sectors and walks through the full compliance stack in chapter form. Examiners assess you directly against it.",
            bullets: ["Business risk assessment and the RBA", "Customer due diligence and EDD measures", "Ongoing monitoring and suspicious transaction reporting", "Record keeping and internal controls & procedures"],
          },
          {
            h: "The chapters you'll live in",
            p: "Chapter 3 (risk assessment), Chapter 4 (CDD) and Chapter 5 (ongoing monitoring & reporting) cover 80% of daily analyst work. The reporting chapter explains what constitutes knowledge or suspicion, the form of a report to the FIAU, and the absolute prohibition on tipping off.",
            bullets: ["CDD = identification + verification + risk assessment + ongoing monitoring", "'Suspicion' is a low threshold — it does not require proof", "Reports go to the FIAU; the FIAU decides on law-enforcement referral"],
          },
          {
            h: "Updates are not optional reading",
            bullets: ["Track the FIAU's version history like a changelog", "Map each update to a procedure change in your compliance manual", "Document when and how staff were briefed on changes"],
          },
        ],
        terms: [
          { t: "Implementing Procedures", d: "FIAU's binding, regularly updated guidance." },
          { t: "Tipping off", d: "Revealing that a report/investigation exists — a criminal offence." },
        ],
        proTip: "Part I is the official strategy guide. The exam questions come straight from it.",
      },
      {
        id: "m3:fiau-part2",
        title: "Part II — The Crypto-Assets Sector",
        mins: 8,
        summary: "Sector-specific binding guidance for VASPs: where the rubber meets the blockchain.",
        sections: [
          {
            h: "Scope and purpose",
            p: "Part II of the Implementing Procedures provides sector-specific requirements for the crypto-assets sector, complementing Part I. It interprets CDD, risk assessment and monitoring through a crypto lens: wallet addresses as identifiers, on-chain behaviour as transaction data, and exchange counterparties as relationships.",
            bullets: ["VA-specific risk factors: anonymity tech, unhosted wallets, high-velocity chains", "Customer activity profiling with on-chain data as a first-class input", "Expectations for screening wallet addresses against sanctions lists"],
          },
          {
            h: "Crypto-native CDD realities",
            p: "Source of funds for a crypto customer is not a payslip alone — it may be mining rewards, staking yield, early token purchases or OTC trades. Part II expects you to understand these origins well enough to corroborate them, and to treat 'I mined it in 2013' as a claim requiring evidence.",
            bullets: ["Map claimed crypto wealth to verifiable events (exchange statements, on-chain trails)", "High-risk products (privacy coins, mixers) require enhanced measures", "NFTs and DeFi positions need the same SoW logic as 'boring' assets"],
          },
          {
            h: "How examiners test it",
            bullets: ["Show a file where on-chain analytics changed a risk decision", "Demonstrate wallet-screening coverage and hit handling", "Evidence Travel Rule data flows for a sample of transfers"],
          },
        ],
        terms: [
          { t: "Part II", d: "FIAU crypto-sector-specific implementing procedures." },
          { t: "Unhosted wallet", d: "Self-custodied wallet outside a CASP." },
        ],
        proTip: "Part II exists because 'customer deposits bitcoin' needed its own walkthrough. Treat it as your class-specific skill tree.",
      },
      {
        id: "m3:mfsa",
        title: "MFSA Rulebooks & Circulars",
        mins: 7,
        summary: "The prudential and conduct supervisor's expectations for licensed crypto firms.",
        sections: [
          {
            h: "Who the MFSA is to you",
            p: "The Malta Financial Services Authority licences and supervises CASPs (and formerly VFA agents). Its rulebooks cover governance, systems and controls, financial resources and conduct. Circulars communicate supervisory priorities — read them as hints about the next inspection wave.",
            bullets: ["Malta's MiCA transition period ended on 30 June 2026", "Fit & proper assessments include AML competence of the MLRO", "SREA-style risk assessments and periodic supervisory returns"],
          },
          {
            h: "Where MFSA and FIAU overlap",
            p: "The MFSA supervises the licence; the FIAU supervises AML/CFT. In practice they share findings. A weak BWRA disappoints both. Treat 'two supervisors' as 'two chances to find the same gap'.",
          },
          {
            h: "Keeping current",
            bullets: ["Subscribe to MFSA and FIAU publications — both issue frequently", "Log each circular against the policy/procedure it affects", "Board packs should record supervisory expectations and owner + deadline"],
          },
        ],
        terms: [
          { t: "MFSA", d: "Malta Financial Services Authority — licensing & conduct supervisor." },
          { t: "FIAU", d: "Financial Intelligence Analysis Unit — FIU & AML supervisor." },
        ],
        proTip: "MFSA circulars are side-quests that quietly become main-story missions.",
      },
      {
        id: "m3:nra",
        title: "Malta's NRA, Typologies & the FIAU Annual Report",
        mins: 7,
        summary: "Intelligence about your own backyard: what Malta says is risky, and why.",
        sections: [
          {
            h: "The National Risk Assessment",
            p: "Malta's NRA identifies the jurisdiction's main ML/TF threats and vulnerabilities: gaming, company-service structures, cross-border flows and crypto-related activity feature prominently. Your BWRA must engage with the NRA — not just cite its existence.",
            bullets: ["NRA findings → inputs to your geography and product risk factors", "MONEYVAL's mutual evaluation of Malta tracks progress against the NRA", "Grey-list episodes are object lessons in what happens when gaps persist"],
          },
          {
            h: "FIAU typology reports and annual reports",
            p: "Typology reports describe real Maltese cases: mule networks, romance-scam cash-outs, VA-related laundering. Annual reports give the numbers — reports received, sectors involved, enforcement themes. Together they are a free, localised scenario library for your monitoring.",
            bullets: ["Convert each typology into at least one monitoring scenario", "Use annual report stats to benchmark your STR volumes and quality", "Quote typologies in training — local cases beat hypotheticals"],
          },
          {
            h: "Guidance notes and sector-specific material",
            bullets: ["FIAU guidance notes interpret tricky PMLFTR points", "Sector guidance (e.g. for VASPs) clarifies supervisory expectations", "When guidance and your manual disagree, the manual loses"],
          },
        ],
        terms: [
          { t: "NRA", d: "National Risk Assessment." },
          { t: "Typology", d: "A recurring method of laundering/financing crime." },
        ],
        proTip: "The annual report is the leaderboard of Malta's fincrime scene. Check who's topping the charts this year.",
      },
    ],
    quiz: [
      {
        q: "The FIAU Implementing Procedures are best described as…",
        options: ["Optional best practice", "Binding guidance for subject persons", "EU regulations", "Criminal law"],
        a: 1,
        why: "They are issued under the PMLFTR and are binding; examiners assess against them.",
      },
      {
        q: "Which Part of the Implementing Procedures is crypto-sector-specific?",
        options: ["Part I", "Part II", "Part III", "They are not sector-specific"],
        a: 1,
        why: "Part I is cross-sector; Part II adds crypto-assets sector requirements.",
      },
      {
        q: "Under Maltese law, failing to report a suspicion to the FIAU is…",
        options: ["A minor administrative slip", "A criminal offence", "Only a problem for the MLRO", "Fine if documented later"],
        a: 1,
        why: "Failure to report is criminalised under the PMLA/PMLFTR framework.",
      },
      {
        q: "The MFSA's primary relationship with a CASP is…",
        options: ["Criminal prosecution", "Licensing and prudential/conduct supervision", "Operating the blockchain", "Setting FATF policy"],
        a: 1,
        why: "MFSA licenses and supervises; the FIAU supervises AML/CFT; courts prosecute.",
      },
      {
        q: "Your BWRA should treat the Malta NRA as…",
        options: ["A footnote", "A direct input to risk factors and scenarios", "Outdated paperwork", "The FIAU's problem"],
        a: 1,
        why: "The NRA identifies national threats; your risk assessment must engage with them.",
      },
    ],
  },
  {
    id: "m4",
    num: 4,
    title: "CASP / Crypto-Specific Knowledge",
    short: "The Meta",
    stars: 5,
    hue: 165,
    icon: "wallet",
    blurb:
      "Wallets, blockchain analytics, mixers, DeFi, NFTs — and how to prove Source of Wealth when the money is on-chain.",
    lessons: [
      {
        id: "m4:wallets",
        title: "Wallets, Custody & Wallet Screening",
        mins: 8,
        summary: "Custodial vs self-hosted, hot vs cold, and why every address needs a background check.",
        sections: [
          {
            h: "The wallet landscape",
            p: "A custodial wallet is held by the CASP (keys managed for the customer); a self-hosted (unhosted) wallet is controlled by its owner. CASPs run hot wallets for liquidity, warm for operations and cold/offline for reserves, increasingly with MPC or multi-sig key management. The custody model drives both conduct risk (MiCA safeguarding) and ML/TF risk (who controls the keys).",
            bullets: ["Custodial: CASP sees everything — screening is straightforward", "Self-hosted: CASP sees only on-chain behaviour — verification is harder", "MPC/multi-sig reduce single-point key compromise risk"],
          },
          {
            h: "Wallet screening",
            p: "Wallet screening means checking addresses against sanctions lists (OFAC SDN includes designated addresses), known illicit-entity databases and your own risk lists, at onboarding and continuously. A hit on a deposit address must freeze flows per your sanctions procedure, not just generate an alert.",
            bullets: ["Screen inbound and outbound addresses, plus transaction counterparties", "Sanctioned-address hits are blocking events — check local freezing rules", "Feed analytics-provider risk scores into the CRA, not into vibes"],
          },
          {
            h: "Self-hosted wallets under the TFR",
            bullets: ["Verify the customer owns/controls the unhosted wallet", "Apply enhanced measures for higher-value unhosted transfers", "Retain evidence of the verification methodology"],
          },
        ],
        terms: [
          { t: "Self-hosted wallet", d: "Wallet controlled by the user, not a CASP." },
          { t: "MPC", d: "Multi-Party Computation key management." },
          { t: "Cold storage", d: "Offline key storage for reserves." },
        ],
        proTip: "Hot wallets are your spawn point, cold storage is your save file. Lose the keys, lose the save.",
      },
      {
        id: "m4:onchain",
        title: "On-Chain vs Off-Chain & Blockchain Analytics",
        mins: 9,
        summary: "What the blockchain actually tells you — and what it can't.",
        sections: [
          {
            h: "On-chain vs off-chain",
            p: "On-chain activity is recorded on the ledger: addresses, amounts, timestamps, contract interactions — pseudonymous but permanent. Off-chain activity (exchange internal transfers, OTC desks, card purchases) is only visible to the institutions involved. Investigations stitch both together: on-chain trails meet exchange KYC at the cash-out point.",
            bullets: ["On-chain: transparent, permanent, pseudonymous", "Off-chain: identity-rich but siloed", "The seam between them is where analysts win cases"],
          },
          {
            h: "What blockchain analytics tools do",
            p: "Providers like Chainalysis, TRM Labs, Elliptic and Merkle Science cluster addresses into entities, score exposure to illicit categories (darknet markets, sanctioned entities, mixers) and visualise fund flows. They turn a hash soup into a story: 'these funds are 3 hops from a mixer, then moved to Exchange X where a KYC'd account cashed out'.",
            bullets: ["Clustering: heuristics that group addresses by likely owner", "Exposure scoring: % of funds touching risky categories", "Case management: alerting, investigations, reporting exports"],
          },
          {
            h: "Limits — what analytics can't prove",
            bullets: ["Attribution is probabilistic — clusters can be wrong", "Privacy coins, mixers and bridges degrade trails but rarely erase them", "Tool output is investigative intelligence, not courtroom proof by itself"],
          },
        ],
        terms: [
          { t: "Clustering", d: "Grouping addresses likely controlled by one entity." },
          { t: "Exposure", d: "Degree of connection to illicit/high-risk categories." },
          { t: "Hop", d: "One transaction step between addresses." },
        ],
        proTip: "Analytics tools are a minimap with fog of war. Useful — but the fog is still there.",
      },
      {
        id: "m4:highrisk",
        title: "Mixers, Privacy Coins, Bridges, DeFi, NFTs & Staking",
        mins: 9,
        summary: "The high-risk product zoo — and the red flags each one emits.",
        sections: [
          {
            h: "Anonymity-enhancing tech",
            p: "Mixers/tumblers (e.g. Tornado Cash-type protocols) pool and re-emit funds to break trails; privacy coins (Monero, Zcash shielded) hide sender/receiver/amounts at protocol level. Both are legitimate-adjacent privacy tools and laundering staples. A customer whose primary activity is mixers or privacy coins is high-risk by design — your policy should say so out loud.",
            bullets: ["Mixer exposure on inbound funds = enhanced review, often decline", "Privacy-coin listings require an explicit risk decision, documented", "OFAC has designated mixer protocols — screening applies to protocols too"],
          },
          {
            h: "Bridges, DeFi and NFTs",
            p: "Cross-chain bridges move value between chains — and between analytics coverage. DeFi lets users swap, lend and yield without a central operator; NFTs can launder via wash trading and overpriced sales. Staking rewards are a legitimate SoW source but also a way to season funds.",
            bullets: ["Bridge hops are classic layering — track the full multi-chain path", "DeFi: identify the protocol and its risk; 'no operator' ≠ 'no risk'", "NFT purchases with crypto from unknown sources need SoW like anything else"],
          },
          {
            h: "Smart contracts & custody nuances",
            bullets: ["Smart contracts automate flows — read the contract logic before blessing a product", "Staking-as-a-service blends custody and yield: dual risk lens", "Document product-level risk decisions before launch, not after the first alert"],
          },
        ],
        terms: [
          { t: "Mixer", d: "Protocol that pools and remixes funds to obscure trails." },
          { t: "Privacy coin", d: "Cryptocurrency with built-in transaction privacy." },
          { t: "Cross-chain bridge", d: "Moves assets between blockchains." },
        ],
        proTip: "Mixers are the in-game smoke grenades of laundering. Where there's smoke, assume there's a sweaty player.",
      },
      {
        id: "m4:sowsof",
        title: "Source of Wealth & Source of Funds in Crypto",
        mins: 8,
        summary: "'It's from my wallet' is not a source. Here's what actually counts.",
        sections: [
          {
            h: "SoW vs SoF — the crypto edition",
            p: "Source of Wealth is how the customer's total net worth was generated; Source of Funds is where this particular transaction's value came from. In crypto, both must be traced to an economic origin: mining, staking, early purchase, trading profits, airdrops, token sales, employment paid in crypto, or fiat converted on-ramp.",
            bullets: ["SoF: this deposit → which wallet/exchange → which origin event", "SoW: the whole portfolio story, with corroborating evidence", "On-chain trail alone shows movement, not origin — pair it with statements"],
          },
          {
            h: "Acceptable evidence",
            bullets: ["Exchange account statements showing purchase history and fiat on-ramps", "Mining pool payout records, staking dashboards, validator rewards", "Tax filings declaring crypto gains (surprisingly persuasive)", "Sale agreements for tokens/NFTs, ICO allocation records", "On-chain analytics showing a clean, consistent history"],
          },
          {
            h: "Red flags",
            bullets: ["Funds arrive from mixers, darknet-flagged clusters or sanctioned entities", "'Early Bitcoin miner' with no wallet history to show", "Round-tripping: value loops through the customer's own wallets to look seasoned", "Reluctance to disclose origins + threats to move business elsewhere"],
          },
        ],
        terms: [
          { t: "SoW", d: "Origin of total wealth." },
          { t: "SoF", d: "Origin of the specific funds in a transaction." },
        ],
        proTip: "Treat every SoW claim like a lore explanation in a cutscene: fine if it's backed by gameplay footage.",
      },
    ],
    quiz: [
      {
        q: "A deposit arrives showing 40% exposure to a sanctioned mixer. The correct instinct is…",
        options: ["Ignore it — mixers are legal", "Enhanced review; likely decline/exit per policy and sanctions procedure", "Ask the customer nicely to stop", "Only log it at year-end"],
        a: 1,
        why: "Mixer exposure is a high-risk factor; sanctioned mixers additionally trigger sanctions handling.",
      },
      {
        q: "What distinguishes a self-hosted wallet?",
        options: ["The CASP holds the keys", "The user controls the keys, outside CASP custody", "It can't receive funds", "It's illegal in the EU"],
        a: 1,
        why: "Self-hosted (unhosted) wallets are user-controlled; the TFR adds ownership-verification duties for CASPs.",
      },
      {
        q: "Blockchain analytics clustering is…",
        options: ["Court-proof attribution", "Probabilistic entity grouping — investigative intelligence", "Only useful for Bitcoin", "A sanctions list"],
        a: 1,
        why: "Clusters are heuristic and can be wrong; treat output as intelligence to corroborate.",
      },
      {
        q: "Which is acceptable SoW corroboration for crypto wealth?",
        options: ["A screenshot of a wallet balance", "Mining pool payout records plus tax filings", "The customer's word", "A high follower count"],
        a: 1,
        why: "Balances show holdings, not origin; payout records and tax filings evidence how wealth was generated.",
      },
      {
        q: "Cross-chain bridges matter to compliance because…",
        options: ["They're always illegal", "They enable layering across chains and analytics coverage gaps", "They're slow", "They only move NFTs"],
        a: 1,
        why: "Bridges are layering infrastructure and can break trail continuity between analytics ecosystems.",
      },
    ],
  },
  {
    id: "m5",
    num: 5,
    title: "Customer Due Diligence (CDD)",
    short: "Know Your Player",
    stars: 4,
    hue: 120,
    icon: "user",
    blurb:
      "The full customer lifecycle: CIP, identity verification, beneficial ownership, risk assessment, ongoing monitoring, reviews and records.",
    lessons: [
      {
        id: "m5:cip",
        title: "CIP & Identity Verification",
        mins: 8,
        summary: "Identify, then verify — documents, data and liveness, in that order.",
        sections: [
          {
            h: "Customer Identification Programme (CIP)",
            p: "CDD starts with identifying the customer: full name, date of birth, nationality, residence and an official identifier for individuals; legal name, registration number, registered address and legal form for entities. Identification is collecting claims; verification is testing them.",
            bullets: ["Individuals: government ID + address evidence + liveness for remote flows", "Entities: certificate of incorporation, constitution, register extracts", "Occasional transactions above thresholds also trigger CDD"],
          },
          {
            h: "Verification methods",
            p: "Verification uses documents (passport, ID card), data (electronic IDV against authoritative sources) or a combination. Remote onboarding under the AMLR and eIDAS leans on qualified electronic identification where available. For crypto customers, add wallet-ownership verification when self-hosted wallets are involved.",
            bullets: ["Document authenticity checks: holograms, MRZ, chip (NFC) reads", "Electronic IDV: source reliability + integrity of the process matter", "Non-face-to-face = a risk factor, mitigable but must be assessed"],
          },
          {
            h: "When CDD fails",
            bullets: ["If you can't verify, don't onboard — and consider whether a report to the FIAU is warranted", "Existing relationships where CDD breaks down may require exit", "Reliance on third parties (e.g. another obliged entity) doesn't outsource responsibility"],
          },
        ],
        terms: [
          { t: "CIP", d: "Customer Identification Programme." },
          { t: "IDV", d: "Identity Verification — testing the identified claims." },
          { t: "eIDAS", d: "EU framework for electronic identification & trust services." },
        ],
        proTip: "Verification is the anti-smurf check. Anyone can make an account; only real players pass KYC.",
      },
      {
        id: "m5:bo",
        title: "Beneficial Ownership",
        mins: 8,
        summary: "Find the human at the end of the ownership chain. There is always one.",
        sections: [
          {
            h: "Who is a beneficial owner?",
            p: "In the EU, the beneficial owner is the natural person(s) who ultimately owns or controls a customer: typically 25%+ of shares or voting rights, or control via other means (shareholder agreements, board dominance), with senior managing officials as the fallback when no one meets the criteria. The AMLR discussions have pushed toward lower thresholds and tighter BO transparency.",
            bullets: ["Ownership test: 25%+ direct or indirect", "Control test: control without the shares — contracts, family, debt", "Fallback: senior managing official, documented reasoning"],
          },
          {
            h: "Verification in practice",
            p: "Walk the chain: registry extracts at each layer, share certificates, group charts, then corroborate with independent sources. Malta company data lives with the MBR; many structures route through multiple jurisdictions on purpose. Complexity itself is a risk factor.",
            bullets: ["Map every layer; don't stop at the first holding company", "Use BO registers where they exist — but verify, don't trust blindly", "Trusts: identify settlor, trustee, protector, beneficiaries and their controllers"],
          },
          {
            h: "Red flags",
            bullets: ["Layers in secrecy jurisdictions with no commercial story", "Nominee directors/shareholders everywhere", "BO information that changes whenever you ask again", "Customer provides the chart but not the documents behind it"],
          },
        ],
        terms: [
          { t: "UBO", d: "Ultimate Beneficial Owner — the natural person at the end of the chain." },
          { t: "Nominee", d: "Person holding shares/office on another's behalf." },
        ],
        proTip: "Ownership charts are the minimap players draw for you. Verify against the actual terrain.",
      },
      {
        id: "m5:purpose",
        title: "Nature & Purpose + Customer Risk Assessment",
        mins: 7,
        summary: "What is this account for, and how risky is it really?",
        sections: [
          {
            h: "Nature and purpose",
            p: "CDD includes understanding the intended nature and purpose of the relationship: expected products, volumes, geographies and counterparties. This baseline is what ongoing monitoring compares reality against — without it, monitoring has nothing to detect deviation from.",
            bullets: ["Expected monthly volumes and asset types", "Funding sources and jurisdictions involved", "Business rationale that survives one follow-up question"],
          },
          {
            h: "Building the CRA",
            p: "Score risk factors — customer type, product, geography, delivery channel, behaviour — with weights that reflect your BWRA. Output is a rating (low/medium/high or a score) that drives CDD depth, approval level, review frequency and monitoring intensity. The AMLR annexes list the high- and low-risk factors to consider.",
            bullets: ["Weighting must be defensible, not vibes-based", "High-risk factors: PEPs, high-risk third countries, anonymity-favouring products", "Overrides (up or down) require documented rationale and approval"],
          },
          {
            h: "CRA hygiene",
            bullets: ["Every rating change leaves an audit trail", "The model itself is reviewed periodically (see Internal Controls)", "Ratings that never change are a finding waiting to happen"],
          },
        ],
        terms: [
          { t: "Nature & purpose", d: "Expected use of the relationship — the monitoring baseline." },
          { t: "Risk factor", d: "An input that raises or lowers assessed risk." },
        ],
        proTip: "The CRA is your difficulty selector. Set it honestly or the game will set it for you during inspection.",
      },
      {
        id: "m5:monitoring",
        title: "Ongoing Monitoring, Periodic & Trigger Reviews",
        mins: 8,
        summary: "CDD is not a door you walk through once — it's a treadmill.",
        sections: [
          {
            h: "Ongoing monitoring",
            p: "Ongoing monitoring has two engines: scrutiny of transactions (does this match the customer's profile and expected purpose?) and keeping documents and data current. It is continuous, not periodic — the periodic review is just the scheduled health check.",
            bullets: ["Transaction scrutiny against the nature-and-purpose baseline", "Document refresh: expired IDs, stale BO information", "Sanctions/PEP/adverse media screening is continuous, not annual"],
          },
          {
            h: "Periodic reviews",
            p: "Each customer file is revisited on a risk-based schedule — high risk annually (or more), medium every 1–2 years, low risk less often per your policy. The review re-tests identity data, BO, purpose and risk rating.",
            bullets: ["Frequency set in policy, driven by CRA output", "Overdue reviews are a classic examination finding", "Reviews are decisions: maintain, upgrade, downgrade, exit"],
          },
          {
            h: "Trigger reviews",
            bullets: ["PEP or sanctions hit, adverse media, unusual transaction patterns", "Change in ownership, jurisdiction, or product usage", "Document expiry or failed refresh attempts", "Regulator lists change (e.g. country added to high-risk list)"],
          },
        ],
        terms: [
          { t: "Periodic review", d: "Scheduled re-assessment of a customer file." },
          { t: "Trigger/event review", d: "Review prompted by a risk-relevant event." },
        ],
        proTip: "Trigger reviews are random encounters. Keep your party composition ready at all times.",
      },
      {
        id: "m5:records",
        title: "Record Keeping",
        mins: 5,
        summary: "If it isn't recorded, it didn't happen. Five years, retrievable, defensible.",
        sections: [
          {
            h: "The rule",
            p: "EU and Maltese law require retaining CDD records and transaction data for at least five years after the relationship ends (or the occasional transaction completes), then deleting. The FIAU and law enforcement must be able to obtain records promptly.",
            bullets: ["CDD documents + supporting evidence", "Transaction records sufficient to reconstruct individual transactions", "STRs and the underlying analysis"],
          },
          {
            h: "Quality, not just storage",
            bullets: ["Records must be retrievable in reasonable time — 'somewhere in the cloud' fails", "Version-control risk assessments and approvals", "Balance with data protection: retention schedules and deletion actually executed"],
          },
        ],
        terms: [{ t: "Retention period", d: "Minimum 5 years post-relationship under EU/Malta law." }],
        proTip: "Record keeping is your save system. Corrupted saves = replay the whole level under oath.",
      },
    ],
    quiz: [
      {
        q: "Identification vs verification — which is correct?",
        options: ["They're the same thing", "Identification collects claims; verification tests them", "Verification is optional for entities", "Identification requires a passport"],
        a: 1,
        why: "You first identify (data collection), then verify against documents/data.",
      },
      {
        q: "The standard EU beneficial ownership threshold is…",
        options: ["10%", "25% of shares/voting rights or control via other means", "51%", "100%"],
        a: 1,
        why: "25%+ ownership or control via other means, with a senior-official fallback.",
      },
      {
        q: "Why does CDD capture 'nature and purpose'?",
        options: ["For marketing", "It creates the baseline that ongoing monitoring measures against", "It's a FATF formatting rule", "To justify fees"],
        a: 1,
        why: "Monitoring detects deviation from expected behaviour — expectations must be recorded first.",
      },
      {
        q: "A high-risk customer's file should be reviewed…",
        options: ["Never — too sensitive", "At least annually per a risk-based schedule", "Every 5 years", "Only when they complain"],
        a: 1,
        why: "High-risk relationships get the most frequent periodic reviews.",
      },
      {
        q: "Minimum EU/Malta record retention after the relationship ends is…",
        options: ["1 year", "2 years", "5 years", "Forever"],
        a: 2,
        why: "Five years post-relationship, with retrieval capability throughout.",
      },
    ],
  },
];
