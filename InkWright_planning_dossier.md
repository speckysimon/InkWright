# InkWright Planning Dossier

## 1. Vision Recap & Scope Guardrails
- **Product goal:** Deliver a professional multi-tool environment for writing, editing, and worldbuilding that adapts to any project while remaining reference-driven and AI-assisted.@InkWright_main_vision_001.md#1-88
- **Platform targets:** Desktop web as primary, responsive down to tablet/mobile for light interactions (reading, reference lookup, quick notes).@InkWright_main_vision_001.md#95-130
- **Reference-first workflow:** Every parsing, analysis, and editing flow must ingest PDFs/DOCX/MD, auto-populate editors, and lean on the Project Reference Layer for canon/style enforcement.@InkWright_main_vision_001.md#46-130
- **Global response contract:** Future tooling must emit chapter title, active tool, overall score, and changelog entries—baked into architecture so any AI module can comply.@InkWright_main_vision_001.md#24-260
- **Project limits:** Each account can manage up to **3 projects** during beta; architecture must treat this as a configurable quota for future plan upgrades.
- **DB separation:** Maintain two PostgreSQL clusters—Admin DB (credentials, provider configs, logs) and Workspace DB (user + project data)—with guarded APIs between them.
- **Timeline tooling:** Timeline Generator + Builder collapse into a single infinite canvas experience with auto-node ingestion and backend-sourced state.
- **Theme system:** Ship token-driven theming from day one—CSS variables generated from semantic tokens, with runtime overrides so users can choose and edit personal themes.

## 2. Primary Personas
1. **Lead Novelist** – drafts chapters, proofreads, manages canon, uploads reference packs, and expects AI critiques aligned with her private style guide.
2. **Collaborating Editor** – focuses on canon/historical validation and timeline integrity, needs fast access to references and change history.
3. **Studio Admin** – configures API providers/keys, monitors usage metrics, moderates user accounts, and triages feedback.

## 3. Core User Journeys
| Journey | Steps | Notes |
| --- | --- | --- |
| Author onboarding | Invite → email verification → first login → onboarding carousel (tool overview, reference upload prompt, editor primer) → land in Dashboard with CTA to "Upload References" | Onboarding modal stores completion flag in user profile. |
| Chapter workflow | Upload chapter (PDF/DOCX/MD) → auto-parse into Editor → run selected tool (Proofing, Canon, etc.) → accept edits → Push to Chapters with status | Must enforce reference availability; warn when missing. |
| Reference ingestion | Navigate to References page → choose module (Style Guide, Story Bible, etc.) → upload file → parsing service extracts, stores, indexes metadata | Optional but strongly encouraged; UI must spell out benefits (personalised analysis vs. generic). |
| Feedback loop | From any page open "Give Feedback" modal → submit category, text, optional screenshot → Feedback table available to admins for triage and response. |
| Admin API management | Admin login → Admin Dashboard → AI Providers tab → CRUD Anthropic/Gemini/OpenAI keys, set availability per model, define fallback order, review usage metrics | Keys encrypted at rest; audit log entries for each change. |
| Timeline builder | Open Timeline Builder → drop doc or select chapter → backend analyses + generates nodes on infinite canvas → user edits nodes/edges and saves back to server | Local cache only for offline read-only; authoritative data in backend. |

## 4. Feature Matrix
| Area | MVP Features | Stretch |
| --- | --- | --- |
| Writer workspace | Chapters list w/ statuses, Chapter Editor w/ uploads, Tool switcher (Proofing, Canon, etc.), Reference viewer, Theme switcher, unified Timeline Builder canvas | Real-time collaboration, commenting, offline draft cache |
| Admin console | User list & roles, dual-DB aware AI key vault + provider settings (Anthropic → Gemini → OpenAI priority), Metrics dashboard (usage, latency, tool run counts), Feedback table | Billing controls, fine-grained workspace quotas |
| Shared | Auth (email + password, magic link optional later), onboarding modal (with reference-benefit messaging), notification toast system, responsive layout, global state for references, offline read-only cache | Mobile mini-mode for quick proofing, browser extensions |

## 5. Information Architecture & Navigation
```
Root Shell
├── App Shell (sidebar + top utility bar, theme toggle, profile menu)
│   ├── Dashboard (widgets: Quick Start, Latest Chapters, Reference status, Metrics snippet)
│   ├── Chapters
│   │   ├── List view + filters + "Open in Editor"
│   │   └── Chapter Editor (tabs: Draft, Tool Output, Metadata)
│   ├── References (upload modules, categories)
│   ├── Tools (Proofing, Canon Checker, History, Character Creator, Location Creator, Timeline Builder)
│   ├── Feedback (user view)
│   └── Settings (profile, theme, notifications)
└── Admin Area (role-gated)
    ├── Users
    ├── API & Model Settings
    ├── Metrics Dashboard
    └── Feedback Inbox
```
Sidebar collapses for mobile; admin area accessible through separate nav section only for role=admin.

## 6. UX References & Visual Language
- Lean into dark, cinematic palettes with accent golds, inspired by supplied screenshots; light theme mirrors typography but swaps backgrounds for warm parchment neutrals.
- Use modular cards with clear headers (e.g., "Overview & Metrics", "High Priority Fixes") mirroring Proofing tool sections for visual continuity.
- Onboarding modal: 3–4 slides (Welcome, Upload References, Explore Tools, Start Editing) with progress dots and "Skip for now".
- Feedback modal anchored lower-right; includes dropdown category + text area + optional screenshot upload.
- Token library: Maintain semantic design tokens (e.g., `surface.primary`, `text.accent`, `border.subtle`) in a shared package that exports CSS variables + TS typings. Theme Studio lets users clone/edit tokens (colours, typography, spacing) with live preview and persistence.

## 7. Technical Architecture Overview
### 7.1 High-Level Stack
- **Frontend:** Next.js (App Router) + TypeScript + Tailwind/Chakra hybrid for rapid theming, Zustand/Recoil for lightweight state (references, theme, offline cache). SSR for dashboard metrics, static for marketing pages.
- **Backend:** NestJS (Node + TypeScript) for modular services (Auth, References, Chapters, AI Orchestrator, Feedback, Metrics, Timeline). REST + WebSocket (for AI tool stream + timeline updates). Consider tRPC for tight coupling if using monorepo.
- **Persistence:** SQLite (via Prisma/better-sqlite3) stored locally on the host for both admin + workspace data, with nightly snapshot/backups; Redis becomes optional (can be added later if caching pressure appears).
- **File & AI Processing:** Object storage (S3-compatible) for uploads; document parsing worker (BullMQ) feeding text extraction pipeline; AI orchestration service enforces priority order Anthropic → Gemini → OpenAI with fallbacks.
- **Deployment:** Monorepo via Turborepo; Docker Compose bundle deployed to a DigitalOcean Droplet (or Fly/Render) via git pull + compose up. Optional CDN (Cloudflare) can front the web app later.
- **Observability:** OpenTelemetry traces, structured logging, metrics exported to Prometheus/Grafana.

### 7.2 Service Breakdown
| Service | Responsibilities |
| --- | --- |
| Auth Service | Email/password signup, verification tokens, password resets, sessions/JWT, role enforcement (writer, editor, admin), project quota checks (<=3). |
| Reference Service | File ingestion, parsing queue, metadata storage, status tracking, Project Reference Layer API, communicates optional upload benefits in UI. |
| Chapters Service | CRUD chapters, statuses, linking references, "Push to Chapters" pipeline. |
| Tool Runner | Routes user text + references to AI provider, applies tool-specific templates, enforces output contract, stores results & scores. |
| AI Orchestrator | Resides in Admin DB context; manages provider registry, API keys CRUD, model availability toggles, fallback logic, logging of usage per provider/model, cost tracking.
| Timeline Service | Manages infinite-canvas state, node/edge CRUD, doc-ingest analysis pipeline, ensures backend is source of truth and handles offline reconciliation. |
| Theme Service | Generates CSS variables from token sets, stores built-in + user-defined themes, syncs preferences across devices, and exposes Theme Studio APIs. |
| Feedback Service | Handles submissions, attachments, admin response workflow. |
| Metrics Service | Aggregates tool run counts, latency, user engagement for dashboard widgets; shares anonymised stats with Admin DB. |

## 8. Data Model (Initial Tables)
| Table | Key Fields | Notes |
| --- | --- | --- |
| users | id, email, password_hash, name, role, theme_pref, onboarding_completed_at, created_at | Role ∈ {writer, editor, admin}. |
| sessions | id, user_id, refresh_token, expires_at | Supports multi-device login. |
| api_providers | id, name, base_url, default_model | Admin-managed list. |
| api_keys | id, provider_id, alias, encrypted_key, created_by, created_at, status | Separate table for rotation/audit. |
| projects | id, owner_id, name, description, settings_json, is_active, created_at | Enforce quota ≤3 active projects per user during beta. |
| references | id, project_id, type, filename, storage_url, parsed_text (JSON/Text), status, uploaded_by | Types match required modules. |
| chapters | id, project_id, title, status, word_count, last_edited_at, linked_reference_ids[], current_tool_output_id | Status enumerations per spec.@InkWright_main_vision_001.md#95-130
| chapter_versions | id, chapter_id, content, tool_run_id, pushed_by, pushed_at | Keeps history. |
| tool_runs | id, chapter_id, tool_type, input_snapshot, output_payload, score, created_at | Stores changelog + outputs. |
| feedback | id, project_id, user_id, category, message, attachment_url, status, admin_notes | Powers feedback table + modal. |
| timeline_boards | id, project_id, name, settings_json, default_viewport | Each project gets a board; nodes attach here. |
| timeline_nodes | id, board_id, type, title, content, color, position, metadata_json, source_doc_id | Types: event, character, location, lore, etc. |
| timeline_edges | id, board_id, source_node_id, target_node_id, relation_type | Supports chronology, dependency, thematic links. |
| timeline_ingestions | id, board_id, file_url, status, parsed_text, created_nodes[] | Tracks doc drop + AI-generated nodes. |
| metrics_daily | id, date, project_id, total_tool_runs, avg_latency, active_users, retention_metrics | Feeds dashboard. |
| theme_presets | id, owner_id (nullable for system themes), name, tokens_json, is_default, created_at | Stores base light/dark themes plus user-created variants. |
| user_theme_overrides | id, user_id, preset_id, overrides_json, last_used_at | Captures per-user edits for Theme Studio.

**Admin DB tables (new):** `providers`, `provider_models`, `provider_keys`, `admin_users`, `audit_logs`, `usage_ledger`.

## 9. API & Integration Notes
- **Model Switcher:** Admin UI updates `api_keys` + `api_providers`; backend exposes `/ai/run` where request chooses provider/model combo or defaults to admin-selected "preferred". Includes retry/fallback order.
- **Provider priority:** Default ordering Anthropic → Gemini → OpenAI; UI allows toggling availability per workspace/project, with cost logging stored in Admin DB.
- **Document Parsing:** Use serverless queue to avoid blocking uploads; notify client via WebSocket or polling when parsing complete so editors auto-populate text box per requirement.@InkWright_main_vision_001.md#46-130
- **Theme Service:** Token-first pipeline generates CSS variables from presets, syncs user-created themes (with fallback to system light/dark), and exposes Theme Studio APIs for editing/previewing tokens. Provide keyboard shortcut for power users.
- **Timeline Builder:** Right sidebar handles doc drop + analysis trigger; nodes created server-side, typed/coloured automatically, then streamed into canvas. Offline cache (IndexedDB) stores last-synced board for read-only access when offline.
- **Mobile Lite Mode:** Provide condensed navigation (bottom bar), limited to viewing chapters, references, feedback, and timeline read-only view; editing restricted to desktop/tablet to reduce complexity.

## 10. Security & Compliance
- AES-256 encryption for stored API keys; rotate via Secrets Manager.
- RBAC middleware for admin routes; audit log on key/user changes.
- CSRF protection for session-based flows; rate limiting on auth + feedback endpoints.
- Data residency considerations if supporting EU authors—allow region selection for storage bucket.

## 11. Delivery Roadmap (High-Level)
1. **Foundation Sprint:** Auth, role system, basic dashboard shell, theme switcher, onboarding modal scaffold.
2. **Reference & Chapter Sprint:** File uploads, parsing worker, editor with upload ingestion, Chapters list + statuses.
3. **Tooling Sprint:** Implement AI Tool Runner with Proofing + Canon initial templates, output contract, tool switcher UI.
4. **Admin Sprint:** API provider management, metrics dashboard MVP, feedback inbox.
5. **Polish Sprint:** Mobile lite mode, timeline builder canvas prototype, advanced analytics, collaboration prep.

## 12. Open Questions
1. Should we surface project quota messaging directly on Dashboard or only when users attempt to create a 4th project?
2. What level of offline functionality do we need beyond read-only timeline cache (e.g., draft editing in-flight)?
3. Do admins require cost alerts/threshold notifications tied to provider usage?
4. Any compliance constraints (e.g., SOC 2, GDPR DPA templates) we need to plan for before beta?

## 13. Deep Architecture Diagram
```mermaid
flowchart LR
    subgraph Client
        A1[Desktop Browser]
        A2[Mobile Lite]
    end

    subgraph Frontend\nNext.js App Router
        F1[App Shell & Routing]
        F2[Writer Workspace]
        F3[Timeline Canvas + Sidebar Analyzer]
        F4[Admin Console]
        F5[Offline Cache (IndexedDB)]
    end

    subgraph Edge
        E1[Auth Proxy & CDN]
    end

    subgraph Backend\nNestJS Services
        G0[API Gateway]
        G1[Auth Service]
        G2[Projects & Chapters]
        G3[Reference Service]
        G4[Tool Runner API]
        G5[Timeline Service]
        G6[Feedback Service]
        G7[Metrics Aggregator]
        G8[Admin Control Plane]
    end

    subgraph Workers
        W1[Document Parsing Queue]
        W2[Timeline Ingestion Worker]
        W3[AI Usage Logger]
    end

    subgraph Data
        D1[(Workspace DB\n(users, projects, references, chapters, timelines, tool_runs, feedback))]
        D2[(Admin DB\n(providers, keys, settings, audit_logs, usage_ledger))]
        D3[(Redis Cache\nsessions, references, timeline snapshots)]
        D4[(Object Storage\nPDF/DOCX/MD uploads, assets)]
        D5[(Observability Stack\nOTel collector → Grafana/Loki)]
    end

    subgraph AI Providers
        P1[Anthropic]
        P2[Gemini]
        P3[OpenAI]
    end

    A1 --> F1
    A2 --> F1
    F1 --> E1 --> G0
    F2 -->|REST/WebSocket| G2
    F3 -->|Canvas Sync| G5
    F4 -->|Admin APIs| G8
    F5 <-->|Sync| G5
    G1 --> D1
    G2 --> D1
    G3 --> D1
    G4 --> D1
    G5 --> D1
    G6 --> D1
    G7 --> D1
    G8 --> D2
    G8 -->|Key Access| D2
    G0 --> D3
    G3 --> D4
    W1 --> D4
    W1 --> D1
    W2 --> D4
    W2 --> D1
    W3 --> D2
    G4 -->|Model Calls| P1
    G4 -->|Fallback| P2
    G4 -->|Fallback| P3
    G4 <-->|Usage Logs| W3
    G0 --> D5
```

### Diagram Highlights
- **Dual DB separation:** Admin Control Plane (G8) is the only service with write access to Admin DB; other services request provider settings via signed config endpoints.
- **Timeline pipeline:** Users drop documents into the sidebar (F3) → Reference Service stores asset (D4) → Timeline Worker (W2) analyses text via Tool Runner (G4) → nodes/edges persisted in Workspace DB (D1) → pushed to canvas via WebSocket.
- **Offline mode:** IndexedDB cache (F5) stores last-known timeline board and lightweight chapter metadata; sync service reconciles once connection restores.
- **AI orchestration:** Tool Runner enforces Anthropic → Gemini → OpenAI priority, logging usage through W3 into Admin DB for cost tracking.
- **Observability:** All services emit traces/logs to D5; alerts bubble up on Metrics Dashboard for admins.

## 14. Implementation TODO List
| Category | Tasks |
| --- | --- |
| **Foundation** | 1. Scaffold monorepo (Next.js + NestJS + shared packages).<br>2. Stand up Docker Compose deployment (web + api) running against SQLite + local storage; document DigitalOcean Droplet setup.<br>3. Implement auth service with email verification, roles, and project quota enforcement (≤3 active). |
| **Writer Experience** | 4. Build app shell with theme switcher + onboarding modal emphasising reference benefits.<br>5. Implement Chapters list + Chapter Editor with file upload + parsing status states.<br>6. Integrate Proofing & Canon tool runners with required output contract.<br>7. Develop unified Timeline Builder (canvas, sidebar upload, WebSocket sync, offline cache). |
| **References & Parsing** | 8. Create upload modules per reference type, backed by parsing queue + status UI.<br>9. Expose Project Reference Layer API for tooling and editor hints. |
| **Admin Console** | 10. Build AI Providers module (CRUD keys for Anthropic/Gemini/OpenAI, model availability toggles, fallback order UI).<br>11. Implement usage ledger + metrics dashboard sourced from Admin DB + Workspace analytics.<br>12. Add admin-managed user list, role changes, and feedback triage board. |
| **Infrastructure & Observability** | 13. Configure BullMQ workers (parsing, timeline ingestion, usage logging).<br>14. Set up lightweight logging/metrics (Docker health checks + UptimeRobot) and optional OpenTelemetry exporters.<br>15. Add SQLite backup script (tar/gzip + DigitalOcean Spaces upload) and guide for droplet snapshots. |
| **Polish & Mobile** | 16. Deliver mobile-lite navigation with read-only chapters/references/timeline views.<br>17. Add feedback modal with screenshot upload + admin dashboard table.<br>18. Conduct accessibility + performance audits before beta. |

## 15. Foundation Sprint Delivery Plan
**Goal:** Stand up core project scaffolding, infrastructure primitives, and baseline authentication so future feature teams can build safely and consistently.@InkWright_planning_dossier.md#60-118 @InkWright_planning_dossier.md#221-229

### 15.1 Scope & Deliverables
1. **Monorepo + Tooling**
   - Turborepo workspace with `apps/web` (Next.js) and `apps/api` (NestJS) plus `packages/ui`, `packages/config`, `packages/design-tokens`.
   - Shared ESLint/Prettier configs, TypeScript project references, Husky pre-commit hook for lint/test stubs.
   - CI bootstrap (GitHub Actions) running lint + type-check on PRs.
2. **Infrastructure Baseline**
  - Docker Compose stack (web + api) targeting a DigitalOcean Droplet; SQLite databases persisted on attached volume, optional Spaces bucket for uploads.
  - Environment management using `.env.example` synced via 1Password or Doppler; deploy script runs `git pull`, `pnpm install`, and `docker compose up -d` on the droplet.
3. **Authentication Slice**
   - NestJS Auth service with email/password signup, verification tokens, login, refresh tokens, role seeds (writer, editor, admin), and 3-project quota enforcement hooks.@InkWright_planning_dossier.md#73-107
   - Next.js app wiring for sign-up/sign-in UI (basic forms), protected layout wrapper, and theme preference bootstrap.

### 15.2 Workstreams & Tasks
| Workstream | Tasks | Definition of Done |
| --- | --- | --- |
| Monorepo & Tooling | 1. Initialise Turborepo, add apps/packages, configure TypeScript path aliases.<br>2. Add shared ESLint/Prettier + Husky hook.<br>3. Configure GitHub Actions workflow for lint/type check per push/PR. | Repo builds locally with one command; CI green on empty app scaffolds. |
| Infra Provisioning | 4. Create Dockerfiles + docker-compose stack (web, api, worker) using SQLite volumes.<br>5. Write deployment script (`scripts/deploy-droplet.sh`) that SSHes, pulls latest main, runs migrations, and restarts containers.<br>6. Document DO Droplet creation, firewall rules, and `.env` management (1Password/Doppler). | Droplet bootstrap guide verified; `docker compose up -d` runs stack end-to-end. |
| Auth Service | 7. Create NestJS modules (Auth, Users, Projects) with Prisma schema targeting Workspace DB tables (`users`, `projects`, `sessions`).@InkWright_planning_dossier.md#87-106<br>8. Implement email verification + password hashing + JWT/refresh tokens.<br>9. Build project quota middleware (≤3 active) and initial admin seeding script.<br>10. Expose REST endpoints + typed client consumed by Next.js auth pages. | Manual signup/login works locally; seeds create default admin; tests cover happy path + quota guard. |
| Frontend Shell | 11. Scaffold Next.js App Router with protected routes, theme provider (token based), and placeholder dashboard.<br>12. Implement auth pages (login, signup, verify email) wired to API.<br>13. Persist theme preference + onboarding flag in user profile. | User can sign up, verify, log in, toggle light/dark, and land on dashboard stub. |

### 15.3 Dependencies & Open Risks
- Need SMTP provider (e.g., Resend, Postmark) for verification emails; for local dev use ethereal/test transport.
- Terraform access requires cloud credentials—coordinate with ops for sandbox account.
- Decide early on secrets manager to avoid hardcoding provider keys required later.

### 15.4 Acceptance Criteria
1. `pnpm dev` (or equivalent) launches both web and API locally with hot reload.
2. `pnpm test` covers auth services (unit/integration) and runs in CI automatically.
3. Creating a fourth project returns proper validation error per quota requirement.
4. Theme preference toggles persist via API and hydrate on reload.
5. All infrastructure resources documented with costs + teardown instructions.
