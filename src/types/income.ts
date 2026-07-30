import type { MdiIconName } from './profile';

export interface IncomeSummary {
  month: string;
  amount: string;
  changeLabel: string; // e.g. "14.2%"
  changeUp: boolean;
}

export interface IncomeStatDef {
  value: string;
  labelKey: string;
  highlight?: boolean;
}

export interface EarningPoint {
  month: string;
  value: number;
}

export type TxType = 'earning' | 'payout';

export interface Transaction {
  id: string;
  icon: MdiIconName;
  name: string;
  subject?: string;
  date: string;
  amount: string;
  type: TxType;
}

export type TxFilter = 'All' | 'Earnings' | 'Payouts';
