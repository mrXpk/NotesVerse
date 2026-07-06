import Link from "next/link";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { classes } from "@/lib/content";

const features = [
  "Clean, document-first reading",
  "Class 9–12 study pathways",
  "Fast search-friendly pages",
  "Minimal distraction layout",
];

const stats = [
  { value: "4", label: "Core classes" },
  { value: "8+", label: "Subjects ready" },
  { value: "100%", label: "Mobile-friendly UX" },
];

const faqItems = [
  {
    question: "Can I switch between classes easily?",
    answer: "Yes. The landing page and navbar now include direct access to Class 9, Class 10, Class 11, and Class 12.",
  },
  {
    question: "Will NotesVerse support donations and ads?",
    answer: "Yes. The site is designed to support donations and light ad placement without hurting the study experience.",
  },
  {
    question: "Is the platform built with SEO in mind?",
    answer: "Absolutely. Content structure, headings, and page navigation are optimized for search visibility.",
  },
];

const reviews = [
  {
    name: "Aarav",
    role: "Class 12 student",
    quote: "The notes feel calm and easy to scan. I can finally revise without feeling overwhelmed.",
  },
  {
    name: "Priya",
    role: "Class 11 learner",
    quote: "The class cards helped me jump straight to the right subject. The layout is clean and fast.",
  },
  {
    name: "Sanjay",
    role: "NEB aspirant",
    quote: "This feels more like a study system than a website. I love the crisp design and subject preview.",
  },
];

const subjectColors = [
  { label: "English", color: "bg-[#2563EB]" },
  { label: "Nepali", color: "bg-[#8B5CF6]" },
  { label: "Physics", color: "bg-[#06B6D4]" },
  { label: "Chemistry", color: "bg-[#10B981]" },
  { label: "Mathematics", color: "bg-[#F97316]" },
  { label: "Biology", color: "bg-[#22C55E]" },
  { label: "Computer", color: "bg-[#6366F1]" },
];

export default function Home() {
  return (
    <main>
      <Section className="bg-[linear-gradient(135deg,_#fffbeb_0%,_#eef2ff_45%,_#f8fafc_100%)]">
        <Container>
          <div className="grid gap-10 xl:grid-cols-[1fr_0.95fr]">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--primary)]">NotesVerse for NEB students</p>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight text-[var(--foreground)] sm:text-6xl">
                Class notes that feel polished, easy to navigate, and study-ready.
              </h1>
              <p className="mt-6 text-lg leading-8 text-[var(--secondary)]">
                Jump directly into Class 9, 10, 11, or 12 notes, then open subjects, chapters, and exercises in one smooth study flow.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/classes">View classes</Button>
                <Button href="/about" variant="secondary">Why NotesVerse?</Button>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {classes.map((item) => (
              <Link
                key={item.slug}
                href={`/classes/${item.slug}`}
                className="group rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-[var(--primary)] hover:shadow-md"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#60A5FA] to-[#93C5FD] text-sm font-bold text-white">
                  {item.title.replace("Class ", "")}
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">{item.title} Notes</p>
                <h2 className="mt-3 text-xl font-semibold text-[var(--foreground)]">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Open the subjects for this class and start studying immediately.</p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">Subject colors</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                  Recognize every subject at a glance.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {subjectColors.map((subject) => (
                  <span key={subject.label} className={`${subject.color} inline-flex rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm`}>
                    {subject.label}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-6 text-sm leading-7 text-[var(--muted)]">
              A bright subject color system helps students associate notes with English, Nepali, Physics, Chemistry, Mathematics, Biology, and Computer Science.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-[var(--surface)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">Why NotesVerse</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Built for long study sessions and strong search performance.
              </h2>
              <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
                The platform is designed with clean hierarchy, fast navigation, and SEO-friendly content structure to help students find notes quickly.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <div key={feature} className={`rounded-3xl border border-[var(--border)] bg-[var(--background)] p-6 shadow-sm ${index === 0 ? "border-[#2563EB]/20" : index === 1 ? "border-[#10B981]/20" : index === 2 ? "border-[#f97316]/20" : "border-[#ec4899]/20"}`}>
                  <p className="text-base font-semibold text-[var(--foreground)]">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">Student reviews</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Early feedback from learners.
              </h2>
            </div>
            <Button href="/about" variant="secondary">Learn more</Button>
          </div>
          <div className="mt-10 flex gap-5 overflow-x-auto pb-3 pl-2">
            {reviews.map((review) => (
              <article key={review.name} className="min-w-[280px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
                <p className="text-lg leading-8 text-[var(--foreground)]">“{review.quote}”</p>
                <div className="mt-6">
                  <p className="font-semibold text-[var(--foreground)]">{review.name}</p>
                  <p className="text-sm text-[var(--secondary)]">{review.role}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-[var(--surface)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">Support NotesVerse</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Help keep this platform free and ad-friendly.
              </h2>
              <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
                Donations support hosting and development, while thoughtful ad placement keeps the experience clean and useful.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/donate">Donate now</Button>
                <Button href="/privacy" variant="secondary">Privacy policy</Button>
              </div>
            </div>
            <div className="grid gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-[var(--border)] bg-[var(--background)] p-6 shadow-sm">
                  <p className="text-4xl font-semibold text-[var(--foreground)]">{stat.value}</p>
                  <p className="mt-2 text-sm text-[var(--secondary)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-[var(--surface)]">
        <Container className="max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Answers to the questions students ask most.
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {faqItems.map((faq) => (
              <details key={faq.question} className="rounded-3xl border border-[var(--border)] bg-[var(--background)] p-5 shadow-sm">
                <summary className="cursor-pointer text-base font-semibold text-[var(--foreground)]">{faq.question}</summary>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
