import type {
  A2UIBlock,
  DatasetSummary,
  EcommerceOrder,
  UserProfile,
} from "@/types";
import { dashboardSkill } from "./dashboard-skill";

export type RuleBasedDashboardPlannerInput = {
  question: string;
  profile: UserProfile;
  dataset: DatasetSummary;
  orders: readonly EcommerceOrder[];
};

export type RuleBasedDashboardPlannerOutput = {
  blocks: readonly A2UIBlock[];
  summaries: readonly string[];
};

export function createRuleBasedDashboard(
  input: RuleBasedDashboardPlannerInput,
): RuleBasedDashboardPlannerOutput {
  const result = dashboardSkill.run(input);

  return {
    blocks: result.output.blocks,
    summaries: result.output.summaries,
  };
}
