import { Container } from "@/components/container";
import { Section } from "@/components/section";

export default function PrivacyPage() {
  return (
    <main>
      <Section className="bg-[var(--surface)]">
        <Container className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--secondary)]">Privacy Policy</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            NotesVerse privacy and data protection
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            NotesVerse is committed to protecting student privacy. We only collect the minimum information needed to deliver a fast, secure study experience.
          </p>

          <div className="mt-10 space-y-8 text-sm leading-7 text-[var(--secondary)]">
            <section>
              <h2 className="text-xl font-semibold text-[var(--foreground)]">What we collect</h2>
              <p className="mt-3">We do not store personal notes or sensitive data. Any optional sign-up or donation data is handled securely through trusted payment providers.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-[var(--foreground)]">Cookies and analytics</h2>
              <p className="mt-3">We may use minimal analytics to understand performance and improve the study experience. Cookies are used only to support basic navigation and theme preferences.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-[var(--foreground)]">Ads and donations</h2>
              <p className="mt-3">Ads will be displayed thoughtfully so they do not interrupt learning. Donations are optional and help keep NotesVerse free for students.</p>
            </section>
          </div>
        </Container>
      </Section>
    </main>
  );
}
