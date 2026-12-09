# Initial MVP Scope

## 1. MVP objective

Deliver one complete, useful learning journey for a developer:

**Create a profile → assess current knowledge → choose a goal → receive a learning path → study lessons → practice → assess → see progress.**

The MVP should prove that structured and personalized learning is more useful than an unstructured list of courses.

## 2. Target learner

Initial focus: an experienced software developer transitioning into AI engineering.

The data model and product experience should not hard-code this audience. The first curriculum and onboarding can be focused while the platform remains suitable for other developer profiles later.

## 3. In scope

### Developer profile
- Basic profile and engineering experience.
- Current skills and technologies.
- Learning goals.
- Available time and preferred learning pace.

### Baseline assessment
- Initial self-assessment and objective knowledge checks.
- Store answers and assessment outcomes.
- Distinguish self-reported confidence from demonstrated knowledge.

### Academic catalog
- Schools and disciplines as needed for the first course.
- Courses, modules, and lessons.
- Learning objectives and prerequisite relationships.
- Lesson sections, exercises, assessments, and resources.

### Learning path
- Recommend the next learning units based on the learner's goal, baseline, and prerequisites.
- Show why each recommendation is present.
- Allow a learner to start and make progress through the path.
- Keep recommendations explainable and initially rule-based where possible.

### Learning experience
- Structured lesson presentation.
- Examples and practical exercises.
- Knowledge checks and lesson assessments.
- Resume the learner's current learning activity.

### Progress and mastery
- Record lesson activity and completion separately from mastery.
- Record assessment attempts and results.
- Show basic progress and concepts that need reinforcement.
- Avoid claiming mastery without defined evidence.

## 4. Deferred

Do not implement these in the first MVP:

- General-purpose AI Professor or autonomous tutor.
- AI agents and multi-agent orchestration.
- RAG or vector database.
- Browser-based coding sandbox or remote execution.
- Large project evaluation engine.
- Interview preparation suite.
- Resume builder and job application tracker.
- Job description intelligence.
- Industry and research news radar.
- Social network, community, or mentor marketplace.
- Complex subscription tiers, billing, and entitlement orchestration.
- Microservices, event streaming, and elaborate analytics infrastructure.

These may become valuable after the first learning loop is validated.

## 5. First learning course

The first course is **AI Engineering from Zero to Advanced**. It must begin from foundational concepts; do not assume the learner already knows AI or machine learning.

A provisional module outline:

1. Introduction to Artificial Intelligence.
2. Mathematics foundations for machine learning.
3. Machine learning fundamentals.
4. Training algorithms and optimization.
5. Neural networks.
6. Deep learning.
7. Natural language processing.
8. Transformers and large language models.
9. AI application engineering.
10. Retrieval-augmented generation and knowledge systems.
11. Agentic engineering.
12. Production AI engineering.

This outline is a starting point. Validate prerequisites, learning objectives, lesson sequence, depth, and assessments before treating it as a complete curriculum.

## 6. First implementation sequence

### Milestone 0 — Repository and product foundation
- Product and MVP documents.
- Architecture principles.
- Agent working rules.
- Development workflow.

### Milestone 1 — Application foundation
- Choose and initialize the web application stack.
- Establish formatting, linting, type checking, and test conventions.
- Add the smallest viable application shell.
- Configure local development and environment examples.

### Milestone 2 — Academic Learning Engine
- Implement the initial catalog structures.
- Author the first course, modules, and lessons.
- Build learner enrollment and progress recording.
- Build the lesson experience.

### Milestone 3 — Personalization
- Implement profile and learning goals.
- Add baseline assessment.
- Generate an explainable learning path using deterministic rules.
- Let the learner progress through a daily learning session.

### Milestone 4 — Verification
- Add lesson assessments and attempt history.
- Track concept-level evidence where justified.
- Display meaningful progress and reinforcement needs.
- Test the complete learning journey with the founder and a small group of developers.

### Milestone 5 — AI Professor discovery
Only after the learning flow works, define a narrow AI teaching use case. Evaluate quality, reliability, safety, and cost before integrating a paid model API.

## 7. MVP acceptance criteria

A learner can:

1. Create or complete a developer profile.
2. State a learning objective and available learning time.
3. Complete an initial skills or knowledge assessment.
4. View a learning path based on their profile and assessment.
5. Understand why the path recommends particular topics.
6. Open a course, navigate modules, and study lessons.
7. Complete exercises and assessments.
8. Resume learning without losing progress.
9. See the difference between completed learning activity and demonstrated mastery.
10. Identify what to study or practice next.

## 8. Validation

Use the founder as the first learner and validate the complete flow before expanding the catalog.

Then invite a small group of developers (initially 5–10) and observe:
- Whether the learning path feels relevant.
- Whether explanations are understandable and sufficiently deep.
- Whether exercises reveal real gaps.
- Whether learners return without reminders.
- Whether learners can apply what they studied.
- Whether they would pay for the recurring value.

Do not invest months producing a large curriculum before these signals are understood.
