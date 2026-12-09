export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-24">
      <p className="text-sm font-semibold tracking-[0.18em] text-neutral-500 uppercase">
        Developer AI Academy
      </p>

      <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-neutral-950 sm:text-6xl">
        Learn deeply. Build real skills. Prove what you can do.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
        A focused learning journey for developers who want to grow their
        engineering capability, starting with AI engineering from the
        foundations.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-700">
          Learn
        </span>
        <span className="rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-700">
          Build
        </span>
        <span className="rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-700">
          Prove
        </span>
        <span className="rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-700">
          Advance
        </span>
      </div>
    </main>
  );
}
