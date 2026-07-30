import {
  EarningPoint,
  IncomeStatDef,
  IncomeSummary,
  Transaction,
  TxFilter,
} from '../types/income';

export const incomeSummary: IncomeSummary = {
  month: 'July 2025',
  amount: 'RM 1,240',
  changeLabel: '14.2%',
  changeUp: true,
};

export const incomeStats: IncomeStatDef[] = [
  { value: 'RM 1,240', labelKey: 'income.stats.pendingPayout', highlight: true },
  { value: '14', labelKey: 'income.stats.sessionsDone' },
  { value: 'RM 88', labelKey: 'income.stats.avgPerSession' },
];

export const earnings: EarningPoint[] = [
  { month: 'Feb', value: 620 },
  { month: 'Mar', value: 720 },
  { month: 'Apr', value: 680 },
  { month: 'May', value: 900 },
  { month: 'Jun', value: 1240 },
  { month: 'Jul', value: 480 },
];

export const incomeFilters: TxFilter[] = ['All', 'Earnings', 'Payouts'];

export const transactions: Transaction[] = [
  {
    id: 't1',
    icon: 'book-open-variant',
    name: 'Amirah Zulaikha',
    subject: 'Mathematics',
    date: '24 Jul · 4:00 PM',
    amount: '+RM 90',
    type: 'earning',
  },
  {
    id: 't2',
    icon: 'book-open-variant',
    name: 'Marcus Tan',
    subject: 'Physics',
    date: '23 Jul · 2:00 PM',
    amount: '+RM 100',
    type: 'earning',
  },
  {
    id: 't3',
    icon: 'bank-outline',
    name: 'Payout to Maybank',
    date: '22 Jul',
    amount: '-RM 500',
    type: 'payout',
  },
  {
    id: 't4',
    icon: 'book-open-variant',
    name: 'Nurul Atiqah',
    subject: 'English',
    date: '21 Jul · 2:30 PM',
    amount: '+RM 110',
    type: 'earning',
  },
  {
    id: 't5',
    icon: 'book-open-variant',
    name: 'Yong Wei Chen',
    subject: 'Biology',
    date: '20 Jul · 5:00 PM',
    amount: '+RM 90',
    type: 'earning',
  },
];
