// Hearth & Ledger — seed data for the Marlow household, November 2026.
// Every figure is a realistic example a family can edit in the app; nothing
// here is fetched from anywhere. Amounts are US dollars.

export const HOUSEHOLD = {
  name: 'The Marlow household',
  members: 'Maya & Tom Marlow, with June (9) and Eli (6)',
  month: 'November 2026',
  monthKey: '2026-11',
  currency: 'USD',
};

export const INCOME = [
  { id: 'inc-salary-maya', source: 'Maya — school office salary', amount: 3420, note: 'Paid 1st & 15th' },
  { id: 'inc-salary-tom', source: 'Tom — warehouse supervisor salary', amount: 2980, note: 'Paid every Friday' },
  { id: 'inc-freelance', source: 'Maya — weekend tutoring', amount: 640, note: '4 sessions a month' },
  { id: 'inc-other', source: 'Interest & refunds', amount: 85, note: 'Savings interest, returns' },
];

// Planned monthly budget per category. `actual` is what the household has
// spent so far this month; the app recomputes it from the transactions.
export const BUDGET = [
  { id: 'housing', label: 'Housing', planned: 1850, actual: 1850, note: 'Mortgage + insurance' },
  { id: 'groceries', label: 'Groceries', planned: 720, actual: 768, note: 'Weekly shop, incl. market' },
  { id: 'utilities', label: 'Utilities', planned: 310, actual: 284, note: 'Power, water, internet, phones' },
  { id: 'transport', label: 'Transport', planned: 420, actual: 396, note: 'Fuel, bus passes, car service' },
  { id: 'dining', label: 'Dining out', planned: 260, actual: 312, note: 'Takeaway & family meals out' },
  { id: 'kids', label: 'Kids & school', planned: 380, actual: 342, note: 'Lunches, clubs, supplies' },
  { id: 'health', label: 'Health', planned: 240, actual: 198, note: 'Pharmacy, dentist, glasses' },
  { id: 'entertainment', label: 'Entertainment', planned: 150, actual: 132, note: 'Streaming, cinema, books' },
  { id: 'clothing', label: 'Clothing', planned: 120, actual: 96, note: 'Winter coats for the kids' },
  { id: 'personal', label: 'Personal', planned: 180, actual: 154, note: 'Haircuts, toiletries, gifts' },
  { id: 'subscriptions', label: 'Subscriptions', planned: 86, actual: 86, note: 'Music, cloud, gym app' },
  { id: 'misc', label: 'Everything else', planned: 140, actual: 118, note: 'Household bits & surprises' },
];

// Transactions recorded so far in November 2026 (newest first). Each
// category's entries add up exactly to its "actual" in BUDGET above.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-26', description: 'Weekly shop — GreenMart', category: 'groceries', amount: 96.40 },
  { id: 't02', date: '2026-11-26', description: 'Light bulbs & batteries', category: 'misc', amount: 18.40 },
  { id: 't03', date: '2026-11-25', description: 'School lunch money — June & Eli', category: 'kids', amount: 24.00 },
  { id: 't04', date: '2026-11-25', description: 'Fuel — Shell station', category: 'transport', amount: 52.30 },
  { id: 't05', date: '2026-11-25', description: 'Weekly shop — GreenMart', category: 'groceries', amount: 108.45 },
  { id: 't06', date: '2026-11-24', description: 'Takeaway pizza night', category: 'dining', amount: 38.50 },
  { id: 't07', date: '2026-11-24', description: 'Mini golf — family afternoon', category: 'entertainment', amount: 25.00 },
  { id: 't08', date: '2026-11-23', description: 'Electricity bill', category: 'utilities', amount: 118.75 },
  { id: 't09', date: '2026-11-23', description: 'Toiletries — chemist', category: 'personal', amount: 28.50 },
  { id: 't10', date: '2026-11-22', description: 'Cinema — family film', category: 'entertainment', amount: 41.00 },
  { id: 't11', date: '2026-11-22', description: 'Coffee & cake — market café', category: 'dining', amount: 43.50 },
  { id: 't12', date: '2026-11-21', description: 'Weekly shop — GreenMart', category: 'groceries', amount: 112.85 },
  { id: 't13', date: '2026-11-21', description: 'Car service & oil', category: 'transport', amount: 212.00 },
  { id: 't14', date: '2026-11-20', description: 'Pharmacy — Eli inhaler refill', category: 'health', amount: 36.20 },
  { id: 't15', date: '2026-11-20', description: 'Dentist check-up — Tom', category: 'health', amount: 89.00 },
  { id: 't16', date: '2026-11-19', description: 'Kids winter coats', category: 'clothing', amount: 96.00 },
  { id: 't17', date: '2026-11-19', description: 'Butcher & bakery', category: 'groceries', amount: 64.20 },
  { id: 't18', date: '2026-11-19', description: 'Umbrella — Eli', category: 'misc', amount: 22.00 },
  { id: 't19', date: '2026-11-18', description: 'Bus passes — Tom', category: 'transport', amount: 68.00 },
  { id: 't20', date: '2026-11-18', description: 'School shoes — Eli', category: 'kids', amount: 72.00 },
  { id: 't21', date: '2026-11-17', description: 'Internet bill', category: 'utilities', amount: 59.99 },
  { id: 't22', date: '2026-11-16', description: 'Phone bill — Maya', category: 'utilities', amount: 34.99 },
  { id: 't23', date: '2026-11-16', description: 'Takeaway — noodle bar', category: 'dining', amount: 42.80 },
  { id: 't24', date: '2026-11-15', description: 'Weekly shop — GreenMart', category: 'groceries', amount: 104.60 },
  { id: 't25', date: '2026-11-15', description: 'Music streaming', category: 'subscriptions', amount: 12.99 },
  { id: 't26', date: '2026-11-15', description: 'Streaming — film rental', category: 'entertainment', amount: 15.00 },
  { id: 't27', date: '2026-11-14', description: 'Birthday gift — Grandma', category: 'personal', amount: 45.00 },
  { id: 't28', date: '2026-11-14', description: 'Fuel — Shell station', category: 'transport', amount: 63.70 },
  { id: 't29', date: '2026-11-13', description: 'Weekly shop — GreenMart', category: 'groceries', amount: 81.65 },
  { id: 't30', date: '2026-11-13', description: 'Glasses repair — Maya', category: 'health', amount: 42.80 },
  { id: 't31', date: '2026-11-12', description: 'Family dinner — Riverside Diner', category: 'dining', amount: 74.20 },
  { id: 't32', date: '2026-11-12', description: 'Cloud storage', category: 'subscriptions', amount: 9.99 },
  { id: 't33', date: '2026-11-11', description: 'After-school club — June', category: 'kids', amount: 45.00 },
  { id: 't34', date: '2026-11-11', description: 'Haircut — Tom', category: 'personal', amount: 18.50 },
  { id: 't35', date: '2026-11-10', description: 'Swimming club fees — June', category: 'kids', amount: 58.00 },
  { id: 't36', date: '2026-11-10', description: 'Laundry supplies', category: 'misc', amount: 31.60 },
  { id: 't37', date: '2026-11-10', description: 'Books — June', category: 'entertainment', amount: 32.00 },
  { id: 't38', date: '2026-11-09', description: 'Phone bill — Tom', category: 'utilities', amount: 22.87 },
  { id: 't39', date: '2026-11-08', description: 'Weekly shop — GreenMart', category: 'groceries', amount: 98.30 },
  { id: 't40', date: '2026-11-08', description: 'Family lunch — Riverside Diner', category: 'dining', amount: 68.40 },
  { id: 't41', date: '2026-11-07', description: 'School supplies & books', category: 'kids', amount: 68.50 },
  { id: 't42', date: '2026-11-06', description: 'Haircuts — all four', category: 'personal', amount: 62.00 },
  { id: 't43', date: '2026-11-06', description: 'Household bits — hardware store', category: 'misc', amount: 46.00 },
  { id: 't44', date: '2026-11-05', description: 'Vitamins & first aid', category: 'health', amount: 30.00 },
  { id: 't45', date: '2026-11-05', description: 'Gym app', category: 'subscriptions', amount: 24.99 },
  { id: 't46', date: '2026-11-04', description: 'Swimming lessons — Eli', category: 'kids', amount: 74.50 },
  { id: 't47', date: '2026-11-03', description: 'Water bill', category: 'utilities', amount: 47.40 },
  { id: 't48', date: '2026-11-03', description: 'Music subscription', category: 'entertainment', amount: 19.00 },
  { id: 't49', date: '2026-11-02', description: 'Mortgage payment', category: 'housing', amount: 1850.00 },
  { id: 't50', date: '2026-11-02', description: 'Takeaway — curry house', category: 'dining', amount: 44.60 },
  { id: 't51', date: '2026-11-01', description: 'Weekly shop — GreenMart', category: 'groceries', amount: 101.55 },
  { id: 't52', date: '2026-11-01', description: 'News subscription — annual, monthly share', category: 'subscriptions', amount: 38.03 },
];

export const GOALS = [
  { id: 'g-emergency', name: 'Emergency fund', target: 8000, saved: 5240, note: '3 months of essentials' },
  { id: 'g-holiday', name: 'Summer holiday — coast trip', target: 2400, saved: 1150, note: 'Cabin, fuel & food' },
  { id: 'g-car', name: 'Next family car', target: 12000, saved: 3800, note: 'Replace the 2014 hatchback' },
  { id: 'g-repairs', name: 'Roof & gutter repairs', target: 3500, saved: 900, note: 'Quote from March' },
];

export const DEBTS = [
  { id: 'd-card', name: 'Credit card', balance: 2340, apr: 22.99, minPayment: 65, note: 'Groceries & repairs' },
  { id: 'd-car', name: 'Car loan', balance: 8900, apr: 6.9, minPayment: 245, note: '2019 family car' },
  { id: 'd-student', name: 'Student loan — Maya', balance: 4150, apr: 4.8, minPayment: 85, note: 'Nearly there' },
];

// Six months of income vs spending, for the trend chart on the reports page.
export const MONTHLY_HISTORY = [
  { month: 'Jun 2026', income: 6940, spent: 5210 },
  { month: 'Jul 2026', income: 7125, spent: 5480 },
  { month: 'Aug 2026', income: 6880, spent: 5930 },
  { month: 'Sep 2026', income: 7060, spent: 5120 },
  { month: 'Oct 2026', income: 7195, spent: 5340 },
  { month: 'Nov 2026', income: 7125, spent: 4736 },
];

export const TIPS = [
  {
    title: 'Groceries are $48 over plan',
    body: 'Four of the last seven weekly shops ran over $100. A list and one big shop a week usually pulls this back under $720.',
  },
  {
    title: 'Dining out is $52 over plan',
    body: 'Two takeaways and one dinner out this month. Swapping one takeaway for a home pizza night saves about $25.',
  },
  {
    title: 'The credit card costs $45 a month in interest',
    body: 'At 22.99% APR, paying $65 a month clears $2,340 in just over 5 years. Adding $60 a month clears it in 2 years and saves about $1,080.',
  },
  {
    title: 'You are $2,389 ahead this month',
    body: 'Income minus spending so far leaves $2,389. Moving $400 of it to the emergency fund keeps the buffer growing.',
  },
];
