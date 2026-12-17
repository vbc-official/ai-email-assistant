import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-email-assistant",
  "title": "AI Email Assistant - Draft, reply, summarize, and polish professional emails across tones | Soạn thảo, phản hồi, tóm tắt và chuẩn hóa email chuyên nghiệp",
  "description": "Draft, reply, summarize, and polish professional emails across tones. Soạn thảo, phản hồi, tóm tắt và chuẩn hóa email chuyên nghiệp. Target: Professionals, Teams / Nhân viên văn phòng, Doanh nghiệp.",
  "prompts": [
    "Soạn email mới / Draft from scratch: Cold outreach, stakeholder updates, project proposals, apology/escalation notices, or formal requests",
    "Phản hồi chuỗi email / Thread reply & summary: Long email threads needing a 3-bullet TL;DR, extracted action items, and a concise reply",
    "Chuẩn hóa giọng văn / Tone calibration: Rewriting rough drafts into Executive, Warm, Assertive, or Diplomatic registers"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
