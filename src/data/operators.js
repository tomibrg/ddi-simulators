// Example operators for Earth Orbit 01 (Figma "Choose your flight" / "Operator details" V2).
// Prices, dates and terms are illustrative, not real offers.
export const operators = [
  {
    id: 'spacex', name: 'SpaceX', tag: 'LOWEST PRICE', price: 'USD 250,000', seatsLeft: '3', flights: '42 completed',
    dates: [
      { month: 'AUG 2027', day: '14 Aug', full: '14 Aug 2027', seats: '3 seats left' },
      { month: 'SEP 2027', day: '09 Sep', full: '09 Sep 2027', seats: '6 seats left' },
      { month: 'NOV 2027', day: '12 Nov', full: '12 Nov 2027', seats: '6 seats left' },
      { month: 'FEB 2028', day: '03 Feb', full: '03 Feb 2028', seats: 'Waitlist' },
    ],
    details: {
      deposit: 'USD 10,000, fully refundable.',
      schedule: '10% at booking, 40% after medical approval, 50% 60 days before.',
      cancellation: 'Full refund up to 90 days before. 50% up to 30 days before.',
      safety: 'Operating licence on file. Independent safety review shared with you.',
      logistics: 'Three days of training on site. Lodging included.',
      requirements: 'Height 1.52–1.84 m. Weight 50–101 kg. Tolerate about 5.5 G.',
    },
  },
  {
    id: 'blue-origin', name: 'Blue Origin', tag: 'EARLIEST DEPARTURE', price: 'USD 275,000', seatsLeft: '2', flights: '38 completed',
    dates: [
      { month: 'JUN 2027', day: '02 Jun', full: '02 Jun 2027', seats: '2 seats left' },
      { month: 'AUG 2027', day: '19 Aug', full: '19 Aug 2027', seats: '4 seats left' },
      { month: 'OCT 2027', day: '07 Oct', full: '07 Oct 2027', seats: '6 seats left' },
      { month: 'JAN 2028', day: '20 Jan', full: '20 Jan 2028', seats: 'Waitlist' },
    ],
    details: {
      deposit: 'USD 15,000, refundable until 90 days before the flight.',
      schedule: '20% at booking, 80% 90 days before.',
      cancellation: 'Full refund up to 120 days before. None after 60 days.',
      safety: 'Operating licence on file. Safety review summary available.',
      logistics: 'Four days of training on site. Lodging not included.',
      requirements: 'Height 1.50–1.90 m. Weight 45–110 kg. Tolerate about 5.5 G.',
    },
  },
  {
    id: 'rocket-lab', name: 'Rocket Lab', tag: 'MOST FLIGHTS', price: 'USD 310,000', seatsLeft: '6', flights: '120 completed',
    dates: [
      { month: 'SEP 2027', day: '21 Sep', full: '21 Sep 2027', seats: '6 seats left' },
      { month: 'NOV 2027', day: '18 Nov', full: '18 Nov 2027', seats: '6 seats left' },
      { month: 'FEB 2028', day: '10 Feb', full: '10 Feb 2028', seats: '6 seats left' },
      { month: 'APR 2028', day: '14 Apr', full: '14 Apr 2028', seats: 'Waitlist' },
    ],
    details: {
      deposit: 'USD 20,000, fully refundable.',
      schedule: '30% at booking, 70% 60 days before.',
      cancellation: 'Full refund up to 60 days before. Credit for a later date after that.',
      safety: 'Operating licence on file. Independent safety review shared with you.',
      logistics: 'Three days of training on site. Lodging and transfers included.',
      requirements: 'Height 1.52–1.84 m. Weight 50–101 kg. Tolerate about 5.5 G.',
    },
  },
];

export const detailRows = [
  ['DEPOSIT', 'deposit'],
  ['PAYMENT SCHEDULE', 'schedule'],
  ['CANCELLATION', 'cancellation'],
  ['LICENCES & SAFETY', 'safety'],
  ['LOGISTICS', 'logistics'],
  ['REQUIREMENTS', 'requirements'],
];
