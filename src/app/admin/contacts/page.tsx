import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";
import { readRecords } from "@/lib/storage";

export const dynamic = "force-dynamic";

type ContactRecord = {
  name: string;
  email: string;
  company: string | null;
  role: string | null;
  topic: string;
  preferredTime: string | null;
  message: string;
  createdAt: string;
};

function authorized(token: string | undefined) {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return false;
  return typeof token === "string" && token === expected;
}

export default async function ContactsAdminPage({
  searchParams,
}: {
  searchParams: { token?: string };
}) {
  if (!authorized(searchParams.token)) {
    return (
      <Section size="hero">
        <Container size="prose">
          <Eyebrow>Restricted</Eyebrow>
          <h1 className="mt-6 text-3xl font-medium tracking-tighter">
            Token required.
          </h1>
          <p className="mt-4 text-fg-secondary">
            Append <code className="font-mono text-fg">?token=...</code> to the
            URL using the value of <code className="font-mono text-fg">ADMIN_TOKEN</code>{" "}
            from your environment.
          </p>
        </Container>
      </Section>
    );
  }

  const records = (await readRecords<ContactRecord>("contacts")).reverse();

  return (
    <Section size="hero">
      <Container size="wide">
        <Eyebrow>Admin · Contacts</Eyebrow>
        <div className="mt-6 flex items-end justify-between gap-6">
          <h1 className="text-4xl font-medium tracking-tighter">
            <span className="tabular">{records.length}</span>{" "}
            <span className="text-fg-muted">messages</span>
          </h1>
          <p className="text-sm text-fg-muted">
            Latest first · stored at <code className="font-mono">data/contacts.jsonl</code>
          </p>
        </div>

        {records.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border bg-bg-elevated p-12 text-center">
            <p className="text-fg-secondary">No messages yet.</p>
          </div>
        ) : (
          <ul className="mt-10 grid gap-4">
            {records.map((r) => (
              <li
                key={`${r.email}-${r.createdAt}`}
                className="rounded-lg border border-border bg-bg-elevated p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="text-lg font-medium tracking-tight text-fg">
                      {r.name}
                    </h2>
                    {r.role && (
                      <span className="text-sm text-fg-muted">{r.role}</span>
                    )}
                    {r.company && (
                      <span className="text-sm text-fg-muted">
                        · {r.company}
                      </span>
                    )}
                  </div>
                  <span className="tabular font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                    {new Date(r.createdAt).toISOString().slice(0, 16).replace("T", " ")}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <a
                    href={`mailto:${r.email}`}
                    className="text-fg-secondary hover:text-accent"
                  >
                    {r.email}
                  </a>
                  <span className="rounded-md bg-bg px-2 py-0.5 font-mono text-xs text-fg-muted">
                    {r.topic}
                  </span>
                  {r.preferredTime && (
                    <span className="text-fg-muted">
                      Suggests: <span className="text-fg-secondary">{r.preferredTime}</span>
                    </span>
                  )}
                </div>
                <p className="mt-4 whitespace-pre-wrap text-pretty text-sm text-fg-secondary">
                  {r.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}
