export type UserProfile = {
  id: string;
  name: string;
  role: string;
  tags: readonly string[];
  summary: string;
  preferences: {
    audience: string;
    style: "concise" | "balanced" | "detailed";
    primaryMetrics: readonly string[];
    analysisPriorities: readonly string[];
  };
};
