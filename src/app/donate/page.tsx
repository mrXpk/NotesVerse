import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Section } from "@/components/section";

export default function DonatePage() {
  return (
    <main>
      <Section className="bg-[var(--surface)]">
        <Container className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">Support NotesVerse</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Help keep study notes accessible for every student.
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            Your support covers hosting, development, and the future ad experience so NotesVerse can stay free and easy to use.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--background)] p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-[var(--foreground)]">Why donate?</h2>
              <p className="mt-3 text-sm text-[var(--secondary)]">
                Donations help justify the ad-supported model and keep the platform focused on students first.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--background)] p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-[var(--foreground)]">What it supports</h2>
              <p className="mt-3 text-sm text-[var(--secondary)]">
                Funds are used for hosting, content improvements, faster site performance, and continued development of notes for Classes 9–12.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Button href="/">Back to home</Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
