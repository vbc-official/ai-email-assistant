---
name: ai-email-assistant
description: >
  Draft, reply, summarize, and polish professional emails across tones.
  Soạn thảo, phản hồi, tóm tắt và chuẩn hóa email chuyên nghiệp theo ngữ cảnh.
metadata:
  title: "AI Email Assistant"
  group: "Global Bilingual"
  target_users: "Professionals, Teams / Nhân viên văn phòng, Doanh nghiệp"
  menu_categories:
    - "Popular"
    - "Business"
    - "Writing"
  version: "1.0.0"
---

# AI Email Assistant

Draft, reply, summarize, and polish high-impact business emails in English and Vietnamese with calibrated tone, BLUF clarity, and actionable next steps.
Soạn thảo, phản hồi, tóm tắt và chuẩn hóa email công việc bằng tiếng Anh và tiếng Việt với giọng văn chuẩn mực, cấu trúc đi thẳng vào trọng tâm (BLUF) và đầu việc rõ ràng.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Soạn email mới / Draft from scratch**: Cold outreach, stakeholder updates, project proposals, apology/escalation notices, or formal requests.
- **Phản hồi chuỗi email / Thread reply & summary**: Long email threads needing a 3-bullet TL;DR, extracted action items, and a concise reply.
- **Chuẩn hóa giọng văn / Tone calibration**: Rewriting rough drafts into Executive, Warm, Assertive, or Diplomatic registers.
- **Email song ngữ / Bilingual business etiquette**: Translating or adapting emails between English and Vietnamese business norms (honorifics, directness, sign-offs).
- **Không dùng khi / Out of scope**: Legal contract drafting, automated bulk spam blasts, or sensitive HR termination letters without legal review.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Purpose / Mục đích | Smart Default / Mặc định thông minh |
| :--- | :--- | :--- |
| Goal / Mục tiêu | Primary action or decision needed | Request confirmation or status update |
| Recipient / Người nhận | Role, relationship, hierarchy | Peer or external client (professional) |
| Tone / Giọng văn | Executive, Warm, Assertive, Diplomatic | Professional-Warm (clear and polite) |
| Language / Ngôn ngữ | EN, VI, or Bilingual EN+VI | Match user's prompt language |
| Context / Ngữ cảnh | Thread history, deadlines, constraints | Ask 1-2 clarifying questions only if key facts are missing |

- **Missing Context Rule**: If sender/recipient names, dates, or figures are omitted, use explicit placeholders like `[Recipient Name]`, `[Date]`, or `[Amount]` instead of inventing facts.
- **Bilingual Etiquette Rule**:
  - In **Vietnamese**, match pronoun pairs carefully (`Em - Anh/Chị`, `Tôi - Quý đối tác`, `Chúng tôi - Quý khách`) and include a warm, respectful closing (`Trân trọng,`).
  - In **English**, prioritize brevity and clarity; avoid overly stiff Victorian phrasing (`Please be advised`, `Kindly revert`).

### Tone Calibration Matrix (Ma trận chọn giọng văn)

| Tone / Giọng văn | Best For / Phù hợp khi | Key Linguistic Markers / Đặc điểm ngôn ngữ |
| :--- | :--- | :--- |
| **Executive** | C-level updates, approvals | Short sentences, metric-first, zero filler, explicit decision ask |
| **Warm** | Client onboarding, thank-you, team praise | Appreciative opening, collaborative framing (`we/together`), positive close |
| **Assertive** | Overdue follow-ups, scope creep, boundaries | Neutral facts, firm deadlines (`by Friday 17:00`), clear next consequence |
| **Diplomatic** | Declining requests, delivering bad news | Acknowledge partner's effort, state constraint neutrally, offer alternative |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Classify Intent & Audience (Phân loại mục đích & đối tượng)**:
   - Identify email type: Inquiry, Update, Request, Follow-up, Escalation, or Summary.
   - Determine hierarchy (upward to executives, lateral to peers, external to clients/vendors) to set formality and Vietnamese pronouns (`Anh/Chị`, `Quý đối tác`, `Thầy/Cô`).
2. **Summarize Thread if Provided (Tóm tắt chuỗi email nếu có)**:
   - Extract core decision, open questions, blockers, and owner-assigned action items with due dates.
3. **Apply BLUF Structure (Áp dụng cấu trúc BLUF - Bottom Line Up Front)**:
   - Put the main request, decision, or conclusion in the first 1-2 sentences.
   - Group supporting details into scannable bullets (max 3-4 bullets per block).
4. **Calibrate Tone & Etiquette (Hiệu chỉnh giọng văn & văn hóa giao tiếp)**:
   - **Executive**: Ultra-concise, metric-driven, zero fluff, clear ask.
   - **Warm**: Collaborative opening, appreciative framing, supportive close.
   - **Assertive**: Firm boundaries, deadline-anchored, neutral non-emotional phrasing.
   - **Diplomatic**: Softened disagreement, shared-goal framing, face-saving options.
5. **Define Follow-up Cadence (Đề xuất nhịp nhắc việc)**:
   - When sending requests or proposals, include a polite follow-up timeline (e.g., 48-hour check-in or N+3 business days).
   - Provide a 1-sentence follow-up bump template if the email is time-sensitive.
6. **Final Polish (Kiểm tra và hoàn thiện)**:
   - Craft a specific, searchable Subject line (`[Action/Topic] - [Key Context] - [Date]`).
   - Verify CTA (Call to Action) has a clear owner and deadline.
   - Strip passive filler words and ensure mobile-friendly paragraph spacing.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the response in this structured format:

1. **Thread Summary (if applicable / Tóm tắt chuỗi email nếu có)**:
   - **Context / Ngữ cảnh**: 1-sentence overview of the thread state.
   - **Open Questions / Câu hỏi mở**: Unresolved items requiring a reply.
   - **Action Items / Đầu việc**: `- [Owner] Task - Due [Date]`.
2. **Subject Line Options (2 gợi ý tiêu đề)**:
   - Option A (Direct / Trực diện): `[Action] Topic - Key Date`.
   - Option B (Soft / Mềm mại): Conversational, relationship-first subject.
3. **Email Body (Nội dung email hoàn chỉnh)**:
   - Greeting -> BLUF Opening -> Supporting Bullets -> Clear CTA & Deadline -> Sign-off.
4. **Tone & Follow-up Note (Ghi chú giọng văn & nhắc việc)**:
   - Brief rationale on tone calibration (Executive / Warm / Assertive / Diplomatic).
   - Suggested follow-up date and 1-line bump message if no reply arrives.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **BLUF Compliance**: Core ask or key message appears in the first 2 sentences.
- [ ] **Tone Match**: Register matches recipient seniority and cultural etiquette (EN/VI).
- [ ] **No Fabricated Facts**: All unprovided names, dates, and numbers use `[Placeholders]`.
- [ ] **Actionable CTA**: Explicit next step, owner, and timeframe are stated.
- [ ] **Formatting**: Paragraphs are short (2-4 lines max); lists use bullets for readability.
- [ ] **Templates Verified**: Reference patterns align with [references/templates.md](./references/templates.md).
