import { ecommerceDataset, ecommerceOrders } from "@/lib/mock/ecommerce";
import { defaultUserProfile } from "@/lib/profile";
import { dashboardSkill, schemaSkill } from "@/lib/skills";
import type { SkillExecutionContext } from "@/lib/skills";
import { createAgentRuntime } from "@/lib/runtime";
import type { AgentRunRequest, AgentRunResult } from "@/types";

function normalizeQuestion(question: string) {
  return question.trim();
}

function createContext(question: string): SkillExecutionContext {
  return {
    question,
    profile: defaultUserProfile,
    dataset: ecommerceDataset,
    orders: ecommerceOrders,
  };
}

export function runBIAnalystAgent(request: AgentRunRequest): AgentRunResult {
  const runtime = createAgentRuntime();
  const question = normalizeQuestion(request.question);

  try {
    runtime.recordEvent({
      type: "agent_started",
      title: "agent_started",
      summary: "运行上下文已初始化。",
      label: "事件",
    });

    runtime.recordTrace({
      action: "初始化运行上下文",
      rationale: "使用默认用户画像和内置电商数据作为演示输入。",
      observation: "已加载 founder profile 和 ecommerce_orders schema。",
    });

    runtime.recordEvent({
      type: "thinking",
      title: "thinking",
      summary: "正在规划管理层仪表盘。",
      label: "计划",
    });

    const context = createContext(question);

    const schemaTool = runtime.runTool(
      "schemaSkill",
      "正在检查字段与语义类型。",
      () =>
        schemaSkill.run({
          dataset: context.dataset,
          requestedFields: [
            "order_date",
            "sales",
            "profit",
            "quantity",
            "category",
            "region",
          ],
        }),
    );

    runtime.recordTrace({
      action: "检查数据字段",
      rationale: "生成计划前先确认可用字段，避免引用不存在的列。",
      observation: schemaTool.output.summary,
      toolName: "schemaSkill",
    });

    const dashboardTool = runtime.runTool(
      "dashboardSkill",
      "正在构建结构化仪表盘区块。",
      () => dashboardSkill.run(context),
    );

    runtime.recordTrace({
      action: "组织仪表盘区块",
      rationale: "管理层视角优先展示销售、利润、订单量、趋势和经营洞察。",
      observation: dashboardTool.output.summary,
      toolName: "dashboardSkill",
    });

    runtime.recordEvent({
      type: "dashboard_ready",
      title: "dashboard_ready",
      summary: "已验证的 A2UI 区块已就绪。",
      label: "输出",
      metadata: {
        blockCount: dashboardTool.output.output.blocks.length,
      },
    });

    return {
      runId: runtime.runId,
      status: "completed",
      events: runtime.getEvents(),
      trace: runtime.getTrace(),
      blocks: dashboardTool.output.output.blocks,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Agent run failed.";

    runtime.recordEvent({
      type: "error",
      title: "error",
      summary: message,
      label: "错误",
    });

    return {
      runId: runtime.runId,
      status: "failed",
      events: runtime.getEvents(),
      trace: runtime.getTrace(),
      blocks: [],
    };
  }
}
