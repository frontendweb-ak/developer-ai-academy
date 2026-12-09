# Initial Learning Domain Model

## Purpose

Describe the MVP's main concepts and relationships before writing a database schema. This is a domain model, not a finalized Prisma schema or a commitment to create one table per concept.

## 1. Design boundary

The model supports one learning loop:

**Learner → Goal → Assessment → Learning Path → Course Content → Activity → Evidence → Next Recommendation**

Keep authored academic content separate from learner-specific activity and evidence.

## 2. Academic catalog

| Concept | Responsibility | Key relationships |
|---|---|---|
| School | Broad academic area, such as AI or Software Engineering | Contains disciplines |
| Discipline | Focused subject area | Belongs to a school; groups courses |
| Course | A structured learning programme with an outcome | Belongs to a discipline; contains modules |
| Module | A meaningful stage within a course | Belongs to a course; contains ordered lessons |
| Lesson | A teachable unit | Belongs to a module; has objectives, sections, and learning activities |
| Lesson Section | A content block within a lesson | Belongs to a lesson; has an explicit order and section type |
| Concept | A knowledge or skill unit that can have prerequisites and mastery evidence | Can appear in multiple lessons |
| Learning Objective | A measurable outcome for a course, module, or lesson | Attached to the relevant curriculum unit |
| Prerequisite | A dependency between concepts or learning units | Connects a prerequisite to the item that depends on it |
| Resource | A reference or supporting material | Can be associated with a lesson or concept |
| Exercise | A practice activity | Attached to a lesson or concept |
| Assessment | A structured way to evaluate learning objectives | Attached to a course, module, lesson, or concept as required |

Not every catalog level needs to be populated in the first course. Use only the hierarchy that provides real navigation or learning value.

## 3. Learner and goal

| Concept | Responsibility |
|---|---|
| User | Authentication identity and account lifecycle |
| Developer Profile | Learner's engineering background, experience, and preferences |
| Learning Goal | A learner's intended outcome, such as transitioning into AI engineering |
| Goal Competency | The competencies relevant to achieving a goal |

Keep authentication identity separate from the developer's learning profile. Avoid storing sensitive or unnecessary personal information.

## 4. Assessment and evidence

| Concept | Responsibility |
|---|---|
| Assessment Question | A question or task within an assessment |
| Assessment Attempt | One learner's attempt, including lifecycle and timestamps |
| Attempt Response | The learner's answer or submitted response |
| Assessment Result | Evaluation outcome and feedback for an attempt |
| Competency Evidence | A record that supports or challenges a learner's capability in a concept |

An assessment definition is authored curriculum. An attempt, response, and result are learner records. Keep them separate.

Preserve attempt history. Evaluation rules should be explicit and testable. Do not let a free-form AI response directly mutate mastery state.

## 5. Learning execution

| Concept | Responsibility |
|---|---|
| Enrollment | A learner's participation in a course |
| Learning Path | An ordered, goal-oriented plan for a learner |
| Learning Path Item | A recommended course, module, lesson, or other learning unit, with ordering and rationale |
| Lesson Progress | A learner's activity state for a lesson |
| Learning Session | A bounded period of learning activity, if needed for resume or daily workflow |

Do not introduce a separate Learning Session entity unless the product needs to preserve session-level behavior. The first version may record lesson progress and assessment activity without a detailed session model.

## 6. Mastery

Concept mastery is learner-specific and evidence-based.

A mastery record relates:
- One learner.
- One concept.
- Current mastery state.
- Supporting assessment or practical evidence.
- Last evaluation time.

Mastery is not the same as lesson progress. A learner may complete a lesson without mastering its concepts; a concept may also be reinforced by multiple lessons and assessments.

The initial mastery model should remain conservative. Define evidence thresholds and state transitions before showing a concept as MASTERED.

## 7. Relationship overview

- School 1 → many Disciplines.
- Discipline 1 → many Courses.
- Course 1 → many Modules.
- Module 1 → many ordered Lessons.
- Lesson 1 → many ordered Sections.
- Lesson many ↔ many Concepts.
- Concept may depend on other Concepts through Prerequisites.
- Course, Module, and Lesson may have Learning Objectives.
- Lessons and Concepts may reference Resources, Exercises, and Assessments.
- User 1 → 1 Developer Profile (initial assumption).
- User 1 → many Learning Goals.
- User 1 → many Enrollments.
- User 1 → many Learning Paths.
- Learning Path 1 → many ordered Learning Path Items.
- User + Lesson → Lesson Progress.
- User + Assessment → many Assessment Attempts.
- Assessment Attempt 1 → many Attempt Responses and one evaluation result.
- User + Concept → Concept Mastery record, supported by many pieces of evidence.

## 8. Initial implementation priority

### Required for the first usable learning flow
- User identity integration (using the chosen auth solution).
- Developer Profile.
- Learning Goal.
- Course, Module, Lesson, and Lesson Section.
- Learning Objective.
- Enrollment.
- Learning Path and Learning Path Item.
- Lesson Progress.

### Add when assessment is implemented
- Assessment and Assessment Question.
- Assessment Attempt and Attempt Response.
- Assessment Result.

### Add when mastery rules are defined
- Concept.
- Lesson-Concept relationship.
- Prerequisite.
- Competency Evidence.
- Concept Mastery.

### Defer unless a real workflow requires them
- Separate Learning Session persistence.
- General-purpose content versioning system.
- Complex resource taxonomy.
- Project evaluation entities.
- AI conversation and memory entities.
- Career intelligence and subscription entities.

## 9. Important modeling decisions to validate before Prisma schema

1. Whether curriculum units need publication and draft states in the first release.
2. Whether lesson content is stored as structured JSON, relational sections, or a deliberately small hybrid.
3. Which assessment question types are required for the first course.
4. How assessment scoring and feedback are represented.
5. What evidence is sufficient to transition a concept to MASTERED.
6. How curriculum edits affect learners already enrolled.
7. Whether learning paths are generated snapshots or dynamically recalculated plans.

Do not settle these by guessing. Resolve each when the corresponding user workflow is designed.

## 10. Schema readiness rule

Create the first Prisma schema only after the first vertical slice is specified:

- Create learner profile.
- Create or select a learning goal.
- Enroll in the first course.
- Display its modules and lessons.
- Persist lesson progress.

Start with the minimum entities required for that slice. Add assessment and mastery models in their own implementation steps.