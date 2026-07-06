import Link from "next/link";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { classes } from "@/lib/content";

export default function ClassesPage() {
  return (
    <main>
      <Section className="bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.06),_transparent_70%)]">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Choose a class</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Study paths designed for calm, consistent progress.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Each class page is built to reduce friction and help students move from discovery to revision as quickly as possible.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {classes.map((item) => (
              <article key={item.slug} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className={`h-2 rounded-full bg-gradient-to-r ${item.accent}`} />
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-950">{item.title}</h2>
                    <p className="mt-2 text-sm text-slate-500">{item.subtitle}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-sm ${item.available ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                    {item.available ? "Live" : "Coming soon"}
                  </span>
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-600">{item.description}</p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
                  <span>{item.chapterCount} chapters</span>
                  <span>Updated {item.updatedAt}</span>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {item.subjects.slice(0, 3).map((subject) => (
                      <span key={subject} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-600">
                        {subject}
                      </span>
                    ))}
                  </div>
                  <Link href={item.available ? `/classes/${item.slug}` : "/classes"} className="text-sm font-semibold text-slate-950">
                    View {item.available ? "class" : "soon"}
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
