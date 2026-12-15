const source = (title, url) => ({ title, url });

export const EDITORIAL_DEFAULTS = {
  author: 'InsuranceCase Editorial Team',
  reviewer: 'InsuranceCase Editorial Review',
  published: '2026-12-12',
  reviewed: '2026-12-15',
  scope: 'General education only. Rules, definitions, limits, deadlines, and protections vary by country, state, insurer, lender, provider, and policy.',
};

const SOURCES = {
  insurance: [
    source('National Association of Insurance Commissioners: Consumer resources', 'https://content.naic.org/consumer'),
    source('Insurance Information Institute: Insurance basics', 'https://www.iii.org/'),
  ],
  consumerInsurance: [
    source('Consumer Financial Protection Bureau: Insurance resources', 'https://www.consumerfinance.gov/consumer-tools/insurance/'),
    source('National Association of Insurance Commissioners: Consumer resources', 'https://content.naic.org/consumer'),
  ],
  taxes: [
    source('Internal Revenue Service: Estimated taxes', 'https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes'),
    source('Internal Revenue Service: Small business and self-employed guidance', 'https://www.irs.gov/businesses/small-businesses-self-employed'),
  ],
  credit: [
    source('Consumer Financial Protection Bureau: Credit cards', 'https://www.consumerfinance.gov/consumer-tools/credit-cards/'),
    source('Consumer Financial Protection Bureau: Credit reports and scores', 'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/'),
  ],
  lending: [
    source('Consumer Financial Protection Bureau: Mortgages and home loans', 'https://www.consumerfinance.gov/consumer-tools/mortgages/'),
    source('Consumer Financial Protection Bureau: Credit reports and scores', 'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/'),
  ],
  bnpl: [
    source('Consumer Financial Protection Bureau: Buy now, pay later', 'https://www.consumerfinance.gov/consumer-tools/buy-now-pay-later/'),
    source('Federal Trade Commission: Credit and loans guidance', 'https://consumer.ftc.gov/credit-loans-debt'),
  ],
  banking: [
    source('Consumer Financial Protection Bureau: Bank accounts and services', 'https://www.consumerfinance.gov/consumer-tools/bank-accounts/'),
    source('Federal Deposit Insurance Corporation: Deposit insurance', 'https://www.fdic.gov/resources/deposit-insurance/'),
  ],
  investing: [
    source('Investor.gov: Asset allocation and diversification', 'https://www.investor.gov/introduction-investing/investing-basics/asset-allocation-diversification-and-rebalancing'),
    source('FINRA: Investing basics', 'https://www.finra.org/investors/investing/investing-basics'),
  ],
  cashProducts: [
    source('Federal Deposit Insurance Corporation: Deposit insurance', 'https://www.fdic.gov/resources/deposit-insurance/'),
    source('Investor.gov: Money market funds', 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds/money-market-funds'),
  ],
};

export const ARTICLE_EDITORIAL = {
  'insurance-underwriting-red-flags': { sources: SOURCES.insurance, worksheet: { prompt: 'Before requesting a quote, write down the facts an insurer would need to understand your real risk.', checks: ['Property or activity and its actual use', 'Previous losses, safety controls, and documents available', 'Assumptions that must be confirmed in writing'] } },
  'how-to-read-insurance-declarations-page': { sources: SOURCES.consumerInsurance, worksheet: { prompt: 'Use your declarations page as a one-page annual review.', checks: ['Named insured, location, dates, limits, and deductibles', 'Sub-limits, endorsements, and valuation basis', 'One correction or question to send to the insurer'] } },
  'actual-cash-value-vs-replacement-cost': { sources: SOURCES.insurance, worksheet: { prompt: 'Choose one room or equipment list and compare its likely settlement with the cost of a similar replacement.', checks: ['Valuation method and depreciation assumption', 'Receipts, photos, serial numbers, and current prices', 'Time limit and evidence needed to recover depreciation'] } },
  'insurance-subrogation-explained': { sources: SOURCES.consumerInsurance, worksheet: { prompt: 'Create a recovery file before responding to another party after a loss.', checks: ['Claim number, timeline, photos, invoices, and witnesses', 'Any release, waiver, or direct-payment request', 'Question to ask about recovering the deductible'] } },
  'coordination-of-benefits-insurance': { sources: SOURCES.consumerInsurance, worksheet: { prompt: 'Build a benefits map for every policy that might respond to the same bill.', checks: ['Primary policy and secondary policy', 'Required explanation of benefits or settlement document', 'Deductibles, exclusions, deadlines, and appeal route'] } },
  'insurance-coverage-gap-audit': { sources: SOURCES.insurance, worksheet: { prompt: 'List the five losses that would be hardest for your household or business to fund tomorrow.', checks: ['Policy, limit, deductible, and exclusion for each risk', 'Severity and recovery-time score from 1 to 5', 'One action, owner, and review date for each priority gap'] } },
  'life-insurance-beneficiary-mistakes': { sources: SOURCES.consumerInsurance, worksheet: { prompt: 'Test each beneficiary form against one family-change scenario and one death-before-beneficiary scenario.', checks: ['Primary and contingent percentages total 100%', 'Provider confirmation and current identifying details', 'Local advice needed for minors, trusts, or benefits'] } },
  'vacant-home-insurance-clause': { sources: SOURCES.insurance, worksheet: { prompt: 'Prepare a written absence plan before leaving a property empty.', checks: ['Policy definition, notification threshold, and endorsement', 'Visitor frequency, inspection log, and emergency contact', 'Heat, water, security, renovation, and evidence plan'] } },
  'proof-of-loss-insurance-claim': { sources: SOURCES.consumerInsurance, worksheet: { prompt: 'Create an itemised claim ledger that separates facts, estimates, payments, and remaining costs.', checks: ['Ownership and damage evidence for each item', 'Deadline, extension request, and proof of delivery', 'Covered damage separated from wear or pre-existing condition'] } },
  'insurance-loss-runs-explained': { sources: SOURCES.insurance, worksheet: { prompt: 'Turn the last three years of claims into a short, evidence-backed renewal story.', checks: ['Claim number, status, paid amount, reserve, and entity name', 'Duplicate or inaccurate entries to dispute', 'Control completed after each recurring loss'] } },
  'what-reinsurance-means': { sources: SOURCES.insurance, worksheet: { prompt: 'For a complex or large risk, record who actually contracts with you and when cover becomes binding.', checks: ['Primary insurer and claims contact', 'Limits, catastrophe deductibles, and subjectivities', 'Written confirmation before a contract or purchase deadline'] } },
  'insurance-binder-vs-policy': { sources: SOURCES.consumerInsurance, worksheet: { prompt: 'Put every quote, binder, certificate, schedule, endorsement, and full policy in date order.', checks: ['Effective date and time', 'Insured name, activity, limits, and exclusions', 'Conflict or condition that needs written correction'] } },
  'coinsurance-clause-property-insurance': { sources: SOURCES.insurance, worksheet: { prompt: 'Ask the insurer to demonstrate a partial loss using your actual replacement-value estimate.', checks: ['Required percentage and valuation basis', 'Limit, estimated loss, deductible, and formula', 'Professional fees, debris, code upgrades, and margin clause'] } },
  'reservation-of-rights-letter': { sources: SOURCES.consumerInsurance, worksheet: { prompt: 'Convert the reservation letter into a numbered response timetable.', checks: ['Each clause, fact under investigation, and deadline', 'Documents and mitigation steps requested', 'Point at which independent legal or claims advice is needed'] } },
  'claims-made-vs-occurrence-cover': { sources: SOURCES.insurance, worksheet: { prompt: 'Build a continuity file before renewal or changing insurers.', checks: ['Retroactive date and policy period', 'Known circumstances and reporting route', 'Extended reporting deadline, cost, and shared limit'] } },
  'cash-flow-calendar-irregular-income': { sources: SOURCES.banking, worksheet: { prompt: 'Build a 12-week calendar with cleared cash, reliable income, fixed bills, and uncertain invoices in separate lines.', checks: ['Lowest projected balance and minimum acceptable balance', 'Tax, annual costs, and sinking-fund transfers', 'Action to take if the slow-month test fails'] } },
  'freelancer-tax-reserve-system': { sources: SOURCES.taxes, worksheet: { prompt: 'Reconcile one month of client payments into gross receipts, costs, tax reserves, and personal pay.', checks: ['Income tax, sales tax, contributions, and business costs separated', 'Next filing or instalment date and estimated amount', 'Record or professional question needed before releasing reserve'] } },
  'net-worth-vs-cash-flow': { sources: SOURCES.banking, worksheet: { prompt: 'Prepare two snapshots on the same date: total net worth and liquid cash-flow safety.', checks: ['Assets and debts without double counting', 'Essential monthly costs and reliable income', 'Liquid months of coverage excluding committed money'] } },
  'personal-finance-account-architecture': { sources: SOURCES.banking, worksheet: { prompt: 'Give each account one job and write the transfer order used when money arrives.', checks: ['Bills, spending, reserve, and goal balances', 'Cleared cash rather than unpaid invoices', 'Failure plan for a late payment or compromised card'] } },
  'lifestyle-creep-after-income-rise': { sources: SOURCES.banking, worksheet: { prompt: 'Separate the first three months of higher income from permanent commitments.', checks: ['Annual cost of each proposed upgrade', 'Fixed-cost ceiling based on conservative income', 'Amount directed to reserves, debt, long-term goals, and enjoyment'] } },
  'credit-utilization-statement-date': { sources: SOURCES.credit, worksheet: { prompt: 'Track two or three statement cycles before changing your payment routine.', checks: ['Statement date, due date, reported balance, and limit', 'Total utilisation across all revolving accounts', 'Fees and risks before moving or transferring debt'] } },
  'buy-now-pay-later-true-cost': { sources: SOURCES.bnpl, worksheet: { prompt: 'Map every instalment by week, not only by month, before adding another plan.', checks: ['Total price, fees, late consequences, and return process', 'Payment concentration beside rent and essential bills', 'No-new-plan trigger for overdue or negative cash flow'] } },
  'debt-to-income-ratio-explained': { sources: SOURCES.lending, worksheet: { prompt: 'Calculate both the lender-style DTI and a stricter household affordability ratio.', checks: ['Income definition and debt payments used by the lender', 'Net-income budget including tax, insurance, food, and maintenance', 'Rate-rise and lower-income stress test'] } },
  'bank-fee-audit': { sources: SOURCES.banking, worksheet: { prompt: 'Review twelve months of statements and group every fee by cause.', checks: ['Account, overdraft, ATM, transfer, foreign-exchange, and card fees', 'Annual fee total compared with interest or rewards', 'One safe change that removes a repeated charge'] } },
  'money-market-fund-vs-savings-account': { sources: SOURCES.cashProducts, worksheet: { prompt: 'Compare the product to the date each cash bucket is needed, not only to the headline yield.', checks: ['Legal structure and protection scheme', 'After-fee, after-tax return and access time', 'Worst realistic delay or value movement in stress'] } },
  'sequence-of-returns-risk': { sources: SOURCES.investing, worksheet: { prompt: 'Create green, amber, and red spending levels for a weak first five years of withdrawals.', checks: ['Essential expenses covered by reliable income', 'Reserve, fees, inflation, and withdrawal assumptions', 'Rule for reducing optional spending before selling growth assets'] } },
  'inflation-proof-personal-budget': { sources: SOURCES.banking, worksheet: { prompt: 'Compare the last actual bill with the old budget for one essential category each month.', checks: ['Fixed, flexible, and irregular cost groups', 'One-time shock separated from a new recurring baseline', 'Updated sinking fund and insurance-limit review'] } },
  'cost-of-choosing-high-insurance-deductible': { sources: SOURCES.consumerInsurance, worksheet: { prompt: 'Compare a small, moderate, and percentage-deductible claim against the cash actually available.', checks: ['Premium saving and extra deductible', 'Break-even years and claim frequency assumptions', 'Dedicated reserve that is not counted twice'] } },
  'managing-a-financial-windfall': { sources: SOURCES.banking, worksheet: { prompt: 'Write a one-page windfall plan and impose a cooling-off period for optional decisions.', checks: ['Tax, legal, debt, and business obligations', 'Emergency reserve and high-cost debt priority', 'Reversible versus hard-to-reverse uses'] } },
  'money-review-after-income-change': { sources: [...SOURCES.banking, ...SOURCES.consumerInsurance], worksheet: { prompt: 'Run the 30-day review, then schedule day-60 and day-90 checks.', checks: ['Final pay, benefit end dates, insurance, and beneficiaries', 'New pay dates, reserves, debts, and automatic payments', 'One documented next action for each provider'] } },
};

export function getEditorial(slug, category) {
  const custom = ARTICLE_EDITORIAL[slug] ?? {};
  return { ...EDITORIAL_DEFAULTS, ...custom, sources: custom.sources ?? SOURCES[category] ?? SOURCES.banking };
}
