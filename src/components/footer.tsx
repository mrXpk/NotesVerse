import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-lg font-semibold tracking-tight text-slate-950">NotesVerse</p>
          <p className="mt-2 max-w-xl text-sm text-slate-600">
            A modern study platform built for calm reading, strong retention, and long-term growth.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-slate-600">
          <Link href="/about" className="hover:text-slate-950">About</Link>
          <Link href="/search" className="hover:text-slate-950">Search</Link>
          <Link href="/classes" className="hover:text-slate-950">Classes</Link>
        </div>
      </div>
    </footer>
  );
}
