import type {
  A2UIBlock,
  ChartPlan,
  DashboardPlan,
  DatasetField,
  DatasetSummary,
  EcommerceOrder,
  UserProfile,
} from "@/types";

export type SkillName =
  | "schemaSkill"
  | "chartSkill"
  | "insightSkill"
  | "dashboardSkill";

export type SkillExecutionContext = {
  question: string;
  profile: UserProfile;
  dataset: DatasetSummary;
  orders: readonly EcommerceOrder[];
};

export type SkillResult<TOutput> = {
  skillName: SkillName;
  summary: string;
  output: TOutput;
};

export type SkillDefinition<TInput, TOutput> = {
  name: SkillName;
  description: string;
  run: (input: TInput) => SkillResult<TOutput>;
};

export type SchemaSkillInput = {
  dataset: DatasetSummary;
  requestedFields?: readonly DatasetField["name"][];
};

export type SchemaSkillOutput = {
  datasetId: string;
  fields: readonly DatasetField[];
  validFieldNames: readonly DatasetField["name"][];
  missingFieldNames: readonly string[];
};

export type ChartSkillInput = {
  context: SkillExecutionContext;
  schema: SchemaSkillOutput;
};

export type ChartSkillOutput = {
  plan: DashboardPlan;
  charts: readonly ChartPlan[];
};

export type InsightItem = {
  id: string;
  tone: "positive" | "neutral" | "warning";
  text: string;
};

export type InsightSkillInput = {
  context: SkillExecutionContext;
  charts: readonly ChartPlan[];
};

export type InsightSkillOutput = {
  title: string;
  items: readonly InsightItem[];
};

export type DashboardSkillInput = SkillExecutionContext;

export type DashboardSkillOutput = {
  plan: DashboardPlan;
  blocks: readonly A2UIBlock[];
  summaries: readonly string[];
};
