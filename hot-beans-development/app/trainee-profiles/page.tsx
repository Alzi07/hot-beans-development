import Link from "next/link";

export default function TraineeProfiles() {
  return (
    <div className="min-h-screen bg-black text-slate-100">
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-5 flex flex-wrap gap-2 text-sm text-indigo-300">
          <Link href="/" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Home</Link>
          <Link href="/company-profile" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Company</Link>
          <Link href="/job-specs" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Jobs</Link>
          <Link href="/apply" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Apply</Link>
          <Link href="/external-links" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Links</Link>
        </nav>

        <section className="rounded-xl bg-slate-900 p-5 shadow-md">
          <p className="text-xs uppercase text-emerald-300">Trainee Profiles</p>
          <h1 className="mt-2 text-3xl font-bold text-white">A day in the life</h1>
          <div className="mt-3 space-y-3 text-slate-200">
            <article className="rounded-lg bg-slate-800 p-3">
              <h2 className="font-semibold text-indigo-300">Sana — Frontend trainee</h2>
              <p className="mt-1">Daily tasks include UI pair programming, building reusable components, and deploying a portfolio site with Next.js.</p>
            </article>
            <article className="rounded-lg bg-slate-800 p-3">
              <h2 className="font-semibold text-indigo-300">Daniel — Full-stack trainee</h2>
              <p className="mt-1">Works on API design, debugging backend logic, and writing tests, while collaborating with product and design teams.</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
