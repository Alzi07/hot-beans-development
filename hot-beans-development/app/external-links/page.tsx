import Link from "next/link";

export default function ExternalLinksPage() {
  return (
    <div className="min-h-screen bg-black text-slate-100">
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-5 flex flex-wrap gap-2 text-sm text-indigo-300">
          <Link href="/" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Home</Link>
          <Link href="/company-profile" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Company</Link>
          <Link href="/trainee-profiles" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Trainees</Link>
          <Link href="/job-specs" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Jobs</Link>
          <Link href="/apply" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Apply</Link>
        </nav>

        <section className="rounded-xl bg-slate-900 p-5 shadow-md">
          <p className="text-xs uppercase text-violet-300">External Links</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Recommended learning resources</h1>
          <ul className="mt-3 list-disc pl-5 text-slate-200 space-y-2">
            <li><a className="text-indigo-300 underline" href="https://www.freecodecamp.org/" target="_blank" rel="noreferrer">freeCodeCamp: Responsive Web Design & JavaScript</a></li>
            <li><a className="text-indigo-300 underline" href="https://www.udemy.com/course/the-web-developer-bootcamp/" target="_blank" rel="noreferrer">Udemy: The Web Developer Bootcamp</a></li>
            <li><a className="text-indigo-300 underline" href="https://www.codecademy.com/learn/paths/full-stack-engineer-career-path" target="_blank" rel="noreferrer">Codecademy: Full-stack Engineer Path</a></li>
          </ul>
        </section>
      </main>
    </div>
  );
}
