import { format, subDays } from "date-fns";

const today = new Date();

export type VerificationStatus = "Verified" | "Pending" | "Failed";

export type VerificationRecord = {
  id: string;
  date: string;
  userIdPhone: string;
  verificationType: string;
  status: VerificationStatus;
};

export const verificationHistory: VerificationRecord[] = [
  {
    id: "VR-001",
    date: format(today, "yyyy-MM-dd"),
    userIdPhone: "+1 (555) 123-4567",
    verificationType: "Phone & ID",
    status: "Pending",
  },
  {
    id: "VR-002",
    date: format(today, "yyyy-MM-dd"),
    userIdPhone: "+1 (555) 234-5678",
    verificationType: "Phone & ID",
    status: "Verified",
  },
  {
    id: "VR-003",
    date: format(today, "yyyy-MM-dd"),
    userIdPhone: "+1 (555) 345-6789",
    verificationType: "ID Only",
    status: "Pending",
  },
  {
    id: "VR-004",
    date: format(subDays(today, 1), "yyyy-MM-dd"),
    userIdPhone: "+1 (555) 987-6543",
    verificationType: "ID Only",
    status: "Failed",
  },
  {
    id: "VR-005",
    date: format(subDays(today, 1), "yyyy-MM-dd"),
    userIdPhone: "+44 20 7946 0958",
    verificationType: "Phone Only",
    status: "Verified",
  },
  {
    id: "VR-006",
    date: format(subDays(today, 2), "yyyy-MM-dd"),
    userIdPhone: "+1 (555) 246-8135",
    verificationType: "Phone & ID",
    status: "Pending",
  },
  {
    id: "VR-007",
    date: format(subDays(today, 2), "yyyy-MM-dd"),
    userIdPhone: "+49 30 12345678",
    verificationType: "ID Only",
    status: "Verified",
  },
];

export const userStatusDistribution = [
  { name: "Verified", value: 62, color: "#22c55e" },
  { name: "Pending",  value: 28, color: "#f59e0b" },
  { name: "Failed",   value: 10, color: "#ef4444" },
];

export const verificationSuccessRate = Array.from({ length: 11 }, (_, i) => {
  const base = 55 + i * 3.5;
  const rate = Math.min(100, Math.round(base + Math.sin(i * 0.8) * 5));
  return { day: i * 10, rate };
});

export const mockUserProfile = {
  fullName: "Jane Doe",
  dateOfBirth: "1990-05-14",
  address: "123 Main St, New York, NY 10001",
  nationalId: "ID-987654321",
};

export const scanResults = {
  phoneNumber: "+1 (555) 123-4567",
  phoneVerified: true,
  documentScanProgress: 65,
  documentScanStatus: "Processing",
  faceMatchStatus: "Comparing",
};

export const identityStats = {
  totalUsers: 4_821,
  verifiedToday: 142,
  pendingReview: 38,
  failedToday: 12,
  reportDate: format(today, "MMM d, yyyy"),
  reportTime: format(today, "HH:mm"),
};
