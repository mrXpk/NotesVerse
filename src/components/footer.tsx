import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.8fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <p className="text-lg font-semibold tracking-tight">NotesVerse</p>
          <p className="max-w-xl text-sm leading-7 text-[var(--secondary)]">
            A free-ready study platform for NEB students. Supported by donations, a clean reading experience, and lightweight ads.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-[var(--secondary)]">
            <Link href="/privacy" className="hover:text-[var(--foreground)]">Privacy Policy</Link>
            <Link href="/donate" className="hover:text-[var(--foreground)]">Donate</Link>
            <Link href="/classes" className="hover:text-[var(--foreground)]">Classes</Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">Explore</p>
          <div className="flex flex-col gap-3 text-sm text-[var(--secondary)]">
            <Link href="/" className="hover:text-[var(--foreground)]">Home</Link>
            <Link href="/subjects" className="hover:text-[var(--foreground)]">Subjects</Link>
            <Link href="/notes" className="hover:text-[var(--foreground)]">Notes</Link>
            <Link href="/search" className="hover:text-[var(--foreground)]">Search</Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">Follow us</p>
          <div className="flex flex-col gap-3 text-sm text-[var(--secondary)]">
            <Link href="https://www.facebook.com" target="_blank" rel="noreferrer" className="hover:text-[var(--foreground)]">
              Facebook
            </Link>
            <Link href="https://www.instagram.com" target="_blank" rel="noreferrer" className="hover:text-[var(--foreground)]">
              Instagram
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
