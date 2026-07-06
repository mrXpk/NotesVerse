import Link from "next/link";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { Breadcrumb } from "@/components/breadcrumb";
import { getNoteBySlug, getSubjectBySlug } from "@/lib/content";
import { notFound } from "next/navigation";

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const subject = getSubjectBySlug(note.subjectSlug);

  return (
    <main>
      <Section className="bg-slate-50">
        <Container className="max-w-5xl">
          <Breadcrumb items={[{ label: "Classes", href: "/classes" }, { label: "Class 12", href: "/classes/class-12" }, { label: subject?.title ?? "Subject" }, { label: note.title }]} />

          <article className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10 lg:p-14">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{subject?.title}</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">{note.title}</h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">{note.description}</p>
              <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-500">
                <span>{note.readingTime}</span>
                <span>Updated {note.updatedAt}</span>
              </div>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[220px_1fr]">
              <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Table of contents</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  {note.content
                    .filter((block) => block.type === "heading")
                    .map((block, index) => (
                      <li key={`${block.title}-${index}`}>
                        <a href={`#${block.title?.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-slate-950">
                          {block.title}
                        </a>
                      </li>
                    ))}
                </ul>
              </aside>

              <div className="prose prose-slate max-w-none">
                {note.content.map((block, index) => {
                  if (block.type === "heading") {
                    return (
                      <h2 key={`${block.title}-${index}`} id={block.title?.toLowerCase().replace(/\s+/g, "-")} className="mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight text-slate-900">
                        {block.title}
                      </h2>
                    );
                  }

                  if (block.type === "list") {
                    return (
                      <ul key={`${index}`} className="mt-5 list-disc space-y-2 pl-6 text-base leading-8 text-slate-700">
                        {block.items?.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    );
                  }

                  if (block.type === "callout") {
                    const toneStyles =
                      block.tone === "warning"
                        ? "border-amber-200 bg-amber-50 text-amber-800"
                        : "border-emerald-200 bg-emerald-50 text-emerald-800";

                    return (
                      <div key={`${index}`} className={`mt-6 rounded-2xl border p-4 text-sm leading-7 ${toneStyles}`}>
                        {block.text}
                      </div>
                    );
                  }

                  return <p key={`${index}`} className="mt-6 text-base leading-8 text-slate-700">{block.text}</p>;
                })}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-8">
              <Link href="/notes" className="text-sm font-semibold text-slate-700 hover:text-slate-950">
                ← Browse all notes
              </Link>
              <div className="flex gap-3">
                <Link href="/search" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Share
                </Link>
                <Link href="/search" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Copy link
                </Link>
              </div>
            </div>
          </article>
        </Container>
      </Section>
    </main>
  );
}
