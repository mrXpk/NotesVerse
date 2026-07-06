import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { getAllNoteLinks } from "@/lib/content";

export default function SearchPage() {
  const noteLinks = getAllNoteLinks();

  return (
    <main>
      <Section className="bg-slate-50">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Search</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Search by class, subject, chapter, or keyword.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              The experience is ready for a full search engine later, while still feeling polished and useful in version one.
            </p>
          </div>

          <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <label className="text-sm font-semibold text-slate-700" htmlFor="search">
              Search notes
            </label>
            <input
              id="search"
              type="text"
              placeholder="Try physics, chemistry, or units"
              className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-base outline-none ring-0"
            />

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {noteLinks.map((note) => (
                <a key={note.slug} href={`/notes/${note.slug}`} className="rounded-2xl border border-slate-200 p-4 transition hover:border-slate-400 hover:bg-slate-50">
                  <p className="text-sm font-semibold text-slate-950">{note.title}</p>
                  <p className="mt-2 text-sm text-slate-500">{note.classSlug} • {note.subjectSlug}</p>
                </a>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
