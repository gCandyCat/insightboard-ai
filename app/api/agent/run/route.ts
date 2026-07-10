import { NextResponse } from "next/server";

import { runBIAnalystAgent } from "@/lib/agent";
import type { AgentRunRequest, AgentRunResponse } from "@/types";

function isAgentRunRequest(value: unknown): value is AgentRunRequest {
  if (!value || typeof value !== "object") {
    return false;
  }

  const maybeRequest = value as Record<string, unknown>;

  return (
    typeof maybeRequest.question === "string" &&
    maybeRequest.question.trim().length > 0
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    const response: AgentRunResponse = {
      code: "invalid_request",
      message: "Request body must be valid JSON.",
    };

    return NextResponse.json(response, { status: 400 });
  }

  if (!isAgentRunRequest(body)) {
    const response: AgentRunResponse = {
      code: "invalid_request",
      message: "Question is required.",
    };

    return NextResponse.json(response, { status: 400 });
  }

  const result = runBIAnalystAgent({
    question: body.question,
  });

  if (result.status === "failed") {
    return NextResponse.json(result, { status: 500 });
  }

  return NextResponse.json(result);
}
