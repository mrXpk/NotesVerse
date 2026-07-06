import { Container } from "@/components/container";
import { Section } from "@/components/section";

export default function AboutPage() {
  return (
    <main>
      <Section className="bg-slate-50">
        <Container className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">About NotesVerse</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Built to make studying feel calm, focused, and genuinely enjoyable.
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            NotesVerse is being shaped as a long-term educational platform for NEB students in Nepal. The first version focuses on premium notes reading, but the architecture is ready for flashcards, quizzes, AI tutoring, progress tracking, and much more.
          </p>
        </Container>
      </Section>
    </main>
  );
}
