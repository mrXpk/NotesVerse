import Link from "next/link";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { subjects } from "@/lib/content";

export default function SubjectsPage() {
  return (
    <main>
      <Section className="bg-slate-50">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Browse subjects</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Pick the subject that needs your attention today.
            </h1>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {subjects.map((subject) => (
              <article key={subject.slug} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className={`h-2 rounded-full bg-gradient-to-r ${subject.accent}`} />
                <h2 className="mt-6 text-2xl font-semibold text-slate-950">{subject.title}</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">{subject.description}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm text-slate-500">{subject.chapters.length} chapters</span>
                  <Link href={`/subjects/${subject.slug}`} className="text-sm font-semibold text-slate-950">
                    Open subject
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
