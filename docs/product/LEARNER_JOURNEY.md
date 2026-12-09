# First Learner Journey

## Purpose

Define the smallest end-to-end experience the MVP must support. This describes learner behavior and product rules; it is not a UI specification.

## Primary journey

### 1. Welcome and account

The learner arrives, understands the product promise, and creates an account.

Required outcome:
- A learner identity exists.
- The learner can securely return to their account.

Do not collect detailed profile information before explaining why it is needed.

### 2. Developer profile

Collect only information that helps establish a useful starting point:

- Current role or developer level.
- Years or range of professional experience (optional signal, not a skill score).
- Main technologies and areas of experience.
- Self-reported confidence in relevant topics.
- Available learning time and preferred pace.

Rules:
- Allow the learner to skip nonessential fields.
- Treat self-reported skills as estimates, not verified mastery.
- Let the learner update their profile later.

### 3. Learning objective

The learner chooses a concrete goal, initially such as:

- Learn AI engineering from the foundations.
- Strengthen an existing engineering discipline.
- Prepare for a new technical role.

For the first launch, focus the available catalog and onboarding on the AI engineering path. Keep the goal model extensible rather than hard-coding one goal into the application.

Capture available time so the path can be paced realistically. Do not promise a completion date unless the workload and assumptions are explicit.

### 4. Baseline assessment

The learner completes a short assessment aligned with the selected goal.

Assessment may combine:
- Self-assessed familiarity.
- Objective knowledge questions.
- Short explanations or practical questions when appropriate.

Rules:
- Explain why the assessment is being taken.
- Save progress so the learner can resume.
- Preserve submitted answers and attempt outcomes.
- Do not equate confidence or years of experience with demonstrated knowledge.
- Make it clear when a result is preliminary.

### 5. Learning path proposal

The platform proposes an ordered path based on:
- Selected learning objective.
- Assessment evidence.
- Course and concept prerequisites.
- Available learning time.

Each recommendation should show a concise reason, for example:
- Required foundation for a later concept.
- Assessment identified a knowledge gap.
- Included because it directly supports the selected goal.

The learner can review the path and start it. In the MVP, avoid complex drag-and-drop customization. A simple ability to accept the path and revisit the goal is enough.

### 6. Daily learning session

The learner sees a clear next action:
- Continue the current lesson.
- Complete a pending exercise.
- Take an assessment.
- Review a concept that needs reinforcement.

A session should be manageable within the learner's available time. Do not create an elaborate scheduling engine in the first release.

### 7. Study a lesson

A lesson presents:
- What the learner should be able to do.
- Prerequisites, where relevant.
- Explanation and examples.
- Deeper technical detail when needed.
- A practical exercise or reflection.
- References for further study.

Lesson sections are content-driven. Do not force every lesson into an identical long template.

The learner can:
- Navigate lesson content.
- Mark the lesson activity complete.
- Save/resume progress.
- Attempt attached exercises and assessments.

Marking a lesson complete records activity only. It does not automatically mark its concepts as mastered.

### 8. Practice and assessment

The learner completes the available exercise or assessment.

The system records:
- Which assessment was attempted.
- The submitted answers or response data required for review.
- Score or evaluation result.
- Feedback.
- Attempt timestamp and status.

The learner sees what was correct, what needs work, and what to do next. Preserve attempt history so progress can be understood over time.

### 9. Progress and next action

The learner's progress view distinguishes:
- Learning activity completed.
- Assessments attempted and outcomes.
- Concepts with evidence of understanding.
- Concepts needing more practice.
- The next recommended action.

The platform should never show a misleading single percentage as if it represents total engineering capability.

## Core states

### Enrollment
- ACTIVE
- COMPLETED
- PAUSED

### Learning path
- DRAFT
- ACTIVE
- COMPLETED
- ARCHIVED

### Lesson activity
- NOT_STARTED
- IN_PROGRESS
- COMPLETED

### Assessment attempt
- IN_PROGRESS
- SUBMITTED
- EVALUATED

### Concept mastery
Use the product's learning vocabulary:
- NOT_STARTED
- INTRODUCED
- LEARNING
- PRACTICING
- ASSESSED
- MASTERED
- NEEDS_REINFORCEMENT

These are distinct concepts. Do not reuse one status field to represent enrollment, lesson activity, assessment, and mastery.

## Important behavior rules

1. A learner may have more than one learning goal over time.
2. A learner may have multiple course enrollments, but the MVP can focus its UI on one active path.
3. Lesson completion must not imply concept mastery.
4. Assessment attempts are historical records; a new attempt must not erase an earlier one.
5. Learning-path recommendations must have an explainable reason.
6. Changing a goal should not silently erase completed work.
7. A learner must be able to leave and resume onboarding or a lesson.
8. Missing optional profile data must not block the learner from starting.
9. A failed assessment should lead to useful feedback or reinforcement, not a dead end.
10. Course content changes should not silently rewrite a learner's historical assessment result.

## MVP journey acceptance test

A new learner can create an account, complete a basic profile, select the initial AI engineering goal, complete a baseline assessment, receive an explainable learning path, start a course, study and resume a lesson, submit an assessment, and view progress with a meaningful next action.

This is the first end-to-end journey to build and test.