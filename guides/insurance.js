export const INSURANCE_GUIDES = [
  {
    id: 'claim-denied-reasons',
    title: 'Claim Denied? 7 Real Reasons Insurers Reject Claims — and How to Fight Back',
    summary: 'Denials usually come down to a handful of predictable causes. Here is what they are, and the exact steps to appeal.',
    lede: 'A denial letter is not the end of the road. Most claim denials trace back to seven predictable causes — and a large share of them are reversed on appeal when the policyholder pushes back with the right evidence.',
    category: 'claims',
    readTime: '8 min read',
    icon: 'C',
    published: '2026-01-12',
    updated: '2026-11-02',
    source: 'National Association of Insurance Commissioners',
    sourceUrl: 'https://content.naic.org/',
    stats: [
      { label: 'Appeals that succeed', value: '~40%' },
      { label: 'Deadline to appeal', value: '180 days' },
      { label: 'Cost to appeal', value: '$0' }
    ],
    sections: [
      { heading: 'Reason 1: Missing or late documentation', body: 'The most common denial is paperwork, not policy. A form submitted after the filing window, a missing receipt, or a signature in the wrong place gives the insurer an easy reason to close the file. Fix: call the claims department, ask exactly which item is missing, and resubmit the same day.' },
      { heading: 'Reason 2: The exclusion clause', body: 'Every policy has a list of things it does not cover — pre-existing conditions, wear and tear, certain natural disasters. Insurers sometimes apply exclusions too broadly. Read the exclusion section yourself and check whether the denial actually matches the wording.' },
      { heading: 'Reason 3: Coverage lapsed before the incident', body: 'If a premium payment was missed, the insurer may claim the policy was inactive on the date of loss. If you paid on time, pull your bank records — payment processing delays on the insurer side are a well-known appeal winner.' },
      { heading: 'Reason 4: Pre-existing condition or misrepresentation', body: 'Health and life insurers may argue a condition existed before coverage started, or that the application contained inaccurate information. If the question on the application was ambiguous, the ambiguity usually works in your favor — insurers wrote the question.' },
      { heading: 'Reason 5: Out-of-network or non-approved provider', body: 'Treatment from a provider outside the approved network can be denied automatically. In emergencies, many regulators require insurers to cover out-of-network care at in-network rates — check your local rules before accepting the denial.' },
      { heading: 'Reason 6: Insufficient proof of loss', body: 'For property claims, photos, receipts, and police or incident reports carry the case. A denial for "insufficient evidence" often just means the adjuster did not receive a complete file. Build a single evidence pack and send it certified.' },
      { heading: 'Reason 7: Deadline disputes and how the appeal actually works', body: 'Ask for the denial in writing with the specific policy language cited. Then submit a written appeal quoting that language and attaching contrary evidence. If the internal appeal fails, every US state has a free Department of Insurance complaint process, and an external review is often available for health claims.' }
    ],
    faq: [
      { q: 'How long do I have to appeal a denied claim?', a: 'It varies by policy and jurisdiction, but 180 days from the denial date is a common window for health insurance. The deadline is printed on the denial letter — never assume you have a year.' },
      { q: 'Do I need a lawyer to appeal?', a: 'Not for a first appeal. Most internal appeals succeed with a well-documented letter. Consider legal help only if the amount is large and the insurer rejects a strong appeal.' },
      { q: 'Can the insurer retaliate if I complain to the regulator?', a: 'Retaliation for filing a regulatory complaint is illegal in most jurisdictions. Regulators handle thousands of complaints a year and the process exists precisely for this situation.' }
    ]
  },
  {
    id: 'surprise-medical-bills',
    title: 'Surprise Medical Bills: What to Do When the Hospital Bill Is Not What You Expected',
    summary: 'You chose an in-network hospital — then a bill arrives from an out-of-network anesthesiologist. Here is how to fight it.',
    lede: 'The bill looked settled: in-network hospital, approved procedure, insurance confirmed. Weeks later, a separate invoice arrives from an out-of-network specialist you never chose. Surprise billing is one of the most common — and most fixable — medical billing problems.',
    category: 'health',
    readTime: '7 min read',
    icon: 'S',
    published: '2026-01-26',
    updated: '2026-10-18',
    source: 'Centers for Medicare & Medicaid Services',
    sourceUrl: 'https://www.cms.gov/',
    stats: [
      { label: 'Bills with errors', value: 'up to 80%' },
      { label: 'Typical negotiation cut', value: '20–50%' },
      { label: 'Time to dispute', value: 'Act fast' }
    ],
    sections: [
      { heading: 'Step 1: Request an itemized bill', body: 'Never negotiate against a summary. An itemized bill lists every charge by code. Common finds: duplicate charges, billed items you never received, and upcoding — billing a more expensive version of a service than the one performed.' },
      { heading: 'Step 2: Check the balance-billing rules in your area', body: 'Many countries and US states now protect patients from balance billing in emergencies and for certain out-of-network providers at in-network facilities. If your bill falls under a protection, cite the rule in writing — insurers and hospitals drop protected charges quickly when asked.' },
      { heading: 'Step 3: Compare against your insurer\'s explanation of benefits', body: 'The EOB shows what the insurer agreed to pay and what it considers a fair rate. Differences between the EOB and the hospital bill are your negotiation evidence. Discrepancies here are extremely common.' },
      { heading: 'Step 4: Negotiate before it goes to collections', body: 'Hospitals routinely settle for 20–50% less, or set up interest-free payment plans, especially for upfront payment offers. Ask for the "prompt-pay discount" and a financial assistance application — nonprofit hospitals are often required to offer one.' },
      { heading: 'Step 5: Escalate if negotiation stalls', body: 'File a complaint with your state insurance department or health regulator, and ask the hospital\'s patient advocate office to review the case. Escalation works best in writing, with dates, names, and copies attached.' }
    ],
    faq: [
      { q: 'Can a hospital send my bill to collections while I dispute it?', a: 'Some will, which is why disputes should be in writing and started early. A formal dispute letter often pauses collection activity — check the rules in your jurisdiction.' },
      { q: 'Does a surprise bill affect my credit score?', a: 'Only if it goes unpaid into collections. Major credit bureaus now wait longer before reporting medical debt, but the safest path is a written dispute plus a payment plan.' },
      { q: 'What if I already paid the bill?', a: 'You can still request a refund. Overpayments and billing errors are recoverable, typically within one to two years depending on local rules.' }
    ]
  },
  {
    id: 'health-insurance-basics',
    title: 'Health Insurance Basics: Deductibles, Copays, and Out-of-Pocket Maximums Explained',
    summary: 'The four numbers on your policy card decide what you actually pay. Learn how they work together before the next doctor visit.',
    lede: 'Deductible, copay, coinsurance, out-of-pocket maximum — these four numbers decide every medical bill you will ever pay. Most people can name them but cannot explain how they interact. Ten minutes here saves real money.',
    category: 'basics',
    readTime: '6 min read',
    icon: 'H',
    published: '2026-02-09',
    updated: '2026-09-30',
    source: 'HealthCare.gov',
    sourceUrl: 'https://www.healthcare.gov/',
    stats: [
      { label: 'Pays before deductible', value: 'You' },
      { label: 'Your share after deductible', value: 'Coinsurance' },
      { label: 'Yearly ceiling', value: 'OOP max' }
    ],
    sections: [
      { heading: 'The deductible: your first layer', body: 'The deductible is what you pay each year before the insurer starts sharing costs. A $1,500 deductible means the first $1,500 of covered services comes from your pocket — except for services exempt from the deductible, like annual checkups.' },
      { heading: 'Copays and coinsurance: your ongoing share', body: 'A copay is a flat fee per visit, like $25 at a doctor. Coinsurance is a percentage split after the deductible — 20% coinsurance means you pay a fifth of the allowed cost. Many plans use both: copays for routine visits, coinsurance for big-ticket items like surgery.' },
      { heading: 'The out-of-pocket maximum: your safety net', body: 'Once your total spending on covered care hits the out-of-pocket maximum, the insurer pays 100% for the rest of the year. This number is the real measure of your plan\'s worst case — compare plans on the OOP max, not just the monthly premium.' },
      { heading: 'How the four numbers work together', body: 'Early in the year you pay full price until the deductible is met. After that, copays and coinsurance kick in. Your payments accumulate toward the out-of-pocket maximum, and past it, everything covered is free to you. A January surgery can cost thousands while the same surgery in December costs a fraction.' },
      { heading: 'Choosing between plans', body: 'Low premium + high deductible suits healthy people with savings. High premium + low deductible suits anyone with regular prescriptions, chronic conditions, or planned procedures. The wrong pairing is the most expensive mistake in health insurance.' }
    ],
    faq: [
      { q: 'Do copays count toward the deductible?', a: 'Usually not — copays typically count toward the out-of-pocket maximum but not the deductible. Check your plan\'s summary of benefits, because plans vary.' },
      { q: 'Is a $0 deductible plan always better?', a: 'No. Zero-deductible plans carry higher premiums and often higher copays. They only win if you use care frequently.' },
      { q: 'What happens if I go out of network?', a: 'Out-of-network care often has a separate, higher deductible and may not count toward your in-network out-of-pocket maximum at all. In emergencies, protections may apply.' }
    ]
  },
  {
    id: 'term-vs-whole-life',
    title: 'Term vs. Whole Life Insurance: Which One Actually Makes Sense?',
    summary: 'One is cheap protection that expires; the other is expensive protection with a savings component. The right answer depends on your goal.',
    lede: 'Whole life insurance is one of the most sold financial products and one of the least understood. Term and whole life solve different problems — and the wrong choice can cost a family hundreds of thousands over a lifetime.',
    category: 'life',
    readTime: '7 min read',
    icon: 'T',
    published: '2026-02-23',
    updated: '2026-10-05',
    source: 'Insurance Information Institute',
    sourceUrl: 'https://www.iii.org/',
    stats: [
      { label: 'Typical cost gap', value: '5–15x' },
      { label: 'Term length options', value: '10–30 yrs' },
      { label: 'Whole life cash growth', value: 'Slow' }
    ],
    sections: [
      { heading: 'What term life does', body: 'Term life pays a fixed benefit if you die during a set period — 10, 20, or 30 years. It is pure insurance: no savings, no investment, no cash value. A healthy 35-year-old can often insure $500,000 for the price of a streaming subscription or two.' },
      { heading: 'What whole life does', body: 'Whole life covers you for life and builds guaranteed cash value that grows slowly at a fixed rate. Premiums are typically five to fifteen times higher than term for the same death benefit. Part of every premium funds the savings component; the rest buys the insurance.' },
      { heading: 'The math most agents skip', body: 'Buy term and invest the difference in a low-cost index fund, and most disciplined savers end up with more than the whole life cash value by retirement. The catch is discipline: the strategy only works if the difference actually gets invested.' },
      { heading: 'When whole life genuinely fits', body: 'Whole life makes sense for high earners who have maxed out other tax-advantaged accounts, want permanent coverage for estate planning, or need a guaranteed asset regardless of market performance. It is a niche tool, not a starter product.' },
      { heading: 'The laddering strategy', body: 'Many families ladder term policies: a 30-year term sized to the mortgage, plus a 20-year term for child-raising years. Coverage shrinks as obligations shrink — and total cost stays a fraction of one whole life policy.' }
    ],
    faq: [
      { q: 'What happens when a term policy expires?', a: 'Coverage simply ends. Some policies convert to permanent coverage without a new medical exam — a valuable option if your health declined. Check for a conversion clause before buying.' },
      { q: 'Can I cash out a whole life policy?', a: 'Yes, by surrendering it or taking a policy loan — but early surrender often triggers fees and a taxable gain. The cash value takes years to exceed the premiums paid.' },
      { q: 'Is life insurance through my employer enough?', a: 'Rarely. Group coverage is usually one to two times salary and ends when the job ends. Most families need ten to twelve times income, bought privately so it survives job changes.' }
    ]
  },
  {
    id: 'car-accident-claim-steps',
    title: 'After a Car Accident: A Step-by-Step Guide to Filing an Auto Insurance Claim',
    summary: 'The first 48 hours decide how smoothly your claim goes. Here is the exact sequence, from the roadside to the payout.',
    lede: 'Adrenaline, damage, and a stranger with a phone camera — a car accident is the worst time to improvise. Claim outcomes are largely decided by what gets documented in the first two days.',
    category: 'auto',
    readTime: '6 min read',
    icon: 'A',
    published: '2026-03-09',
    updated: '2026-10-22',
    source: 'Insurance Information Institute',
    sourceUrl: 'https://www.iii.org/',
    stats: [
      { label: 'Report the claim', value: 'Within 24h' },
      { label: 'Photos to take', value: '10+' },
      { label: 'Police report', value: 'Key evidence' }
    ],
    sections: [
      { heading: 'At the scene: safety first, then documentation', body: 'Move to safety, check for injuries, and call emergency services if anyone is hurt. Then document: photos of both cars from four angles, license plates, the surrounding road, skid marks, and traffic signals. Exchange names, insurance details, and plate numbers — never admit fault at the scene.' },
      { heading: 'Get the police report', body: 'Even for minor damage, a police report is neutral third-party evidence. Insurers weight it heavily in fault disputes. If police do not attend, ask whether a report can be filed at a station or online within the local deadline.' },
      { heading: 'Report the claim quickly', body: 'Most policies require prompt notice — some within 24 hours. Late reporting is a denial risk. When you call, get a claim number and the adjuster\'s name; that number is your tracking key for everything that follows.' },
      { heading: 'The adjuster\'s visit and the repair estimate', body: 'The insurer will inspect the car or accept a repair shop estimate. You generally have the right to choose the repair shop. Get your own written estimate too — if the two differ, the adjuster must explain the gap in writing.' },
      { heading: 'Settlement, rental cover, and total loss', body: 'Review the settlement offer against your own numbers before signing. Ask about rental car coverage and whether your policy includes it. If the car is declared a total loss, the payout is based on actual cash value — check comparable listings and negotiate if the offer is below market.' }
    ],
    faq: [
      { q: 'Should I use my insurer even when the other driver is at fault?', a: 'Often yes — your insurer handles the recovery from the other party. It is usually faster than waiting for their insurer to accept fault, and you may recover your deductible later.' },
      { q: 'Will my premium go up after any claim?', a: 'Not necessarily. Not-at-fault claims often leave premiums untouched, while at-fault claims typically raise them. Accident forgiveness, where offered, shields the first at-fault incident.' },
      { q: 'What if the other driver has no insurance?', a: 'Uninsured motorist coverage — if you bought it — covers the gap. Without it, recovery means suing the driver personally, which rarely pays out.' }
    ]
  },
  {
    id: 'home-insurance-covered',
    title: 'Home Insurance Explained: What Is Actually Covered — and What Is Not',
    summary: 'Floods, earthquakes, mold, and sewer backups are the four surprises that empty savings accounts. Know the gaps before the storm.',
    lede: 'Homeowners discover their policy\'s gaps the week they need it. Standard policies cover fire, theft, wind, and liability — but the disasters that actually bankrupt households are usually the ones sold separately.',
    category: 'home',
    readTime: '7 min read',
    icon: 'H',
    published: '2026-03-23',
    updated: '2026-11-01',
    source: 'Insurance Information Institute',
    sourceUrl: 'https://www.iii.org/',
    stats: [
      { label: 'Flood cover', value: 'Separate' },
      { label: 'Earthquake cover', value: 'Separate' },
      { label: 'Sewer backup', value: 'Rider' }
    ],
    sections: [
      { heading: 'What a standard policy covers', body: 'Four pillars: the dwelling (structure), other structures (garage, fence), personal property (belongings), and liability (injuries or damage you cause). Most policies also pay loss of use — hotel and food costs while the home is uninhabitable.' },
      { heading: 'The four famous exclusions', body: 'Flood and earthquake damage require separate policies. Sewer and drain backup needs a rider that usually costs little. Mold is typically excluded unless it results from a covered sudden event. These four gaps cause most of the heartbreak in home insurance.' },
      { heading: 'Replacement cost vs. actual cash value', body: 'Actual cash value pays the depreciated price of your five-year-old TV. Replacement cost pays what a new one costs today. The premium difference is modest; the payout difference after a total loss is enormous. Insist on replacement cost for both structure and contents.' },
      { heading: 'The 80% rule and underinsurance', body: 'If you insure the home for less than about 80% of its replacement cost, insurers can penalize partial claims proportionally. Rebuild costs have risen sharply in recent years — a policy sized five years ago may be badly underinsured today. Recheck coverage annually.' },
      { heading: 'Documenting your belongings before disaster', body: 'After a fire, listing every possession from memory is nearly impossible. Walk through the home once a year filming every room and drawer, store the video in the cloud, and keep receipts for valuables. Claim payouts roughly track the quality of your documentation.' }
    ],
    faq: [
      { q: 'Does home insurance cover my home office equipment?', a: 'Standard policies cap business property coverage — often around $2,500. A small business rider or separate policy closes the gap if you work from home.' },
      { q: 'Are my jewelry and valuables fully covered?', a: 'Only up to special limits, commonly $1,500–$2,500 for theft. Items above that need to be scheduled individually with appraisals.' },
      { q: 'Will my premium rise after I file a claim?', a: 'Possibly, especially for water or liability claims. Small losses below your deductible plus a few hundred dollars are often better paid out of pocket.' }
    ]
  }
];
