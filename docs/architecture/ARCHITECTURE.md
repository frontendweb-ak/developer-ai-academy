# Architecture Baseline

## 1. Architecture objective

Build a reliable, understandable, low-cost application that supports the initial Personal Learning Engine. Optimize for a solo developer maintaining the system alongside full-time work.

The long-term product vision must not dictate unnecessary complexity in the first release.

## 2. Initial architecture

Start with a **modular monolith**:

- One application codebase.
- One deployable web application initially.
- One relational database.
- Clear internal domain boundaries.
- Shared validation and type-safe application contracts where useful.

Do not split the system into services until a specific scaling, reliability, security, or team-ownership constraint justifies doing so.

## 3. Technology direction

| Area | Initial direction | Reason |
|---|---|---|
| Web application | Next.js + React + TypeScript | Product UI and application workflows in one codebase |
| UI styling | Tailwind CSS + shadcn/ui | Fast, composable interface development |
| Database | PostgreSQL | Relational learning and progress data |
| Data access | Prisma | Type-safe schema and queries |
| Architecture | Modular monolith | Low operational overhead and clear boundaries |
| Source control | GitHub | Versioning and collaboration |

This is a baseline direction, not a mandate to install every tool immediately. Select exact versions and supporting libraries after checking current compatibility during project initialization.

## 4. Domain boundaries

Start with a small number of logical modules. Likely initial boundaries:

- **Identity and Profile:** account identity, developer profile, preferences.
- **Academic Catalog:** schools, disciplines, courses, modules, lessons, concepts, prerequisites, resources.
- **Assessment:** assessment definitions, questions, attempts, and outcomes.
- **Learning:** enrollments, learning paths, learning sessions, and activity.
- **Mastery:** concept-level evidence and mastery state.

Keep boundaries logical at first; they do not require separate deployables, databases, or complicated messaging.

AI tutoring, engineering labs, career intelligence, billing, and industry intelligence are future contexts, not initial implementation requirements.

## 5. Data principles

- Separate authored curriculum content from learner-specific records.
- Separate lesson completion from concept mastery.
- Preserve assessment attempts and outcomes; do not overwrite history with only the latest score.
- Model prerequisites explicitly when they affect path generation.
- Keep recommendations explainable by recording relevant reasons or inputs.
- Avoid speculative universal schemas. Add entities and fields when a real workflow requires them.
- Use migrations and review schema changes deliberately.

A conceptual catalog might include courses, modules, lessons, concepts, lesson-concept relationships, prerequisites, learning objectives, exercises, assessments, and resources. Learner data belongs in separate enrollment, attempt, activity, and mastery records. This is a conceptual guide, not a finalized database schema.

## 6. Learning-path strategy

Begin with deterministic, testable rules:

1. Resolve the learner's selected goal to relevant courses or competencies.
2. Evaluate baseline assessment evidence.
3. Respect prerequisite relationships.
4. Select the next appropriate learning units.
5. Explain recommendations using the actual signals and rules used.

Do not introduce machine learning or an LLM merely to decide the first learning path. Rules are easier to test and explain while product requirements are still evolving.

## 7. AI integration boundary

AI is a future capability. When introduced:

- Keep provider-specific SDKs behind a narrow application service boundary.
- Validate structured model output before use.
- Treat learner input and retrieved content as untrusted.
- Ground teaching responses in the relevant lesson and approved resources.
- Keep assessment and mastery rules independent from free-form model claims.
- Add evaluation cases for quality, correctness, safety, and cost.
- Make provider changes possible without spreading provider-specific types throughout the domain.

No model API, agent framework, vector database, or RAG pipeline is required for the initial MVP.

## 8. Security and privacy baseline

- Keep secrets out of the repository.
- Validate all external input.
- Enforce authorization on server-side operations.
- Avoid collecting personal data that is not needed for the learning experience.
- Protect learner assessment and progress records.
- Treat uploaded or retrieved documents as untrusted content.
- Define retention and deletion behavior before collecting significant learner data.

## 9. Quality strategy

- Type-check the application.
- Unit-test learning-path and mastery business rules.
- Test data-access and authorization boundaries.
- Add integration tests for important application workflows.
- Add end-to-end coverage for the complete learner journey.
- Verify accessibility, keyboard use, and responsive layouts.

Choose concrete testing and linting tools during the application-foundation milestone rather than adding an oversized toolchain in advance.

## 10. Operational and cost principles

- Prefer managed free tiers or low-cost services while validating.
- Avoid always-on infrastructure where a simpler hosting option works.
- Do not add Redis, Kubernetes, microservices, queues, or a separate worker until required.
- Track third-party costs before enabling paid AI usage.
- Keep local setup reproducible and documented.

## 11. Architecture decision process

For each material new technology or architectural choice, record:
- The problem being solved.
- The chosen approach.
- Alternatives considered.
- Cost and operational impact.
- What evidence would cause the decision to be revisited.

Avoid writing ADRs for trivial choices. This document is the initial baseline and should evolve with implementation evidence.
