import Link from "next/link";

export default function CompanyProfile() {
  return (
    <div className="min-h-screen bg-black text-slate-100">
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-5 flex flex-wrap gap-2 text-sm text-indigo-300">
          <Link href="/" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Home</Link>
          <Link href="/trainee-profiles" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Trainees</Link>
          <Link href="/job-specs" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Jobs</Link>
          <Link href="/apply" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Apply</Link>
          <Link href="/external-links" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Links</Link>
        </nav>

        <section className="rounded-xl bg-slate-900 p-5 shadow-md">
          <p className="text-xs uppercase text-indigo-300">Company Profile</p>
          <h1 className="mt-2 text-3xl font-bold text-white">About Hot Beans Web</h1>
          <p className="mt-3 text-slate-300">Hot Beans Web is a mission-driven studio that builds modern websites and web apps for startups. We mentor trainees and junior developers, helping them launch into professional teams through real projects and career coaching.</p>
          <ul className="mt-3 list-disc pl-5 text-slate-200">
            <li>Focus: fast, accessible web experiences using React, Next.js, and Node.</li>
            <li>Team values: collaboration, continuous learning, quality code.</li>
            <li>Growth path: trainee {'->'} junior developer {'->'} full-stack contributor.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
