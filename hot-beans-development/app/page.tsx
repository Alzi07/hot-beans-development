import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-slate-100">
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-700 to-fuchsia-600 p-6 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-indigo-200">Hot Beans Web</p>
              <h1 className="mt-1 text-3xl font-bold md:text-4xl">Hot Beans</h1>
              <p className="mt-1 max-w-2xl text-slate-100/90">Recruitment hub for junior web developers and graduates.</p>
            </div>
            <Link href="/company-profile" className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-indigo-700">Start Application</Link>
          </div>
        </header>

        <section className="mb-6 rounded-xl bg-slate-900/80 p-5">
          <h2 className="text-xl font-semibold text-white">Explore sections</h2>
          <p className="mt-1 text-slate-300">Choose the section you want to view.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link className="rounded-lg bg-slate-800 p-3 text-left" href="/company-profile"><p className="text-indigo-300 font-semibold">Company Profile</p><p className="text-slate-300 text-sm">About Hot Beans and mission.</p></Link>
            <Link className="rounded-lg bg-slate-800 p-3 text-left" href="/trainee-profiles"><p className="text-green-300 font-semibold">Trainee Profiles</p><p className="text-slate-300 text-sm">Day-in-life stories.</p></Link>
            <Link className="rounded-lg bg-slate-800 p-3 text-left" href="/job-specs"><p className="text-amber-300 font-semibold">Job Specs</p><p className="text-slate-300 text-sm">Open roles and requirements.</p></Link>
            <Link className="rounded-lg bg-slate-800 p-3 text-left" href="/apply"><p className="text-cyan-300 font-semibold">Apply</p><p className="text-slate-300 text-sm">Submit your application form.</p></Link>
            <Link className="rounded-lg bg-slate-800 p-3 text-left sm:col-span-2" href="/external-links"><p className="text-violet-300 font-semibold">External Learning Links</p><p className="text-slate-300 text-sm">Courses to improve your skills.</p></Link>
          </div>
        </section>

        <footer className="rounded-xl bg-slate-900/70 p-4 text-center text-slate-300">
          <p className="text-sm">Hot Beans Web • Recruitment site</p>
        </footer>
      </main>
    </div>
  );
}
