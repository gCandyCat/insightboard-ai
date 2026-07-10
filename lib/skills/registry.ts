import { chartSkill } from "./chart-skill";
import { dashboardSkill } from "./dashboard-skill";
import { insightSkill } from "./insight-skill";
import { schemaSkill } from "./schema-skill";

export const skillRegistry = {
  schemaSkill,
  chartSkill,
  insightSkill,
  dashboardSkill,
} as const;
