import type { HolidayRecord, StateCode } from './types';

export const YEAR = 2027;

export const STATE_META: Record<
  StateCode,
  { code: StateCode; name: string; shortName: string; goRef: string; govtRuleLabel: string }
> = {
  KL: {
    code: 'KL',
    name: 'Kerala',
    shortName: 'KL',
    goRef: 'G.O. (P) No. 22/2026/GAD (Oct 1, 2026)',
    govtRuleLabel: 'Sundays + 2nd Saturday off',
  },
  TN: {
    code: 'TN',
    name: 'Tamil Nadu',
    shortName: 'TN',
    goRef: 'G.O. (Ms.) No. 613, Public (Misc.) Dept. (Oct 6, 2026)',
    govtRuleLabel: 'Sundays + all Saturdays off',
  },
};

export const HOLIDAYS_2027: HolidayRecord[] = [
  // January
  {
    date: '2027-01-01',
    name: "New Year's Day",
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-01-02',
    name: 'Mannam Jayanthi',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-01-15',
    name: 'Pongal',
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-01-16',
    name: 'Thiruvalluvar Day',
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-01-17',
    name: 'Uzhavar Thirunal',
    states: ['TN'],
    category: 'festival_on_off',
    note: 'Falls on Sunday.',
  },
  {
    date: '2027-01-22',
    name: 'Thai Poosam',
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-01-26',
    name: 'Republic Day',
    states: ['KL', 'TN'],
    category: 'national',
  },

  // March
  {
    date: '2027-03-06',
    name: 'Maha Sivarathri',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-03-10',
    name: 'Id-ul-Fitr (Ramzan)',
    states: ['KL', 'TN'],
    category: 'public',
    lunar: true,
    note: 'Subject to moon sighting.',
  },
  {
    date: '2027-03-25',
    name: 'Maundy Thursday',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-03-26',
    name: 'Good Friday',
    states: ['KL', 'TN'],
    category: 'public',
  },
  {
    date: '2027-03-28',
    name: 'Easter',
    states: ['KL'],
    category: 'festival_on_off',
    note: 'Falls on Sunday.',
  },

  // April
  {
    date: '2027-04-01',
    name: 'Annual Closing of Bank Accounts',
    states: ['TN'],
    category: 'bank_only',
    note: 'Commercial & co-operative banks only.',
  },
  {
    date: '2027-04-07',
    name: "Telugu New Year's Day (Ugadi)",
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-04-14',
    name: 'Dr. B.R. Ambedkar Jayanthi',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-04-14',
    name: "Tamil New Year's Day / Dr. B.R. Ambedkar's Birthday",
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-04-15',
    name: 'Vishu',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-04-19',
    name: 'Mahaveer Jayanthi',
    states: ['TN'],
    category: 'public',
  },

  // May
  {
    date: '2027-05-01',
    name: 'May Day',
    states: ['KL', 'TN'],
    category: 'public',
  },
  {
    date: '2027-05-17',
    name: "Id-ul-Ad'ha (Bakrid)",
    states: ['KL', 'TN'],
    category: 'public',
    lunar: true,
    note: 'Subject to moon sighting.',
  },

  // June
  {
    date: '2027-06-15',
    name: 'Muharram',
    states: ['KL', 'TN'],
    category: 'public',
    lunar: true,
    note: 'Subject to moon sighting.',
  },

  // August
  {
    date: '2027-08-02',
    name: 'Karkadaka Vavu',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-08-14',
    name: "Milad-i-Sherif (Prophet's Birthday)",
    states: ['KL'],
    category: 'festival_on_off',
    lunar: true,
    note: 'Falls on 2nd Saturday. Subject to moon sighting.',
  },
  {
    date: '2027-08-15',
    name: 'Independence Day',
    states: ['KL', 'TN'],
    category: 'national',
    note: 'Falls on Sunday.',
  },
  {
    date: '2027-08-15',
    name: "Milad-un-Nabi (Prophet's Birthday)",
    states: ['TN'],
    category: 'festival_on_off',
    lunar: true,
    note: 'Falls on Sunday. Subject to moon sighting.',
  },
  {
    date: '2027-08-24',
    name: 'Sreekrishna Jayanthi',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-08-25',
    name: 'Krishna Jayanthi',
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-08-28',
    name: 'Ayyan Kali Jayanthi',
    states: ['KL'],
    category: 'public',
  },

  // September
  {
    date: '2027-09-04',
    name: 'Vinayakar Chathurthi',
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-09-11',
    name: 'First Onam',
    states: ['KL'],
    category: 'festival_on_off',
    note: 'Falls on 2nd Saturday.',
  },
  {
    date: '2027-09-12',
    name: 'Thiruvonam',
    states: ['KL'],
    category: 'festival_on_off',
    note: 'Falls on Sunday.',
  },
  {
    date: '2027-09-13',
    name: 'Third Onam',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-09-14',
    name: 'Fourth Onam',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-09-15',
    name: 'Sree Narayana Guru Jayanthi',
    states: ['KL'],
    category: 'public',
  },
  {
    date: '2027-09-22',
    name: 'Sree Narayana Guru Samadhi',
    states: ['KL'],
    category: 'public',
  },

  // October
  {
    date: '2027-10-02',
    name: 'Gandhi Jayanthi',
    states: ['KL', 'TN'],
    category: 'national',
  },
  {
    date: '2027-10-08',
    name: 'Ayudha Pooja',
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-10-09',
    name: 'Mahanavami',
    states: ['KL'],
    category: 'festival_on_off',
    note: 'Falls on 2nd Saturday.',
  },
  {
    date: '2027-10-09',
    name: 'Vijaya Dasami',
    states: ['TN'],
    category: 'public',
  },
  {
    date: '2027-10-28',
    name: 'Deepavali',
    states: ['KL', 'TN'],
    category: 'public',
  },

  // December
  {
    date: '2027-12-25',
    name: 'Christmas',
    states: ['KL', 'TN'],
    category: 'public',
  },
];
