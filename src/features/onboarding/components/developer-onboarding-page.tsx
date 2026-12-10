"use client";

import { useState, type FormEvent } from "react";

const skillOptions = [
  "Frontend development",
  "Backend development",
  "Mobile development",
  "Databases",
  "Cloud and DevOps",
  "System design",
  "Machine learning",
  "AI application development",
];

const goals = [
  "Transition into AI engineering",
  "Become stronger at software architecture",
  "Prepare for a senior engineering role",
  "Build and launch a product",
  "Explore a new engineering discipline",
];

export function DeveloperOnboardingPage() {
  const [experience, setExperience] = useState("");
  const [role, setRole] = useState("");
  const [goal, setGoal] = useState("");
  const [hours, setHours] = useState("5");
  const [skills, setSkills] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  function toggleSkill(skill: string) {
    setSkills((current) =>
      current.includes(skill)
        ? current.filter((item) => item !== skill)
        : [...current, skill],
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#f7f8fa] px-5 py-10 text-neutral-950 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <a
            href="/dashboard"
            className="text-sm font-semibold text-neutral-600 hover:text-neutral-950"
          >
            ← Back to dashboard
          </a>
          <p className="mt-8 text-sm font-semibold tracking-wide text-indigo-700">
            DEVELOPER PROFILE · STEP 1 OF 2
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Let’s understand your engineering background.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-600">
            Tell us where you are today and what you want to achieve. We’ll use
            this context to shape a learning journey that respects your
            existing experience.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm shadow-neutral-950/[0.02] sm:p-8"
        >
          <section>
            <label
              htmlFor="role"
              className="block text-sm font-semibold text-neutral-900"
            >
              What best describes your current role?
            </label>
            <input
              id="role"
              name="role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder="e.g. Frontend engineer, full-stack developer"
              required
              className="mt-2 min-h-11 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </section>

          <section>
            <label
              htmlFor="experience"
              className="block text-sm font-semibold text-neutral-900"
            >
              How many years have you worked in software development?
            </label>
            <select
              id="experience"
              name="experience"
              value={experience}
              onChange={(event) => setExperience(event.target.value)}
              required
              className="mt-2 min-h-11 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="">Select your experience</option>
              <option value="0-1">Less than 1 year</option>
              <option value="1-3">1–3 years</option>
              <option value="3-5">3–5 years</option>
              <option value="5-8">5–8 years</option>
              <option value="8-12">8–12 years</option>
              <option value="12+">More than 12 years</option>
            </select>
          </section>

          <fieldset>
            <legend className="text-sm font-semibold text-neutral-900">
              Which areas have you worked with?
            </legend>
            <p className="mt-1 text-sm text-neutral-500">
              Select all that apply.
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {skillOptions.map((skill) => {
                const selected = skills.includes(skill);

                return (
                  <label
                    key={skill}
                    className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition ${
                      selected
                        ? "border-indigo-300 bg-indigo-50 text-indigo-950"
                        : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleSkill(skill)}
                      className="size-4 accent-indigo-700"
                    />
                    {skill}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <section>
            <label
              htmlFor="goal"
              className="block text-sm font-semibold text-neutral-900"
            >
              What is your primary learning goal?
            </label>
            <select
              id="goal"
              name="goal"
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              required
              className="mt-2 min-h-11 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="">Choose your goal</option>
              {goals.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </section>

          <section>
            <label
              htmlFor="hours"
              className="block text-sm font-semibold text-neutral-900"
            >
              How much time can you dedicate each week?
            </label>
            <select
              id="hours"
              name="hours"
              value={hours}
              onChange={(event) => setHours(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="2">1–2 hours</option>
              <option value="5">3–5 hours</option>
              <option value="8">6–8 hours</option>
              <option value="12">9–12 hours</option>
              <option value="15">More than 12 hours</option>
            </select>
          </section>

          <div className="border-t border-neutral-100 pt-5">
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 sm:w-auto"
            >
              Review my profile
            </button>
          </div>
        </form>

        {submitted ? (
          <section
            aria-live="polite"
            className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50 p-5 sm:p-6"
          >
            <h2 className="text-lg font-semibold">Profile details captured</h2>
            <p className="mt-2 text-sm leading-6 text-neutral-700">
              This is a local preview of your answers. They are not saved to an
              account yet. Persistence and the baseline assessment will be
              connected in a later implementation step.
            </p>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-neutral-500">Current role</dt>
                <dd className="mt-1 font-medium">{role}</dd>
              </div>
              <div>
                <dt className="text-neutral-500">Experience</dt>
                <dd className="mt-1 font-medium">{experience} years band</dd>
              </div>
              <div>
                <dt className="text-neutral-500">Learning goal</dt>
                <dd className="mt-1 font-medium">{goal}</dd>
              </div>
              <div>
                <dt className="text-neutral-500">Weekly availability</dt>
                <dd className="mt-1 font-medium">{hours} hours</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-neutral-500">Areas of experience</dt>
                <dd className="mt-1 font-medium">
                  {skills.length > 0 ? skills.join(", ") : "Not selected"}
                </dd>
              </div>
            </dl>
          </section>
        ) : null}

        <p className="mt-5 text-center text-xs leading-5 text-neutral-500">
          Your profile is used to personalize learning—not to rank developers.
        </p>
      </div>
    </main>
  );
}
