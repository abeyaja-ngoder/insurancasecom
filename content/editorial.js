const source = (title, url) => ({ title, url });

export const EDITORIAL_DEFAULTS = {
  author: 'InsuranceCase Research Desk',
  reviewer: 'InsuranceCase Editorial Accuracy Review',
  published: '2026-12-15',
  reviewed: '2026-12-15',
  scope: 'General education only. This guide is jurisdiction-neutral and is not a statement of the law. Definitions, limits, deadlines, tax treatment, complaint routes, and protections vary by country, state or province, insurer, lender, provider, and policy. Verify the current local rule before acting.',
};

const SOURCES = {
  insurance: [
    source('United States — National Association of Insurance Commissioners: Consumer insurance help', 'https://content.naic.org/consumer/insurance-department-help'),
    source('United Kingdom — MoneyHelper: Insurance guidance', 'https://www.moneyhelper.org.uk/en/everyday-money/insurance'),
    source('Canada — Financial Consumer Agency: Insurance guidance', 'https://www.canada.ca/en/financial-consumer-agency/services/insurance.html'),
    source('Australia — Moneysmart: Home insurance guidance', 'https://moneysmart.gov.au/home-insurance'),
  ],
  claims: [
    source('United States — NAIC: Filing and resolving an insurance complaint', 'https://content.naic.org/consumer/how-to-file-complaint'),
    source('United Kingdom — Financial Conduct Authority: Claims handling rules', 'https://handbook.fca.org.uk/handbook/icobs8'),
    source('Canada — Financial Consumer Agency: Making an insurance claim', 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/make-claim.html'),
    source('Australia — Moneysmart: How to make a home insurance claim', 'https://moneysmart.gov.au/home-insurance/how-to-make-a-home-insurance-claim'),
  ],
  business: [
    source('United States — Small Business Administration: Manage business finances', 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances'),
    source('United States — NAIC: Business insurance consumer guidance', 'https://content.naic.org/consumer/business-insurance'),
    source('United Kingdom — MoneyHelper: Business money guidance', 'https://www.moneyhelper.org.uk/en/business'),
    source('Australia — ASIC: Business and company guidance', 'https://www.asic.gov.au/for-business-and-companies'),
  ],
  money: [
    source('United States — Consumer Financial Protection Bureau: Consumer tools', 'https://www.consumerfinance.gov/consumer-tools/'),
    source('United Kingdom — MoneyHelper: Everyday money guidance', 'https://www.moneyhelper.org.uk/en/everyday-money'),
    source('Canada — Financial Consumer Agency: Financial tools and resources', 'https://www.canada.ca/en/financial-consumer-agency.html'),
    source('Australia — Moneysmart: Australian Government money guidance', 'https://moneysmart.gov.au/'),
  ],
  tax: [
    source('United States — Internal Revenue Service: Tax withholding estimator', 'https://www.irs.gov/individuals/tax-withholding-estimator'),
    source('United Kingdom — GOV.UK: Income Tax', 'https://www.gov.uk/income-tax'),
    source('Canada — Canada Revenue Agency: Individual tax information', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals.html'),
    source('Australia — Australian Taxation Office: Individuals and families', 'https://www.ato.gov.au/individuals-and-families'),
  ],
  banking: [
    source('United States — CFPB: Bank accounts and services', 'https://www.consumerfinance.gov/consumer-tools/bank-accounts/'),
    source('United States — FDIC: Deposit insurance', 'https://www.fdic.gov/resources/deposit-insurance/'),
    source('Canada — Financial Consumer Agency: Bank accounts', 'https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts.html'),
    source('United Kingdom — MoneyHelper: Bank accounts', 'https://www.moneyhelper.org.uk/en/everyday-money/banking'),
  ],
  credit: [
    source('United States — CFPB: Credit reports and scores', 'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/'),
    source('United Kingdom — MoneyHelper: Credit and borrowing', 'https://www.moneyhelper.org.uk/en/everyday-money/credit-and-purchases'),
    source('Canada — Financial Consumer Agency: Credit reports and scores', 'https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score.html'),
    source('Australia — Moneysmart: Credit and debt', 'https://moneysmart.gov.au/credit-and-debt'),
  ],
  lending: [
    source('United States — CFPB: Mortgages and home loans', 'https://www.consumerfinance.gov/consumer-tools/mortgages/'),
    source('United Kingdom — MoneyHelper: Mortgages', 'https://www.moneyhelper.org.uk/en/homes/buying-a-home'),
    source('Canada — Financial Consumer Agency: Mortgages', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages.html'),
    source('Australia — Moneysmart: Home loans', 'https://moneysmart.gov.au/home-loans'),
  ],
  investing: [
    source('United States — Investor.gov: Investing basics', 'https://www.investor.gov/introduction-investing'),
    source('United Kingdom — FCA: Consumer investing and firm checks', 'https://www.fca.org.uk/consumers'),
    source('Canada — Canadian Securities Administrators: Investor tools', 'https://www.securities-administrators.ca/investor-tools/'),
    source('Australia — Moneysmart: Investing', 'https://moneysmart.gov.au/investing'),
  ],
  retirement: [
    source('United States — Department of Labor: Retirement plans', 'https://www.dol.gov/general/topic/retirement'),
    source('United Kingdom — MoneyHelper: Pension and retirement guidance', 'https://www.moneyhelper.org.uk/en/pensions-and-retirement'),
    source('Canada — Financial Consumer Agency: Planning for retirement', 'https://www.canada.ca/en/financial-consumer-agency/services/financial-toolkit/retirement-planning.html'),
    source('Australia — Moneysmart: Superannuation and retirement', 'https://moneysmart.gov.au/retirement-income'),
  ],
};

const worksheet = (prompt, checks) => ({ prompt, checks });

export const ARTICLE_EDITORIAL = {
  'policy-renewal-premium-increase': { sources: SOURCES.insurance, worksheet: worksheet('Compare the old and new renewal documents before deciding whether to shop.', ['Limits, deductibles, endorsements, fees, taxes, and discounts', 'Risk facts that changed or may be incorrect', 'Written confirmation of the replacement policy start date']) },
  'home-insurance-inventory-after-loss': { sources: SOURCES.claims, worksheet: worksheet('Create a room-by-room inventory using a short video and a list of valuable items.', ['Description, model, serial number, age, and evidence of ownership', 'Category limits and valuation method for special items', 'Secure backup location and annual review date']) },
  'additional-living-expense-coverage': { sources: SOURCES.claims, worksheet: worksheet('Track normal living costs and additional relocation costs in separate columns.', ['Policy trigger, limit, waiting period, and maximum period', 'Receipts, approval messages, and dates the home was unusable', 'Extension request date before the benefit period ends']) },
  'named-perils-vs-open-perils': { sources: SOURCES.insurance, worksheet: worksheet('Test the policy against three realistic causes of loss.', ['Cause, coverage section, exclusion, and evidence needed', 'Endorsements and anti-concurrent-causation wording', 'Policy version active on the date of loss']) },
  'replacement-cost-estimate-home': { sources: SOURCES.insurance, worksheet: worksheet('Review the rebuilding limit against the features that would be expensive to reproduce.', ['Floor area, quality, extensions, outbuildings, and local conditions', 'Debris, professional fees, code upgrades, and inflation features', 'Permits, plans, invoices, and next review date']) },
  'insurance-exclusion-reading-method': { sources: SOURCES.insurance, worksheet: worksheet('Turn one exclusion into a real-life scenario and ask for the answer in writing.', ['Subject, action words, definitions, and exceptions', 'Scenario facts that would change the outcome', 'Clause number, contact, answer, and review date']) },
  'small-business-business-interruption-waiting-period': { sources: SOURCES.business, worksheet: worksheet('Map the business recovery timeline from event to normal trading.', ['Waiting period, indemnity period, and maximum limit', 'Fixed costs, extra expense, payroll, and supplier interruption', 'Monthly records and a slow-recovery stress test']) },
  'certificate-of-insurance-holder-vs-additional-insured': { sources: SOURCES.business, worksheet: worksheet('Compare the contract requirements with the actual certificate and endorsements.', ['Legal names, dates, limits, location, and activity', 'Additional insured, waiver, and primary wording', 'Confirmation from an authorised broker or insurer']) },
  'auto-total-loss-gap-coverage': { sources: SOURCES.insurance, worksheet: worksheet('Separate the vehicle valuation, finance balance, and replacement budget.', ['Valuation method, comparable vehicles, deductible, and taxes', 'Loan balance, arrears, fees, and gap-cover exclusions', 'Evidence supplied before signing a final release']) },
  'deductible-per-occurrence-vs-aggregate': { sources: SOURCES.insurance, worksheet: worksheet('Ask for a worked example showing how the deductible applies to three different events.', ['Flat, percentage, catastrophe, waiting-period, or aggregate wording', 'Number of occurrences and related-claim treatment', 'Cash reserve after deductible and business interruption']) },
  'travel-medical-assistance-not-insurance': { sources: SOURCES.claims, worksheet: worksheet('Test the travel product against a hospital admission, missed connection, and early return.', ['Benefit, assistance service, limit, exclusion, and authorisation', 'Emergency number, policy version, and medical documents', 'Receipts and provider notification plan']) },
  'pet-insurance-reimbursement-models': { sources: SOURCES.insurance, worksheet: worksheet('Calculate one eligible veterinary bill using the policy’s actual order of operations.', ['Deductible type, reimbursement rate, waiting period, and cap', 'Pre-existing, routine, dental, hereditary, and bilateral exclusions', 'Clinical notes, itemised invoice, and records request']) },
  'umbrella-insurance-underlying-limits': { sources: SOURCES.insurance, worksheet: worksheet('Draw the liability layers from each primary policy up to the umbrella.', ['Underlying limits, retention, territory, and named insureds', 'Umbrella exclusions and activities introduced since renewal', 'Written confirmation that the lower layers still qualify']) },
  'renters-insurance-landlord-policy': { sources: SOURCES.claims, worksheet: worksheet('Separate a rental loss into building, belongings, liability, and temporary housing questions.', ['Owner of the damaged item and likely responsible party', 'Contents limits, business use, roommates, and loss-of-use terms', 'Move-in inventory, maintenance notices, and claim contacts']) },
  'claim-denial-appeal-evidence': { sources: SOURCES.claims, worksheet: worksheet('Turn a denial into a numbered review file with one response for each reason given.', ['Exact clause, definition, disputed fact, and deadline', 'Timeline, documents, reports, and mitigation evidence', 'Internal complaint, regulator, ombudsman, or legal route']) },
  'zero-based-budget-vs-pay-yourself-first': { sources: SOURCES.money, worksheet: worksheet('Run one month using a conservative automatic transfer and a short cash review.', ['Essential spending, annual costs, and income floor', 'Automatic transfers and pause rules', 'Lowest projected balance after a late-pay scenario']) },
  'emergency-fund-size-by-risk': { sources: SOURCES.money, worksheet: worksheet('Size a quick-access layer, a core reserve, and separate sinking funds.', ['Essential monthly spending and disruption months', 'Income stability, dependants, debt, and insurance gaps', 'Money excluded because it is locked, volatile, or earmarked']) },
  'sinking-funds-irregular-expenses': { sources: SOURCES.banking, worksheet: worksheet('Use twelve months of statements to turn irregular costs into dated targets.', ['Cost, due date, estimate, and pay-period transfer', 'Priority order when two bills collide', 'Actual result and revised target after payment']) },
  'paycheck-withholding-checkup': { sources: SOURCES.tax, worksheet: worksheet('Compare recent payslips with every income stream and household change.', ['Gross pay, benefits, deductions, withholding, and net pay', 'Second job, bonus, dependent, move, or relationship change', 'Payroll confirmation and reserve for unresolved tax risk']) },
  'debt-avalanche-vs-snowball': { sources: SOURCES.credit, worksheet: worksheet('List every debt and choose one extra-payment rule after minimums and essentials.', ['Balance, rate, minimum, due date, fee, and security', 'Cash buffer needed to prevent new borrowing', 'Roll-forward payment and hardship contact plan']) },
  'refinance-break-even-costs': { sources: SOURCES.lending, worksheet: worksheet('Compare the existing loan and new offer over the period you expect to keep it.', ['Fees, penalties, rate, term, payment, and total repayment', 'Break-even month using a like-for-like saving', 'Higher-rate, longer-term, and early-sale scenarios']) },
  'credit-freeze-vs-fraud-alert': { sources: SOURCES.credit, worksheet: worksheet('Record the exposure, official contact, protection chosen, and next review date.', ['Bureau or regulator process and recovery details', 'Account, password, statement, and report checks', 'Case number, dispute evidence, and follow-up date']) },
  'overdraft-opt-in-explained': { sources: SOURCES.banking, worksheet: worksheet('Compare the cost and consequence of an approved overdraft, declined payment, and linked transfer.', ['Transaction type and fee under each outcome', 'Balance alert, bill date, and income timing', 'Repayment or hardship plan if the overdraft is persistent']) },
  'subscription-audit-method': { sources: SOURCES.banking, worksheet: worksheet('Review twelve months of transactions and classify every recurring charge.', ['Provider, owner, renewal date, annual cost, and cancellation route', 'Data or access to preserve before cancellation', 'Confirmation number and renewal reminder']) },
  'emergency-fund-location': { sources: SOURCES.banking, worksheet: worksheet('Divide emergency cash by urgency and compare each location using the same questions.', ['Deposit or investment structure and protection scheme', 'Transfer time, withdrawal restriction, fee, and tax effect', 'Access rule, backup route, and review date']) },
  'bond-duration-rate-risk': { sources: SOURCES.investing, worksheet: worksheet('Compare the investment duration with the date the money may be needed.', ['Duration, maturity, credit quality, fees, and currency', 'Approximate rate-change stress and sale requirement', 'Cash needs kept outside volatile investments']) },
  'index-fund-tracking-difference': { sources: SOURCES.investing, worksheet: worksheet('Compare a fund and benchmark over matching dates and definitions.', ['Total versus price return, currency, tax, and fees', 'Replication, turnover, spread, size, and tracking history', 'Portfolio role, target exposure, and access needs']) },
  'retirement-beneficiary-checkup': { sources: SOURCES.retirement, worksheet: worksheet('List every account and confirm its active beneficiary form with the provider.', ['Primary, contingent, percentages, and account type', 'Family change, minor, trust, estate, and local-law questions', 'Submission confirmation and annual review date']) },
  'charitable-giving-due-diligence': { sources: SOURCES.money, worksheet: worksheet('Verify one appeal independently before paying and save a clean record.', ['Legal name, registration, purpose, and official contact', 'Restricted or unrestricted use and reporting evidence', 'Payment receipt and local tax treatment']) },
  'household-financial-file-system': { sources: SOURCES.money, worksheet: worksheet('Create current, archived, and emergency folders with a secure index.', ['Provider, account type, document date, and current version', 'Trusted person, recovery method, and emergency contacts', 'Annual review, duplicate removal, and secure deletion']) },
};

export function getEditorial(slug, category) {
  const custom = ARTICLE_EDITORIAL[slug] ?? {};
  return { ...EDITORIAL_DEFAULTS, ...custom, sources: custom.sources ?? SOURCES[category] ?? SOURCES.money };
}
