import Link from "next/link";

export default function ApplyPage() {
  return (
    <div className="min-h-screen bg-black text-slate-100">
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-5 flex flex-wrap gap-2 text-sm text-indigo-300">
          <Link href="/" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Home</Link>
          <Link href="/company-profile" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Company</Link>
          <Link href="/trainee-profiles" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Trainees</Link>
          <Link href="/job-specs" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Jobs</Link>
          <Link href="/external-links" className="rounded-md bg-slate-800 px-3 py-1 text-slate-200">Links</Link>
        </nav>

        <section className="rounded-xl bg-slate-900 p-5 shadow-md">
          <p className="text-xs uppercase text-cyan-300">Online Application Form</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Submit your interest</h1>
          <form className="mt-3 space-y-3 rounded-lg bg-slate-800 p-4 text-slate-200">
            <label className="block text-sm">Name
              <input className="mt-1 w-full rounded-md border border-slate-600 bg-slate-900 p-2 text-sm text-white outline-none focus:border-cyan-400" placeholder="Your full name" />
            </label>
            <label className="block text-sm">Email
              <input type="email" className="mt-1 w-full rounded-md border border-slate-600 bg-slate-900 p-2 text-sm text-white outline-none focus:border-cyan-400" placeholder="you@example.com" />
            </label>
            <label className="block text-sm">Message
              <textarea className="mt-1 w-full rounded-md border border-slate-600 bg-slate-900 p-2 text-sm text-white outline-none focus:border-cyan-400" rows={4} placeholder="Tell us about your training and goals" />
            </label>
            <button type="button" className="rounded-md bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-cyan-400">Send application</button>
          </form>
        </section>
      </main>
    </div>
  );
}
