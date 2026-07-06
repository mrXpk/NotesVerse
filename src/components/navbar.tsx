"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { classes } from "@/lib/content";

const links = [
  { href: "/", label: "Home" },
  { href: "/classes", label: "Classes" },
  { href: "/subjects", label: "Subjects" },
  { href: "/notes", label: "Notes" },
  { href: "/search", label: "Search" },
  { href: "/privacy", label: "Privacy" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)] backdrop-blur-xl shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#60A5FA] to-[#93C5FD] text-sm font-semibold text-white shadow-lg shadow-sky-200/50">
            NV
          </div>
          <div>
            <p className="text-base font-semibold tracking-tight text-[var(--foreground)]">NotesVerse</p>
            <p className="text-xs text-[var(--secondary)]">Study platform for NEB students</p>
          </div>
        </Link>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
          <nav className="flex flex-wrap items-center justify-end gap-4 text-sm font-medium text-[var(--foreground)]">
            {links.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition ${active ? "text-[var(--foreground)]" : "text-[var(--secondary)] hover:text-[var(--foreground)]"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/donate"
              className="rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
            >
              Donate
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto hidden max-w-7xl px-4 pb-4 lg:block lg:px-8">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-[var(--secondary)]">
          {classes.map((item) => (
            <Link
              key={item.slug}
              href={`/classes/${item.slug}`}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 transition hover:border-[var(--primary)] hover:text-[var(--foreground)]"
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
