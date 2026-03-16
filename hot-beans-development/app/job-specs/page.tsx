import Link from "next/link";

export default function JobSpecs() {
  return (
    <div className="min-h-screen bg-black text-slate-100">
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-5 flex flex-wrap gap-2 text-sm text-indigo-300">
          <Link href="/" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Home</Link>
          <Link href="/company-profile" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Company</Link>
          <Link href="/trainee-profiles" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Trainees</Link>
          <Link href="/apply" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Apply</Link>
          <Link href="/external-links" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Links</Link>
        </nav>

        <section className="rounded-xl bg-slate-900 p-5 shadow-md">
          <p className="text-xs uppercase text-amber-300">Job Specifications</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Open roles & qualifications</h1>
          <div className="mt-3 space-y-3 text-slate-200">
            <div className="rounded-lg bg-slate-800 p-3">
              <h2 className="font-semibold text-indigo-300">Junior Frontend Developer</h2>
              <ul className="mt-1 list-disc pl-5">
                <li>HTML, CSS, JavaScript, React experience</li>
                <li>Next.js or modern frontend framework preferred</li>
                <li>Certificate from web bootcamp or university course</li>
              </ul>
            </div>
            <div className="rounded-lg bg-slate-800 p-3">
              <h2 className="font-semibold text-indigo-300">Trainee Full-stack Developer</h2>
              <ul className="mt-1 list-disc pl-5">
                <li>TypeScript, Node.js, REST APIs, data modeling</li>
                <li>Git workflow + collaboration</li>
                <li>Portfolio project or certification required</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
