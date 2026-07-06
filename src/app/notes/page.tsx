import Link from "next/link";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { notes } from "@/lib/content";

export default function NotesPage() {
  return (
    <main>
      <Section className="bg-slate-50">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Reading experience</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Read the highest-quality notes without distraction.
            </h1>
          </div>

          <div className="mt-10 grid gap-6">
            {notes.map((note) => (
              <article key={note.slug} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-950">{note.title}</h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{note.description}</p>
                  </div>
                  <div className="text-sm text-slate-500">
                    <p>{note.readingTime}</p>
                    <p>Updated {note.updatedAt}</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm text-slate-500">Class 12 • {note.subjectSlug}</span>
                  <Link href={`/notes/${note.slug}`} className="text-sm font-semibold text-slate-950">
                    Open note
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
