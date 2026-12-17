# AI Email Assistant

> **EN:** Draft, reply, summarize, and polish professional emails across tones | **VI:** Soạn thảo, phản hồi, tóm tắt và chuẩn hóa email chuyên nghiệp
> **Target Users / Đối tượng:** Professionals, Teams / Nhân viên văn phòng, Doanh nghiệp | **Group:** Global Bilingual | **Categories:** `Popular, Business, Writing`

Draft, reply, summarize, and polish professional emails across tones. Soạn thảo, phản hồi, tóm tắt và chuẩn hóa email chuyên nghiệp.

---

## When to Use / Khi nào sử dụng

- **Soạn email mới / Draft from scratch**: Cold outreach, stakeholder updates, project proposals, apology/escalation notices, or formal requests.
- **Phản hồi chuỗi email / Thread reply & summary**: Long email threads needing a 3-bullet TL;DR, extracted action items, and a concise reply.
- **Chuẩn hóa giọng văn / Tone calibration**: Rewriting rough drafts into Executive, Warm, Assertive, or Diplomatic registers.
- **Email song ngữ / Bilingual business etiquette**: Translating or adapting emails between English and Vietnamese business norms (honorifics, directness, sign-offs).
- **Không dùng khi / Out of scope**: Legal contract drafting, automated bulk spam blasts, or sensitive HR termination letters without legal review.

## Workflow / Quy trình thực hiện

1. **Classify Intent & Audience (Phân loại mục đích & đối tượng)**:
2. **Summarize Thread if Provided (Tóm tắt chuỗi email nếu có)**:
3. **Apply BLUF Structure (Áp dụng cấu trúc BLUF - Bottom Line Up Front)**:
4. **Calibrate Tone & Etiquette (Hiệu chỉnh giọng văn & văn hóa giao tiếp)**:
5. **Define Follow-up Cadence (Đề xuất nhịp nhắc việc)**:
6. **Final Polish (Kiểm tra và hoàn thiện)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-email-assistant/SKILL.md](./skills/ai-email-assistant/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-email-assistant/references/templates.md](./skills/ai-email-assistant/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-email-assistant.git
```

### Antigravity (Plugin)
Copy `ai-email-assistant/` into your plugins directory / Chép thư mục `ai-email-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-email-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-email-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-email-assistant/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-email-assistant/SKILL.md` and bilingual templates in `skills/ai-email-assistant/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Soạn email mới / Draft from scratch: Cold outreach, stakeholder updates, project proposals, apology/escalation notices, or formal requests"*
- *"Phản hồi chuỗi email / Thread reply & summary: Long email threads needing a 3-bullet TL;DR, extracted action items, and a concise reply"*
- *"Chuẩn hóa giọng văn / Tone calibration: Rewriting rough drafts into Executive, Warm, Assertive, or Diplomatic registers"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
