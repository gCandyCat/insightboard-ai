import type { UserProfile } from "@/types";

export const defaultUserProfile = {
  id: "founder",
  name: "Founder Demo Profile",
  role: "创始人",
  tags: ["创始人", "简洁", "电商", "管理层"],
  summary: "关注销售增长、利润质量和区域表现，需要面向管理层的简洁结论。",
  preferences: {
    audience: "management",
    style: "concise",
    primaryMetrics: ["sales", "profit", "quantity"],
    analysisPriorities: ["growth", "profitability", "regional_performance"],
  },
} as const satisfies UserProfile;
