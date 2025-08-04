// Mock user data for better understanding
export const mockUserData = {
  profile: {
    name: "Ravi Kumar",
    phoneNumber: "9988776655",
    email: "ravi.kumar@example.com",
    language: "en-IN",
    skills: ["driving", "cooking"],
    jobPreferences: ["full-time", "part-time"],
    availability: "flexible",
    experience: "intermediate",
    education: "higher-secondary",
    location: {
      address: "123 Street Name",
      city: "Bengaluru",
      state: "Karnataka",
      coordinates: {
        latitude: 12.9716,
        longitude: 77.5946
      }
    },
    isVerified: true,
    kycStatus: "approved",
    walletBalance: 1500,
    bankDetails: {
      accountNumber: "12345678901",
      ifscCode: "HDFC0001234",
      accountHolderName: "Ravi Kumar",
      bankName: "HDFC Bank"
    },
    referralCode: "RAVI2025",
    referralEarnings: 300
  },
  jobs: [
    {
      id: "job1",
      title: "Delivery Driver",
      company: "FastDelivery Pvt Ltd",
      location: "Bengaluru",
      salary: 15000,
      startDate: "2025-08-10",
      endDate: "2025-12-10",
      description: "Deliver packages across the city",
      isCompleted: false
    },
    {
      id: "job2",
      title: "Cook",
      company: "Gourmet Bites",
      location: "Bengaluru",
      salary: 20000,
      startDate: "2025-07-01",
      endDate: "2025-12-01",
      description: "Prepare meals for daily clients",
      isCompleted: true
    }
  ],
  transactions: [
    {
      id: "txn1",
      date: "2025-07-10",
      amount: -500,
      description: "Grocery Shopping"
    },
    {
      id: "txn2",
      date: "2025-06-20",
      amount: 1500,
      description: "Salary Credit"
    },
    {
      id: "txn3",
      date: "2025-05-15",
      amount: -200,
      description: "Bus Fare"
    }
  ]
};
