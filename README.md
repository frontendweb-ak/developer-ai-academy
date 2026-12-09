# Developer AI Academy

**Learn. Build. Prove. Advance.**

Developer AI Academy is an AI-powered engineering education platform designed to help developers understand what to learn next, learn concepts deeply, build practical capability, and demonstrate what they can actually do.

It is not intended to be another course marketplace or a generic AI chat tutor. The product focuses on measurable engineering capability and personalized learning.

## Starting point

The first product milestone is a focused **Personal Learning Engine**:

1. Understand a developer's current skills, experience, goals, and available learning time.
2. Assess their baseline knowledge.
3. Build an explainable, personalized learning path.
4. Deliver structured lessons and practical exercises.
5. Track learning progress separately from demonstrated mastery.

The first launch wedge is experienced software developers transitioning into AI engineering. The long-term audience is developers at all experience levels and across engineering disciplines.

## Product principles

- **Capability over completion:** finishing a lesson is not proof of mastery.
- **Learn by building:** connect concepts to implementation, debugging, and engineering decisions.
- **Personalized, not prescriptive:** explain why a topic is recommended and adapt to evidence.
- **Depth with purpose:** teach fundamentals and internals where they matter; avoid padding.
- **Evidence-based progress:** use assessments and practical work to verify understanding.
- **Small, validated steps:** build the smallest useful learning loop before expanding.
- **Accessible globally:** design for developers with different backgrounds, locations, and time constraints.

## Current MVP boundary

The initial MVP includes:

- Developer profile and learning preferences.
- Initial skills and experience assessment.
- Career or learning objective selection.
- Structured academic curriculum.
- Prerequisite-aware learning paths.
- Daily learning sessions.
- Lessons, exercises, and assessments.
- Progress and basic competency tracking.

A context-aware AI Professor is a subsequent milestone. Coding sandboxes, autonomous agents, interview preparation, job application tracking, and industry intelligence are deliberately outside the first MVP.

## Initial technology direction

Keep the architecture simple and inexpensive while validating the product:

- Next.js, React, and TypeScript for the application.
- PostgreSQL for persistent data.
- Prisma as the initial data-access layer.
- A modular monolith with clear domain boundaries.
- Tailwind CSS and shadcn/ui for the initial interface.
- GitHub for source control and collaboration.

Specific versions, hosting, authentication, and AI-provider choices will be selected and documented when implementation begins. Do not add infrastructure or libraries without a concrete MVP need.

## Repository guide

- [Product definition](docs/product/PRODUCT.md)
- [MVP scope](docs/product/MVP.md)
- [Architecture principles](docs/architecture/ARCHITECTURE.md)
- [Roadmap](docs/roadmap/ROADMAP.md)
- [Agent working rules](AGENTS.md)

## Working approach

Build alongside real learning and validate with real developers. Start with the smallest complete learning journey, use the founder as the first learner, and expand only when evidence shows the next capability is needed.

See the linked documents for the current baseline. These are living decisions; update them deliberately when evidence or requirements change.
