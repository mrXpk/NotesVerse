import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-slate-50">
      <Container className="max-w-2xl py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          This page is still being built.
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          The content you are looking for will appear here as NotesVerse expands.
        </p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white">
          Go back home
        </Link>
      </Container>
    </main>
  );
}
