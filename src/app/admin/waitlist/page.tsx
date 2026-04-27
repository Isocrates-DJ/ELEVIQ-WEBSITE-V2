import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";
import { readRecords } from "@/lib/storage";

export const dynamic = "force-dynamic";

type WaitlistRecord = {
  name: string;
  email: string;
  company: string | null;
  focus: string | null;
  createdAt: string;
};

function authorized(token: string | undefined) {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return false;
  return typeof token === "string" && token === expected;
}

export default async function WaitlistAdminPage({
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

  const records = (await readRecords<WaitlistRecord>("waitlist")).reverse();

  return (
    <Section size="hero">
      <Container size="wide">
        <Eyebrow>Admin · Waitlist</Eyebrow>
        <div className="mt-6 flex items-end justify-between gap-6">
          <h1 className="text-4xl font-medium tracking-tighter">
            <span className="tabular">{records.length}</span>{" "}
            <span className="text-fg-muted">signups</span>
          </h1>
          <p className="text-sm text-fg-muted">
            Latest first · stored at <code className="font-mono">data/waitlist.jsonl</code>
          </p>
        </div>

        {records.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border bg-bg-elevated p-12 text-center">
            <p className="text-fg-secondary">
              No signups yet. The first one will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-10 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[720px] border-collapse text-sm">
              <thead className="bg-bg-elevated text-left text-xs uppercase tracking-[0.18em] text-fg-muted">
                <tr>
                  <th className="px-4 py-3 font-mono font-normal">Date</th>
                  <th className="px-4 py-3 font-mono font-normal">Name</th>
                  <th className="px-4 py-3 font-mono font-normal">Email</th>
                  <th className="px-4 py-3 font-mono font-normal">Company</th>
                  <th className="px-4 py-3 font-mono font-normal">Focus</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r, i) => (
                  <tr
                    key={`${r.email}-${r.createdAt}`}
                    className={
                      i % 2 === 0
                        ? "bg-bg"
                        : "bg-bg-elevated/40"
                    }
                  >
                    <td className="tabular border-t border-border px-4 py-3 font-mono text-xs text-fg-muted">
                      {new Date(r.createdAt).toISOString().slice(0, 16).replace("T", " ")}
                    </td>
                    <td className="border-t border-border px-4 py-3 text-fg">{r.name}</td>
                    <td className="border-t border-border px-4 py-3 text-fg-secondary">
                      <a
                        href={`mailto:${r.email}`}
                        className="hover:text-accent"
                      >
                        {r.email}
                      </a>
                    </td>
                    <td className="border-t border-border px-4 py-3 text-fg-secondary">
                      {r.company || "—"}
                    </td>
                    <td className="border-t border-border px-4 py-3 text-fg-secondary">
                      {r.focus || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Container>
    </Section>
  );
}
