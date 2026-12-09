# Agent Working Rules

These rules apply to AI coding agents and contributors working in this repository.

## 1. Product alignment

- Read `README.md`, `docs/product/PRODUCT.md`, and `docs/product/MVP.md` before making product or architecture changes.
- Optimize for the current MVP, not the long-term vision.
- Do not build future modules merely because they appear in the product vision.
- Prefer the smallest complete user outcome over broad but unfinished functionality.
- Treat verified capability—not lesson completion—as the long-term measure of learning progress.

## 2. Architecture

- Keep the application a modular monolith until scale or operational evidence justifies a separate service.
- Respect clear domain boundaries; avoid circular dependencies.
- Separate domain logic, application workflows, infrastructure adapters, and UI concerns where complexity warrants it.
- Do not introduce microservices, event streaming, Redis, vector databases, workflow engines, or background workers without a concrete requirement.
- Do not add abstractions that have only one trivial use case.
- Keep database schema and APIs aligned with actual product workflows. Do not speculate a large schema in advance.

## 3. Code quality

- Use TypeScript with strict type checking.
- Prefer small, cohesive, reusable components and functions.
- Avoid duplicated business rules and oversized components.
- Validate untrusted input at system boundaries.
- Handle loading, empty, success, and error states in user-facing flows.
- Make accessibility and responsive behavior part of implementation, not a later cleanup.
- Add tests for meaningful business rules and critical user journeys.
- Do not suppress type errors or lint rules without explaining why.

## 4. Dependencies and infrastructure

- Inspect the existing project before adding or changing dependencies.
- Prefer platform capabilities and existing dependencies when suitable.
- Do not install a library simply because it is popular.
- Keep local development straightforward and affordable.
- Never introduce paid infrastructure or APIs without documenting the need, alternatives, and expected cost.
- Keep secrets out of source control; use environment variables and provide safe examples only.

## 5. AI features

- Do not assume generated output is correct.
- Keep AI provider integration behind a narrow application boundary when it becomes necessary.
- Design AI outputs to be validated before they affect persisted learning state.
- Treat retrieved content and user-provided material as untrusted input.
- Do not let an LLM alone award mastery for high-stakes or consequential assessments.
- Record the evidence and rationale behind meaningful learning recommendations.

## 6. Implementation workflow

Before coding:
1. Identify the user outcome and acceptance criteria.
2. Inspect the relevant existing code and conventions.
3. State the smallest implementation plan.
4. Identify data, security, accessibility, and testing implications.

While coding:
1. Follow existing conventions unless there is a clear reason to improve them.
2. Keep changes scoped to the requested outcome.
3. Avoid unrelated refactoring.
4. Add or update tests alongside behavior changes.

Before finishing:
1. Run relevant type checks, linting, and tests when available.
2. Review the diff for accidental changes, dead code, and secrets.
3. Summarize what changed, what was verified, and anything not completed.
4. Update documentation when product behavior or architecture decisions change.

## 7. Communication

- Explain material trade-offs in plain language.
- Do not claim a command, test, deployment, or integration succeeded unless it was actually run and verified.
- Raise genuine conflicts with the product baseline rather than silently changing it.
- Prefer practical, incremental delivery over speculative engineering.
