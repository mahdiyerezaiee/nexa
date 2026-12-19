export type DashboardData = {
  usage: {
    usedGB: number;
    totalGB: number;
  };
  subscription: {
    planName: string;
    expiresOn: string;
  };
  billing: {
    amountDueCents: number;
    dueOn: string;
  };
};

export const demoDashboard = {
  usage: {
    usedGB: 82,
    totalGB: 100,
  },
  subscription: {
    planName: "Home Internet 100",
    expiresOn: "2027-01-31",
  },
  billing: {
    amountDueCents: 4580,
    dueOn: "2027-01-15",
  },
} satisfies DashboardData;

// Illustrative daily readings for the demo account, in GB.
export const dailyUsage = [8, 12, 9, 15, 11, 14, 13];
