import Link from "next/link";
import {
  listAllDevices,
  getGlobalCorpusStats,
  getPublicDeviceSummary,
} from "@/lib/catalog";
import { Devices, Stats } from "@/components/Catalog";
import { meta, Schema, siteUrl } from "@/components/Seo";
export const revalidate = 300;
export const metadata = meta(
  "TV & phone debloat safety checker | grabb",
  "Check your exact model and firmware for ADB package conflicts, bootloop risks and verified rollback steps before disabling apps.",
  "/",
);
export default function Home() {
  const devices = listAllDevices(),
    s = getGlobalCorpusStats();
  const example = devices.find((d) => d.slug === "tcl-google-tv") ?? devices[0];
  const sample = example && getPublicDeviceSummary(example.slug);
  return (
    <div className="space-y-16">
      <Schema
        data={{
          "@type": "SoftwareApplication",
          name: "grabb",
          url: siteUrl,
          applicationCategory: "DeveloperApplication",
          description: metadata.description,
        }}
      />
      <section className="grid items-center gap-10 lg:grid-cols-[1.65fr_1fr]">
        <div>
          <div className="label">
            ADB safety checker &nbsp; / &nbsp; TV + Phone
          </div>
          <h1>
            Viral prompts brick TVs.{" "}
            <span className="text-emerald-300">
              Grabb checks your exact model and firmware first.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg">
            Find verified debloat procedures for TVs and phones. See where
            sources disagree, review rollback steps, and check live community
            reports of success, breakage and bricks.
          </p>
          <div className="actions">
            <Link className="btn primary" href="/sign-up">
              Get free API key
            </Link>
            <Link className="btn" href="/pricing">
              View pricing ($5/mo)
            </Link>
          </div>
        </div>
        {sample && (
          <Link
            href={"/devices/" + sample.device.slug}
            className="group overflow-hidden rounded-2xl border border-emerald-300/25 bg-zinc-950 shadow-2xl"
          >
            <div className="flex justify-between border-b border-white/10 bg-white/5 px-5 py-3 font-mono text-xs text-zinc-300">
              <span>GET /v1/search</span>
              <span className="text-emerald-300">● Catalog preview</span>
            </div>
            <div className="p-6">
              <div className="label">Device summary</div>
              <h2 className="mb-1">{sample.device.display_name}</h2>
              <p className="mb-6 font-mono text-sm">
                {sample.device.firmware_families[0]}
              </p>
              {[
                [
                  "Safe consensus",
                  sample.stats.settled_safe_packages,
                  "text-emerald-300",
                ],
                [
                  "Source conflicts",
                  sample.stats.conflict_flagged_packages,
                  "text-amber-300",
                ],
                [
                  "Never touch",
                  sample.stats.do_not_touch_packages,
                  "text-red-300",
                ],
              ].map(([name, num, color]) => (
                <div
                  key={name}
                  className={
                    "flex justify-between border-t border-white/10 py-3 font-mono text-sm " +
                    color
                  }
                >
                  <span>{name}</span>
                  <strong>{num}</strong>
                </div>
              ))}
              <div className="mt-4 text-sm font-semibold text-emerald-300 group-hover:underline">
                Inspect package risks →
              </div>
            </div>
          </Link>
        )}
      </section>
      <Stats
        items={[
          ["Devices", s.devices],
          ["Verified procedures", s.procedures],
          ["Consensus packages", s.consensus_packages],
          ["Flagged conflicts", s.unresolved_conflicts, "text-amber-300"],
          ["Never-touch packages", s.do_not_touch, "text-red-300"],
          ["Community reports", s.user_reports],
        ]}
      />
      <section>
        <h2>How it works</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            [
              "Match your device",
              "Check the exact model and installed firmware. Treat a closest match as unverified.",
            ],
            [
              "Check for conflicts",
              "Skip disputed packages and anything linked to bootloops or broken system features.",
            ],
            [
              "Disable and test",
              <>
                Use reversible <code>pm disable-user</code> steps with rollback
                ready. Test each change and report the outcome.
              </>,
            ],
          ].map(([title, body], i) => (
            <li className="card" key={i}>
              <div className="label">
                0{i + 1} {i < 2 ? "→" : "✓"}
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section id="devices">
        <h2>Top TV &amp; phone device pages</h2>
        <div className="grid gap-8 lg:grid-cols-2">
          {(["tv", "phone"] as const).map((c) => (
            <div key={c}>
              <h3 className="label">{c === "tv" ? "TVs" : "Phones"}</h3>
              <Devices items={devices.filter((d) => d.category === c)} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
