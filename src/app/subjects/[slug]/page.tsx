import Link from "next/link";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { getSubjectBySlug } from "@/lib/content";
import { notFound } from "next/navigation";

export default async function SubjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = getSubjectBySlug(slug);

  if (!subject) {
    notFound();
  }

  return (
    <main>
      <Section className="bg-slate-50">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{subject.title}</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">{subject.title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{subject.description}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {subject.chapters.map((chapter) => (
              <article key={chapter.slug} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className={`h-2 rounded-full bg-gradient-to-r ${subject.accent}`} />
                <h2 className="mt-6 text-xl font-semibold text-slate-950">{chapter.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{chapter.description}</p>
                <p className="mt-4 text-sm text-slate-500">{chapter.excerpt}</p>
                <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                  <span>{chapter.readingTime}</span>
                  <Link href={`/notes/${chapter.slug}`} className="font-semibold text-slate-950">
                    Read chapter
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
