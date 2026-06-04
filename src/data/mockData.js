// Mock Data for RetainIQ SaaS Platform

export const CAMPAIGNS = [
  { 
    id: 1, 
    name: "Diwali Loyalty Boost", 
    brand: "FabIndia", 
    status: "active", 
    channel: "WhatsApp + Email", 
    sent: 48200, 
    opened: 31340, 
    converted: 4820, 
    revenue: 1240000, 
    type: "loyalty", 
    startDate: "Oct 20", 
    endDate: "Nov 5" 
  },
  { 
    id: 2, 
    name: "Loyalty Tier Upgrade Push", 
    brand: "Subway India", 
    status: "active",
    channel: "SMS + Push", 
    sent: 22100, 
    opened: 16530, 
    converted: 2980,
    revenue: 596000, 
    type: "retention", 
    startDate: "Nov 1", 
    endDate: "Nov 30" 
  },
  { 
    id: 3, 
    name: "New Menu Launch", 
    brand: "Taco Bell", 
    status: "scheduled",
    channel: "Email", 
    sent: 0, 
    opened: 0, 
    converted: 0, 
    revenue: 0,
    type: "acquisition", 
    startDate: "Dec 1", 
    endDate: "Dec 15" 
  },
  { 
    id: 4, 
    name: "Win-back Lapsed Users", 
    brand: "Aditya Birla", 
    status: "completed",
    channel: "WhatsApp", 
    sent: 15600, 
    opened: 9360, 
    converted: 1248,
    revenue: 875000, 
    type: "reactivation", 
    startDate: "Sep 10", 
    endDate: "Oct 10" 
  },
  { 
    id: 5, 
    name: "Gold Member Rewards", 
    brand: "Harsha BGS", 
    status: "active",
    channel: "Email + Push", 
    sent: 8900, 
    opened: 7120, 
    converted: 1067,
    revenue: 534000, 
    type: "loyalty", 
    startDate: "Oct 15", 
    endDate: "Dec 15" 
  },
  { 
    id: 6, 
    name: "Holi Festive Bonanza", 
    brand: "FabIndia", 
    status: "completed",
    channel: "Email + SMS", 
    sent: 32000, 
    opened: 24000, 
    converted: 3120, 
    revenue: 840000, 
    type: "loyalty", 
    startDate: "Mar 1", 
    endDate: "Mar 15" 
  },
  { 
    id: 7, 
    name: "BOGO Monsoon Treat", 
    brand: "Taco Bell", 
    status: "active",
    channel: "Push", 
    sent: 15400, 
    opened: 12320, 
    converted: 2464, 
    revenue: 382000, 
    type: "retention", 
    startDate: "Jul 10", 
    endDate: "Jul 25" 
  },
  { 
    id: 8, 
    name: "Black Friday Pre-Sale", 
    brand: "Aditya Birla", 
    status: "scheduled",
    channel: "WhatsApp + Push", 
    sent: 0, 
    opened: 0, 
    converted: 0, 
    revenue: 0, 
    type: "acquisition", 
    startDate: "Nov 24", 
    endDate: "Nov 28" 
  },
  { 
    id: 9, 
    name: "End of Season Clearance", 
    brand: "FabIndia", 
    status: "completed",
    channel: "Email", 
    sent: 85000, 
    opened: 42500, 
    converted: 5100, 
    revenue: 3400000, 
    type: "reactivation", 
    startDate: "Jan 15", 
    endDate: "Feb 10" 
  },
  { 
    id: 10, 
    name: "Premium Tier Privilege Invite", 
    brand: "Harsha BGS", 
    status: "active",
    channel: "WhatsApp", 
    sent: 12000, 
    opened: 10200, 
    converted: 1836, 
    revenue: 2150000, 
    type: "loyalty", 
    startDate: "May 1", 
    endDate: "Jun 30" 
  },
  { 
    id: 11, 
    name: "Anniversary Gift Voucher", 
    brand: "Subway India", 
    status: "scheduled",
    channel: "Push", 
    sent: 0, 
    opened: 0, 
    converted: 0, 
    revenue: 0, 
    type: "retention", 
    startDate: "Dec 5", 
    endDate: "Dec 12" 
  },
  { 
    id: 12, 
    name: "First Order Discount Code", 
    brand: "Taco Bell", 
    status: "active",
    channel: "SMS", 
    sent: 43000, 
    opened: 21500, 
    converted: 3225, 
    revenue: 1612000, 
    type: "acquisition", 
    startDate: "Sep 1", 
    endDate: "Dec 31" 
  }
];

export const CUSTOMERS = [
  { 
    id: 1, 
    name: "Priya Sharma", 
    email: "priya.sharma@gmail.com",
    tier: "Gold", 
    points: 8420, 
    totalSpend: 45200, 
    visits: 34, 
    lastSeen: "2 days ago" 
  },
  { 
    id: 2, 
    name: "Rahul Verma", 
    email: "rahul.verma@yahoo.com",
    tier: "Platinum", 
    points: 18700, 
    totalSpend: 124000, 
    visits: 89, 
    lastSeen: "Today" 
  },
  { 
    id: 3, 
    name: "Ananya Patel", 
    email: "ananya.patel@outlook.com",
    tier: "Silver", 
    points: 2340, 
    totalSpend: 12800, 
    visits: 11, 
    lastSeen: "1 week ago" 
  },
  { 
    id: 4, 
    name: "Karan Mehta", 
    email: "karan.mehta@gmail.com",
    tier: "Bronze", 
    points: 480, 
    totalSpend: 4200, 
    visits: 4, 
    lastSeen: "3 weeks ago" 
  },
  { 
    id: 5, 
    name: "Sneha Rao", 
    email: "sneha.rao@gmail.com",
    tier: "Gold", 
    points: 6800, 
    totalSpend: 38500, 
    visits: 27, 
    lastSeen: "Yesterday" 
  },
  { 
    id: 6, 
    name: "Vivek Joshi", 
    email: "vivek.joshi@gmail.com",
    tier: "Platinum", 
    points: 24100, 
    totalSpend: 187000, 
    visits: 112, 
    lastSeen: "Today" 
  },
  { 
    id: 7, 
    name: "Aditi Gupta", 
    email: "aditi.gupta@gmail.com",
    tier: "Bronze", 
    points: 120, 
    totalSpend: 1500, 
    visits: 2, 
    lastSeen: "1 month ago" 
  },
  { 
    id: 8, 
    name: "Rajesh Kumar", 
    email: "rajesh.k@rediffmail.com",
    tier: "Silver", 
    points: 4120, 
    totalSpend: 28400, 
    visits: 22, 
    lastSeen: "5 days ago" 
  },
  { 
    id: 9, 
    name: "Meera Nair", 
    email: "meera.nair@live.com",
    tier: "Gold", 
    points: 11200, 
    totalSpend: 78600, 
    visits: 56, 
    lastSeen: "Yesterday" 
  },
  { 
    id: 10, 
    name: "Vikram Singh", 
    email: "vikram.s@outlook.com",
    tier: "Bronze", 
    points: 850, 
    totalSpend: 7200, 
    visits: 8, 
    lastSeen: "2 weeks ago" 
  },
  { 
    id: 11, 
    name: "Neha Deshmukh", 
    email: "neha.desh@gmail.com",
    tier: "Silver", 
    points: 3400, 
    totalSpend: 21000, 
    visits: 19, 
    lastSeen: "3 days ago" 
  },
  { 
    id: 12, 
    name: "Arjun Reddy", 
    email: "arjun.reddy@gmail.com",
    tier: "Platinum", 
    points: 16200, 
    totalSpend: 112500, 
    visits: 78, 
    lastSeen: "Today" 
  },
  { 
    id: 13, 
    name: "Rohan Das", 
    email: "rohan.das@gmail.com",
    tier: "Gold", 
    points: 5200, 
    totalSpend: 31000, 
    visits: 18, 
    lastSeen: "4 days ago" 
  },
  { 
    id: 14, 
    name: "Shalini Iyer", 
    email: "shalini.iyer@gmail.com",
    tier: "Silver", 
    points: 1800, 
    totalSpend: 14200, 
    visits: 9, 
    lastSeen: "6 days ago" 
  },
  { 
    id: 15, 
    name: "Amit Mishra", 
    email: "amit.mishra@gmail.com",
    tier: "Bronze", 
    points: 950, 
    totalSpend: 8100, 
    visits: 7, 
    lastSeen: "2 weeks ago" 
  },
  { 
    id: 16, 
    name: "Pooja Sen", 
    email: "pooja.sen@gmail.com",
    tier: "Platinum", 
    points: 29400, 
    totalSpend: 215000, 
    visits: 143, 
    lastSeen: "Today" 
  }
];

export const REVENUE_TREND = [
  { month: "Jun", revenue: 2.1, customers: 4200 },
  { month: "Jul", revenue: 2.8, customers: 5100 },
  { month: "Aug", revenue: 3.4, customers: 6300 },
  { month: "Sep", revenue: 3.1, customers: 5800 },
  { month: "Oct", revenue: 4.6, customers: 8200 },
  { month: "Nov", revenue: 5.2, customers: 9400 }
];

export const CHANNEL_DATA = [
  { name: "WhatsApp", value: 41 },
  { name: "Email", value: 28 },
  { name: "SMS", value: 18 },
  { name: "Push", value: 13 }
];
