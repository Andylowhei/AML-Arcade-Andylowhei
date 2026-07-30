import type { GameDef } from "./types";

export const GAMES: GameDef[] = [
  {
    id: "red-flag-hunter",
    title: "Red Flag Hunter",
    tagline: "Escalate or clear. The queue won't wait.",
    desc: "You're on the transaction monitoring queue. Ten alerts land on your desk — decide which deserve the MLRO's attention and which are noise.",
    howTo: [
      "Each round shows one customer activity pattern.",
      "Choose ESCALATE (genuine suspicion — send it up) or CLEAR (no suspicion after review).",
      "Correct calls score 100 plus streak bonuses. The why matters as much as the call.",
    ],
    icon: "radar",
    hue: 300,
    rounds: [
      {
        prompt: "Three deposits of €9,500 / €9,800 / €9,900 in one day",
        badge: "Retail customer • Cash branch deposits",
        detail: [
          "Customer normally deposits €1,200/month in salary.",
          "All three deposits made within 4 hours across two branches.",
          "Customer declined to explain the source when asked.",
        ],
        options: [
          { label: "ESCALATE", correct: true, why: "Textbook structuring just under the €10,000 threshold, plus an unexplained source. Classic placement red flags." },
          { label: "CLEAR", correct: false, why: "Repeated sub-threshold deposits far outside the customer's profile are structuring until proven otherwise." },
        ],
      },
      {
        prompt: "Student account: salary in, rent and groceries out",
        badge: "12-month history • Low volumes",
        detail: [
          "Monthly part-time salary of €950 from a known employer.",
          "Standing order for rent, card spend at supermarkets.",
          "No international activity, no cash.",
        ],
        options: [
          { label: "CLEAR", correct: true, why: "Behaviour matches profile and purpose exactly. This is what a healthy low-risk account looks like." },
          { label: "ESCALATE", correct: false, why: "Nothing deviates from the expected nature and purpose — escalating here is queue noise." },
        ],
      },
      {
        prompt: "€250,000 deposit, 90% wired out in 48 hours",
        badge: "New customer • High-risk corridor",
        detail: [
          "Account opened 3 weeks ago; declared purpose was 'savings'.",
          "€225,000 sent to a company in a FATF grey-listed jurisdiction.",
          "Beneficiary company incorporated 2 months ago, no web presence.",
        ],
        options: [
          { label: "ESCALATE", correct: true, why: "Pass-through of a large new deposit to a fresh shell in a high-risk jurisdiction — layering pattern, plus profile mismatch." },
          { label: "CLEAR", correct: false, why: "Large rapid outflow contradicting the declared purpose is exactly what monitoring exists to catch." },
        ],
      },
      {
        prompt: "Matured deposit used to buy a car from a dealership",
        badge: "10-year customer • Funds on file",
        detail: [
          "€28,000 from a 5-year term deposit maturing this month.",
          "Payment sent directly to a franchised car dealer.",
          "Customer's income and history fully consistent.",
        ],
        options: [
          { label: "CLEAR", correct: true, why: "Source is the firm's own matured deposit, destination is a real dealer, profile consistent. Nothing to suspect." },
          { label: "ESCALATE", correct: false, why: "Every element is explained and consistent — this is a false-positive trap for trigger-happy analysts." },
        ],
      },
      {
        prompt: "Customer threatens to leave after €40,000 cash deposit query",
        badge: "Cash deposit • Hostile response",
        detail: [
          "Asked for source of a €40,000 cash deposit.",
          "'It's my money, this is harassment — I'll close my account.'",
          "Two similar cash deposits in the prior quarter, also unexplained.",
        ],
        options: [
          { label: "ESCALATE", correct: true, why: "Refusal to explain repeated large cash plus pressure tactics is a strong suspicion factor. Document and send it up." },
          { label: "CLEAR", correct: false, why: "Hostility isn't proof — but repeated unexplained cash plus evasion of questions warrants review." },
        ],
      },
      {
        prompt: "2.1 BTC arriving from a designated mixer",
        badge: "Crypto deposit • Sanctions-flagged protocol",
        detail: [
          "Analytics flags the sending cluster as a sanctioned mixing service.",
          "Exposure: 85% of the value traces through the mixer.",
          "Customer registered yesterday; no other history.",
        ],
        options: [
          { label: "ESCALATE", correct: true, why: "Mixer exposure from a sanctioned protocol is both an ML red flag and a potential sanctions event — immediate escalation and sanctions handling." },
          { label: "CLEAR", correct: false, why: "Designated mixer exposure is never a clear. Check your sanctions procedure." },
        ],
      },
      {
        prompt: "Pensioner: pension in, utilities and pharmacy out",
        badge: "20-year history • Dormant-safe pattern",
        detail: [
          "State pension of €1,400 monthly, same day each month.",
          "Direct debits for utilities; card spend at pharmacy and grocer.",
          "One-off €300 transfer to a grandchild for a birthday.",
        ],
        options: [
          { label: "CLEAR", correct: true, why: "Stable, explainable, consistent with profile. The birthday transfer is normal life, not laundering." },
          { label: "ESCALATE", correct: false, why: "Nothing deviates. Reporting this would be defensive noise." },
        ],
      },
      {
        prompt: "20 unrelated senders funding one account daily",
        badge: "Fan-in pattern • Same-day outflows",
        detail: [
          "Small transfers (€150–€400) from 20 different people.",
          "Consolidated balance moved out same day to a single foreign IBAN.",
          "Account holder is a 19-year-old with no declared business.",
        ],
        options: [
          { label: "ESCALATE", correct: true, why: "Fan-in/fan-out consolidation by an account with no business rationale is a mule-herding pattern. The 19-year-old is likely recruited, not mastermind." },
          { label: "CLEAR", correct: false, why: "Many-to-one-to-one with same-day velocity is coordination — not coincidence." },
        ],
      },
      {
        prompt: "Card used in 6 countries in 24 hours",
        badge: "Travel pattern? • Customer reachable",
        detail: [
          "Transactions in 6 countries within one day — physically impossible travel.",
          "Customer confirms they are at home; card still in their wallet.",
          "No prior travel history on the account.",
        ],
        options: [
          { label: "ESCALATE", correct: true, why: "Impossible travel = account takeover/fraud. Protect the customer and investigate — fraud is a predicate offence." },
          { label: "CLEAR", correct: false, why: "Physically impossible geography with the customer confirming non-travel is compromised-card fraud." },
        ],
      },
      {
        prompt: "Transfers between the customer's own accounts at two banks",
        badge: "Own-name transfers • Round amounts",
        detail: [
          "Monthly €5,000 transfer to the customer's own account at another bank.",
          "Both accounts in the customer's name, salary funds the flow.",
          "No third parties, no high-risk geographies.",
        ],
        options: [
          { label: "CLEAR", correct: true, why: "Own-account transfers with consistent funding and no third parties are usually benign — though keep watching for new counterparties." },
          { label: "ESCALATE", correct: false, why: "Round amounts alone between own accounts don't create suspicion without more — but note the pattern for future reference." },
        ],
      },
    ],
  },
  {
    id: "risk-rampage",
    title: "Risk Rampage",
    tagline: "SDD. CDD. EDD. Sort them fast.",
    desc: "Twelve customers walk into onboarding. Apply the Risk-Based Approach: which get simplified measures, standard CDD, or enhanced due diligence?",
    howTo: [
      "Read the customer profile and risk factors.",
      "Assign them to SDD, standard CDD or EDD.",
      "Remember: SDD needs a supporting risk assessment; EDD is mandatory for the high-risk cases.",
    ],
    icon: "scale",
    hue: 45,
    rounds: [
      {
        prompt: "EU-listed company on a regulated market",
        badge: "Public disclosures • EU regulated exchange",
        detail: [
          "Shares listed on an EU regulated market with disclosure requirements.",
          "Ownership fully transparent through market filings.",
          "No other risk factors.",
        ],
        options: [
          { label: "SDD", correct: true, why: "Listed companies subject to disclosure requirements are the classic low-risk population eligible for simplified measures." },
          { label: "CDD", correct: false, why: "Acceptable in practice, but the framework exists precisely so transparent listed issuers can receive SDD." },
          { label: "EDD", correct: false, why: "Nothing here raises risk — EDD would misallocate effort." },
        ],
      },
      {
        prompt: "Daughter of a serving foreign trade minister",
        badge: "PEP family member • New to crypto",
        detail: [
          "Father is a current foreign government minister.",
          "Wants to exchange €50,000 of savings into stablecoins.",
          "Source declared as family gifts.",
        ],
        options: [
          { label: "EDD", correct: true, why: "Family member of a foreign PEP = RCA. Mandatory EDD: establish SoW/SoF ('family gifts' needs evidence), senior approval, enhanced monitoring." },
          { label: "CDD", correct: false, why: "RCAs of foreign PEPs attract the same EDD treatment as the PEP." },
          { label: "SDD", correct: false, why: "Never simplified for PEP families." },
        ],
      },
      {
        prompt: "Salaried engineer, modest expected volumes",
        badge: "Domestic resident • Face-to-face IDV",
        detail: [
          "Employed locally, verifiable salary of €3,500/month.",
          "Expects small, infrequent EUR→BTC purchases.",
          "No risk factors; documents verified in person.",
        ],
        options: [
          { label: "SDD", correct: true, why: "With a documented low-risk assessment, simplified measures are appropriate for this profile." },
          { label: "CDD", correct: false, why: "Standard CDD is acceptable, but the profile is squarely low-risk — the RBA rewards recognising that." },
          { label: "EDD", correct: false, why: "No high-risk factors present." },
        ],
      },
      {
        prompt: "Customer resident in an EU-listed high-risk third country",
        badge: "High-risk jurisdiction • New relationship",
        detail: [
          "Residence in a jurisdiction on the EU's high-risk third-country list.",
          "Wants custodial wallet services.",
          "Otherwise cooperative and transparent.",
        ],
        options: [
          { label: "EDD", correct: true, why: "High-risk third-country connections trigger mandatory countermeasures/EDD under the AML framework — regardless of how cooperative the customer is." },
          { label: "CDD", correct: false, why: "Listed high-risk jurisdictions require enhanced measures by law." },
          { label: "SDD", correct: false, why: "Simplified measures are prohibited for high-risk third-country situations." },
        ],
      },
      {
        prompt: "Crypto trader: BTC/EUR, salary-funded",
        badge: "Transparent flows • Exchange statements available",
        detail: [
          "Trades spot BTC/EUR; funds come from verifiable salary.",
          "Exchange statements corroborate 2 years of activity.",
          "No anonymity products, no high-risk geographies.",
        ],
        options: [
          { label: "CDD", correct: true, why: "A normal, evidenced crypto customer: standard CDD with ongoing monitoring. Not low enough for SDD (crypto carries inherent factors), not high enough for EDD." },
          { label: "SDD", correct: false, why: "Crypto-asset services carry inherent risk factors; SDD needs a stronger low-risk case." },
          { label: "EDD", correct: false, why: "Everything is transparent and consistent — EDD isn't triggered by being a crypto customer alone." },
        ],
      },
      {
        prompt: "Charity receiving donations from a grey-listed jurisdiction",
        badge: "NPO • Cross-border donations",
        detail: [
          "Registered non-profit collecting donations.",
          "30% of inflows arrive from a FATF grey-listed country.",
          "Beneficiary regions overlap with active conflict zones.",
        ],
        options: [
          { label: "EDD", correct: true, why: "NPOs with grey-list funding and conflict-zone exposure carry real TF risk (FATF R8). Enhanced measures: understand donors, destinations and controls." },
          { label: "CDD", correct: false, why: "The TF risk factors here push this beyond standard measures." },
          { label: "SDD", correct: false, why: "Charities are not automatically low-risk — this one has direct TF risk factors." },
        ],
      },
      {
        prompt: "Applicant with active fraud investigation headlines",
        badge: "Adverse media • Credible sources",
        detail: [
          "Two credible outlets report an ongoing fraud investigation.",
          "Allegations relate directly to financial dealings.",
          "Applicant offers no explanation; case is live.",
        ],
        options: [
          { label: "EDD", correct: true, why: "Live, credible, relevant allegations = high-risk. EDD at minimum; depending on severity, the firm may decline." },
          { label: "CDD", correct: false, why: "Active financial-crime allegations require enhanced scrutiny, not business as usual." },
          { label: "SDD", correct: false, why: "Adverse media of this kind moves the file the other way." },
        ],
      },
      {
        prompt: "Occasional €800 exchange, fully verified",
        badge: "One-off transaction • No business relationship",
        detail: [
          "Walk-in customer exchanging €800 once.",
          "ID verified, no other risk factors.",
          "Below thresholds, no suspicion.",
        ],
        options: [
          { label: "SDD", correct: true, why: "Low-value occasional transactions with no risk factors are the textbook SDD case — with CDD-level identity checks still performed." },
          { label: "CDD", correct: false, why: "Defensible, but the RBA explicitly permits simplification here." },
          { label: "EDD", correct: false, why: "No factor justifies enhancement." },
        ],
      },
      {
        prompt: "Trust with nominee layers in a secrecy jurisdiction",
        badge: "Complex structure • Opaque control",
        detail: [
          "Discretionary trust settled through nominees.",
          "Trustee in a secrecy jurisdiction; beneficiaries undisclosed so far.",
          "Expected volumes are significant.",
        ],
        options: [
          { label: "EDD", correct: true, why: "Complex, opaque structures with secrecy-jurisdiction layers are core ML risk: identify all parties and controllers, understand the rationale, enhance everything." },
          { label: "CDD", correct: false, why: "Opacity plus complexity plus secrecy jurisdiction exceeds standard measures." },
          { label: "SDD", correct: false, why: "The opposite direction entirely." },
        ],
      },
      {
        prompt: "Long-standing customer, stable behaviour",
        badge: "5 years • Reviews up to date",
        detail: [
          "Medium-risk rating at onboarding; behaviour never deviated.",
          "Documents current; no hits, no adverse media.",
          "No product or geography changes.",
        ],
        options: [
          { label: "CDD", correct: true, why: "Stable medium-risk relationships continue under standard CDD with periodic reviews. Good behaviour doesn't automatically buy SDD." },
          { label: "SDD", correct: false, why: "Stability supports staying at CDD; downgrading to SDD needs its own risk assessment and usually lower inherent risk." },
          { label: "EDD", correct: false, why: "Nothing has changed to warrant enhancement." },
        ],
      },
      {
        prompt: "Cash-intensive business: laundromat chain",
        badge: "High cash volumes • Declared turnover €900k/yr",
        detail: [
          "Operates six coin laundromats; mostly cash takings.",
          "Deposits have doubled in 6 months without new locations.",
          "Wants crypto exchange services 'for diversification'.",
        ],
        options: [
          { label: "EDD", correct: true, why: "Cash-intensive business plus unexplained deposit growth plus a new crypto appetite: verify turnover, establish SoF/SoW properly — enhanced measures." },
          { label: "CDD", correct: false, why: "The growth anomaly on top of inherent cash risk pushes this past standard." },
          { label: "SDD", correct: false, why: "Cash intensity is an elevating factor, never a simplifying one." },
        ],
      },
      {
        prompt: "Dormant account suddenly receiving €75,000",
        badge: "Re-activation • Foreign sender",
        detail: [
          "Account unused for 3 years.",
          "Single €75,000 transfer from an unrelated foreign company.",
          "Customer unreachable for two weeks.",
        ],
        options: [
          { label: "EDD", correct: true, why: "Dormant re-activation with a large third-party foreign inflow and an unreachable customer: investigate source, re-verify identity, enhance before any further activity." },
          { label: "CDD", correct: false, why: "The combination of dormancy, size, third party and unreachability exceeds standard handling." },
          { label: "SDD", correct: false, why: "This is the exact scenario SDD must never touch." },
        ],
      },
    ],
  },
  {
    id: "sanctions-blitz",
    title: "Sanctions Blitz",
    tagline: "Blocked or not? The 50% rule decides.",
    desc: "Ownership chains, cascades and sectoral traps. For each structure, decide whether an EU person must treat the entity or activity as prohibited.",
    howTo: [
      "Each round presents an ownership structure or scenario.",
      "Decide BLOCKED (prohibited / freeze applies) or NOT BLOCKED.",
      "Apply OFAC's 50% aggregation logic and the EU owned-or-controlled test.",
    ],
    icon: "ban",
    hue: 230,
    rounds: [
      {
        prompt: "SDN Ivan owns 100% of Alpha Trading Ltd",
        badge: "Direct ownership • No list entry for Alpha",
        detail: [
          "Ivan is individually designated on the EU and OFAC lists.",
          "Alpha Trading Ltd is not named on any list.",
          "Ivan holds all shares and is sole director.",
        ],
        options: [
          { label: "BLOCKED", correct: true, why: "100% owned by a designated person: Alpha is blocked under both the OFAC 50% Rule and the EU owned-or-controlled test — no listing needed." },
          { label: "NOT BLOCKED", correct: false, why: "It's not on the list — but ownership by a designated person blocks it anyway." },
        ],
      },
      {
        prompt: "SDN-A owns 30% + SDN-B owns 25% of Beta Holdings",
        badge: "Two designated holders",
        detail: [
          "Both shareholders are individually designated.",
          "The remaining 45% is held by an unrelated, clean investor.",
          "No other control arrangements.",
        ],
        options: [
          { label: "BLOCKED", correct: true, why: "OFAC aggregates designated persons' stakes: 30% + 25% = 55% ≥ 50%. Beta is blocked despite no single majority holder." },
          { label: "NOT BLOCKED", correct: false, why: "No single SDN holds 50% — but aggregation is the whole point of the rule." },
        ],
      },
      {
        prompt: "SDN owns 60% of HoldCo; HoldCo owns 60% of Delta",
        badge: "Cascading ownership",
        detail: [
          "HoldCo is blocked (60% SDN-owned).",
          "Delta is 60% owned by HoldCo.",
          "The remaining 40% of Delta is widely held.",
        ],
        options: [
          { label: "BLOCKED", correct: true, why: "The rule cascades: any entity 50%+ owned by a blocked entity is itself blocked. HoldCo is blocked, so Delta is too — indirect ownership counts." },
          { label: "NOT BLOCKED", correct: false, why: "The SDN's indirect stake is only 36% — but blocking flows through blocked parents regardless." },
        ],
      },
      {
        prompt: "SDN owns 49% of Gamma; unrelated founder keeps 51%",
        badge: "Below threshold • But who really decides?",
        detail: [
          "No other SDN involvement.",
          "The SDN holds a board seat and veto rights over budgets.",
          "Founder runs day-to-day operations.",
        ],
        options: [
          { label: "NOT BLOCKED", correct: true, why: "Ownership-wise, under 50% with no aggregation. But the EU control test bites: veto rights and board influence may mean 'controlled' — escalate for control analysis. The ownership answer is 'not blocked'; the workflow answer is 'not closed'." },
          { label: "BLOCKED", correct: false, why: "Automatic blocking doesn't apply below 50% — though control indicators here demand a formal control assessment before you sleep." },
        ],
      },
      {
        prompt: "Providing wallet custody to a Russian national under the EU Russia regime",
        badge: "Sectoral measure • Crypto-specific",
        detail: [
          "Customer is a Russian national resident in Russia.",
          "Requests custody of €50,000 in crypto-assets.",
          "No designation on any list.",
        ],
        options: [
          { label: "BLOCKED", correct: true, why: "Not a freeze — a sectoral prohibition. EU Russia sanctions prohibit providing crypto-asset wallet, account or custody services to Russian nationals/residents (narrow carve-outs aside)." },
          { label: "NOT BLOCKED", correct: false, why: "They're not designated — but sectoral sanctions prohibit the service itself." },
        ],
      },
      {
        prompt: "Designated person's transaction covered by an official licence",
        badge: "Derogation • Competent authority licence",
        detail: [
          "The Sanctions Monitoring Board issued a specific licence.",
          "Licence covers exactly this category of funds transfer.",
          "All licence conditions are documented and met.",
        ],
        options: [
          { label: "NOT BLOCKED", correct: true, why: "A valid, specific licence from the competent authority lawfully permits what would otherwise be prohibited — verify scope and conditions precisely." },
          { label: "BLOCKED", correct: false, why: "Licences and derogations are the legal release valve; the designated status alone doesn't override a valid licence." },
        ],
      },
      {
        prompt: "Vessel 'Ocean Star' — IMO 9123456, renamed from designated 'Star Fortune'",
        badge: "Vessel screening • IMO match",
        detail: [
          "Name changed; flag changed to a convenience registry.",
          "IMO number matches a designated vessel.",
          "AIS went dark for 11 days near a sanctioned corridor.",
        ],
        options: [
          { label: "BLOCKED", correct: true, why: "The IMO number survives renames — this is the designated vessel. Freeze obligations apply to the asset; the renaming and dark AIS are evasion garnish." },
          { label: "NOT BLOCKED", correct: false, why: "Different name, different flag — but the IMO number is the true identity, and it matches." },
        ],
      },
      {
        prompt: "EU-owned company trading widgets with a non-listed Russian buyer",
        badge: "No designations • Widgets not dual-use",
        detail: [
          "Buyer is not designated and not 50%+ owned by anyone designated.",
          "Goods are ordinary consumer widgets — not on dual-use or restricted lists.",
          "No sectoral prohibition covers this product category.",
        ],
        options: [
          { label: "NOT BLOCKED", correct: true, why: "No designation, no ownership issue, no sectoral or dual-use restriction on these goods. Sanctions are targeted — this trade is outside the prohibitions (still screen and document)." },
          { label: "BLOCKED", correct: false, why: "A blanket 'no Russia trade' rule doesn't exist — prohibitions are list-, sector- and goods-specific." },
        ],
      },
    ],
  },
  {
    id: "typology-takedown",
    title: "Typology Takedown",
    tagline: "Name the crime behind the pattern.",
    desc: "Ten activity patterns, each hiding a financial crime typology. Match the red flags to the right enemy before it cashes out.",
    howTo: [
      "Read the transaction pattern and context.",
      "Pick the typology that best fits the behaviour.",
      "Some patterns overlap — choose the strongest match.",
    ],
    icon: "flag",
    hue: 15,
    rounds: [
      {
        prompt: "Deposits of €9,900 by four different people, same week",
        badge: "Multiple actors • Sub-threshold amounts",
        detail: [
          "Four individuals each deposit just under €10,000.",
          "All funds end up with one beneficiary account.",
          "Depositors share a residential address with the beneficiary.",
        ],
        options: [
          { label: "Smurfing / structuring", correct: true, why: "Multiple people splitting value under the threshold for one beneficiary — the definition of a smurf network." },
          { label: "TBML", correct: false, why: "No trade or invoicing involved — this is cash-layering behaviour." },
          { label: "Ransomware", correct: false, why: "Ransomware shows extortion-to-cashout flows, not coordinated sub-threshold deposits." },
          { label: "Tax evasion", correct: false, why: "Possible downstream, but the pattern itself is structuring." },
        ],
      },
      {
        prompt: "Import invoices at 5× market price from a 'related' supplier",
        badge: "Cross-border trade • Price anomaly",
        detail: [
          "Electronics invoiced at €500/unit against a €100 market benchmark.",
          "Supplier shares directors with the importer.",
          "Volumes don't match the importer's actual sales.",
        ],
        options: [
          { label: "Trade-Based Money Laundering", correct: true, why: "Over-invoicing between related parties to move value across a border — textbook TBML." },
          { label: "Romance scam", correct: false, why: "No victim relationship dynamics here; this is trade mispricing." },
          { label: "Structuring", correct: false, why: "No sub-threshold splitting — value moves via fake prices." },
          { label: "Darknet markets", correct: false, why: "Legitimate-looking trade channels, not marketplace escrow flows." },
        ],
      },
      {
        prompt: "200 small donations to a 'charity', then cash withdrawals near a conflict zone",
        badge: "NPO • Aggregation then cash-out",
        detail: [
          "Donations of €50–€200 from unrelated individuals.",
          "Funds consolidated, then withdrawn as cash abroad.",
          "The 'charity' has no verifiable aid activity.",
        ],
        options: [
          { label: "Terrorist financing", correct: true, why: "Clean-source small amounts, aggregated and moved to a conflict zone via a fake charity — the classic TF funnel (FATF R8 territory)." },
          { label: "Pig butchering", correct: false, why: "No grooming victim or fake platform — this is abuse of an NPO." },
          { label: "Insider trading", correct: false, why: "No securities involved at all." },
          { label: "TBML", correct: false, why: "No trade mispricing — this is donation-channel abuse." },
        ],
      },
      {
        prompt: "Hospital pays a Bitcoin 'invoice'; funds hit a mixer, then cash out at an exchange",
        badge: "Extortion proceeds • On-chain layering",
        detail: [
          "The 'invoice' followed encrypted-system downtime at the hospital.",
          "Payment moved through a mixing service within an hour.",
          "Cash-out at an exchange with a fresh KYC account.",
        ],
        options: [
          { label: "Ransomware", correct: true, why: "Extortion payment layered through a mixer and cashed out — the ransomware lifecycle in three hops." },
          { label: "Romance scam", correct: false, why: "No personal relationship grooming; this is coercive extortion." },
          { label: "Tax evasion", correct: false, why: "The origin here is extortion, not undeclared income." },
          { label: "Sanctions evasion", correct: false, why: "No designated parties or restricted goods — this is extortion proceeds." },
        ],
      },
      {
        prompt: "New customer moves life savings to a 'trading platform' promising 2% daily",
        badge: "Victim pattern • Coached behaviour",
        detail: [
          "Customer met a 'mentor' on social media three weeks ago.",
          "Platform dashboard shows growing profits; withdrawals 'pending fees'.",
          "Customer is defensive and repeating scripted phrases.",
        ],
        options: [
          { label: "Investment scam / pig butchering", correct: true, why: "Grooming, fabricated returns, withdrawal friction and coached answers — the pig butchering playbook." },
          { label: "Mule recruitment", correct: false, why: "Mules move others' money; this customer is the victim funding a fake platform." },
          { label: "TBML", correct: false, why: "No trade involved." },
          { label: "Structuring", correct: false, why: "Large transfers to one platform — no threshold-splitting pattern." },
        ],
      },
      {
        prompt: "BTC → privacy coin → bridge → no-KYC DEX sale",
        badge: "Conversion cascade • Anonymity stack",
        detail: [
          "Four conversions across two chains in one day.",
          "Each hop increases opacity (privacy coin, then unregulated venue).",
          "No economic purpose for the route.",
        ],
        options: [
          { label: "Crypto layering", correct: true, why: "A conversion cascade through anonymity tech with no economic rationale — layering optimised for trail-breaking." },
          { label: "Legitimate arbitrage", correct: false, why: "Arbitrage is fast but rational; privacy coin + no-KYC exit isn't profit-seeking, it's concealment." },
          { label: "Staking rewards", correct: false, why: "Staking yields appear as inflows, not conversion cascades." },
          { label: "Terrorist financing", correct: false, why: "Possible downstream, but the pattern itself is the layering engine — report what you see." },
        ],
      },
      {
        prompt: "Round-number 'consulting' invoices from a shell with no staff or website",
        badge: "Corporate vehicle • No substance",
        detail: [
          "Invoices of exactly €25,000, quarterly, referencing 'consulting services'.",
          "Issuing company has no employees, site or deliverables.",
          "Payments arrive from three unrelated businesses.",
        ],
        options: [
          { label: "Shell-company invoicing (ML)", correct: true, why: "Substance-less invoicing for vague services with round amounts is the corporate laundering vehicle." },
          { label: "Romance scam", correct: false, why: "No victim grooming — this is fabricated trade in services." },
          { label: "Ransomware", correct: false, why: "No extortion or encryption element." },
          { label: "Smurfing", correct: false, why: "No sub-threshold splitting — the invoices themselves are the vehicle." },
        ],
      },
      {
        prompt: "Steady small inflows from P2P platforms, then lump-sum withdrawal",
        badge: "Vendor pattern • Marketplace economics",
        detail: [
          "Hundreds of small receipts from peer-to-peer exchange users.",
          "Consolidated balance withdrawn in one lump to a foreign account.",
          "Account narrative references 'online retail'.",
        ],
        options: [
          { label: "Darknet market proceeds", correct: true, why: "Many small receipts (customer payments) consolidated and cashed out — the vendor cash-out signature." },
          { label: "Payroll service", correct: false, why: "Payroll flows outward to many people, not inward from hundreds of P2P users." },
          { label: "Charity donations", correct: false, why: "Donations don't aggregate into personal lump-sum foreign withdrawals." },
          { label: "Tax evasion", correct: false, why: "Possibly overlapping, but the receipt pattern points to marketplace sales." },
        ],
      },
      {
        prompt: "Elderly customer wiring 'customs fees' for an inherited fortune",
        badge: "Advance-fee • Urgency script",
        detail: [
          "'Solicitor' emails demand fees to release a large inheritance.",
          "Customer has already sent three 'final' payments.",
          "New beneficiary details arrive with each request.",
        ],
        options: [
          { label: "Advance-fee fraud", correct: true, why: "Fees to release phantom funds, escalating urgency, rotating beneficiaries — advance-fee fraud preying on the elderly." },
          { label: "Human trafficking", correct: false, why: "No exploitation of persons — this is deception for fees." },
          { label: "TBML", correct: false, why: "No goods or trade mispricing involved." },
          { label: "Sanctions evasion", correct: false, why: "No designated parties; this is plain fraud." },
        ],
      },
      {
        prompt: "Trading losses magically offset by third-party deposits from abroad",
        badge: "Unrelated funder • No economic link",
        detail: [
          "Customer's trading account repeatedly runs losses.",
          "Unrelated foreign individuals top it up 'as a favour'.",
          "No loan agreements, no repayment history.",
        ],
        options: [
          { label: "Third-party laundering / tax evasion layer", correct: true, why: "Losses funded by unrelated third parties with no economic rationale — the account is a laundering conduit, and undeclared foreign funds raise tax-evasion questions." },
          { label: "Generous friends", correct: false, why: "Repeated loss-covering by strangers with no documentation is not friendship; it's a pattern." },
          { label: "Pig butchering", correct: false, why: "Victims send money out to fake platforms — here money comes in." },
          { label: "Ransomware", correct: false, why: "No extortion signature; the anomaly is the funding source." },
        ],
      },
    ],
  },
];

export function getGame(id: string): GameDef | undefined {
  return GAMES.find((g) => g.id === id);
}
