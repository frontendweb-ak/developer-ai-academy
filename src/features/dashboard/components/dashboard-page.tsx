import Link from "next/link";

const overviewItems = [
  {
    label: "Learning path",
    value: "Not started",
    description: "Your recommended learning sequence will appear here.",
  },
  {
    label: "Current course",
    value: "Not enrolled",
    description: "Your active course and next lesson will appear here.",
  },
  {
    label: "Skill progress",
    value: "Not assessed",
    description: "Progress will be based on learning evidence, not estimates.",
  },
];

export function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#f7f8fa] text-neutral-950">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="text-sm font-bold tracking-tight text-neutral-950"
          >
            Developer AI Academy
          </Link>

          <span className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600">
            Learner workspace
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <section aria-labelledby="welcome-heading">
          <p className="text-sm font-semibold text-indigo-700">
            YOUR LEARNING OVERVIEW
          </p>
          <h1
            id="welcome-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Your next chapter starts here.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-600">
            Build engineering capability through a learning path shaped around
            your experience, goals, and demonstrated skills.
          </p>
        </section>

        <section
          aria-label="Learning overview"
          className="mt-8 grid gap-4 md:grid-cols-3"
        >
          {overviewItems.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm shadow-neutral-950/[0.02]"
            >
              <p className="text-sm font-medium text-neutral-500">
                {item.label}
              </p>
              <p className="mt-5 text-xl font-semibold tracking-tight">
                {item.value}
              </p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                {item.description}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,1fr)]">
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-neutral-500">
                  CONTINUE LEARNING
                </p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight">
                  Your learning path is waiting
                </h2>
              </div>
              <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
                Not started
              </span>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-600">
              Once you set your learning goal and complete a baseline
              assessment, we can recommend where to begin and what to learn
              next.
            </p>

            <div className="mt-7 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-5 py-6">
              <p className="text-sm font-semibold text-neutral-800">
                No active learning path yet
              </p>
              <p className="mt-1 text-sm leading-6 text-neutral-600">
                Your course, next lesson, and daily learning activity will
                appear here after setup.
              </p>
            </div>
          </article>

          <aside className="rounded-2xl border border-neutral-200 bg-white p-6">
            <p className="text-sm font-medium text-neutral-500">
              YOUR FIRST MILESTONE
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              Understand your starting point
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              A short developer profile and baseline assessment will help shape
              a realistic learning journey.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-neutral-700">
              <li className="flex gap-3">
                <span className="mt-0.5 text-indigo-700">01</span>
                Set your learning goal
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 text-indigo-700">02</span>
                Assess your current knowledge
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 text-indigo-700">03</span>
                Get your recommended path
              </li>
            </ul>
            <Link
              href="/onboarding"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-neutral-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              Set up developer profile
            </Link>
          </aside>
        </section>

        <p className="mt-8 text-center text-xs text-neutral-500">
          Learn deeply. Build real skills. Prove what you can do.
        </p>
      </div>
    </main>
  );
}
