import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import { getPublicDeviceSummary, listAllDevices } from "@/lib/catalog";
import { meta, Breadcrumbs, Schema } from "@/components/Seo";
import { Devices, Stats } from "@/components/Catalog";

export const revalidate = 3600;
export function generateStaticParams() {
  return listAllDevices().map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
const lookup = cache((slug: string) => {
  const summary = getPublicDeviceSummary(slug);
  if (!summary) notFound();
  const { device, procedures } = summary;
  return {
    ...summary,
    model: device.display_name,
    firmware:
      device.firmware_families[0] ||
      procedures[0]?.firmware_range ||
      "unspecified firmware",
    path: "/devices/" + device.slug,
  };
});
export async function generateMetadata({ params }: Props) {
  const { model, firmware, path, stats: s } = lookup((await params).slug);
  return meta(
    `Debloat ${model} (${firmware}) — Safe Packages & Conflict Checker | grabb`,
    `Is it safe to debloat ${model} on ${firmware}? Free summary of ${s.settled_safe_packages} safe packages to disable, ${s.conflict_flagged_packages} source conflicts, and ${s.do_not_touch_packages} never-touch bootloop risks.`,
    path,
  );
}
function Sources({ urls }: { urls: string[] }) {
  return (
    <div className="mt-2 flex flex-wrap gap-3 text-sm text-emerald-300">
      {urls
        .filter((url) => /^https?:\/\//i.test(url))
        .map((url, i) => (
          <a key={url} className="underline" href={url}>
            Source {i + 1} ↗
          </a>
        ))}
    </div>
  );
}
export default async function Device({ params }: Props) {
  const {
    model,
    firmware,
    path,
    device,
    stats: s,
    starter_safe_packages: safe,
    never_touch_highlights: avoid,
    conflict_highlights: conflicts,
    procedures,
    related_devices,
  } = lookup((await params).slug);
  const faq = [
    [
      `Is it safe to debloat ${model} on ${firmware}?`,
      `The catalog lists ${s.settled_safe_packages} packages with safe consensus and ${s.conflict_flagged_packages} unresolved conflicts. These counts include platform-wide records. Verify your exact firmware before making changes.`,
    ],
    [
      `Which ${model} packages should never be disabled?`,
      avoid.length
        ? `Leave these packages enabled: ${avoid.map((p) => p.package_id).join(", ")}. Disabling critical services can cause a bootloop.`
        : "No never-touch packages are recorded here. Missing evidence does not establish safety.",
    ],
    [
      `How do I undo disabled packages on ${model}?`,
      "Use the matching procedure’s rollback steps to re-enable the packages for the same user. Save those steps before making changes.",
    ],
    [
      `Why are packages flagged as conflicted on ${model}?`,
      "Sources disagree about whether disabling a package breaks functionality. Leave disputed packages enabled until the conflict is resolved.",
    ],
  ];
  return (
    <article className="space-y-12">
      <Breadcrumbs
        items={[
          ["Devices", "/#devices"],
          [model, path],
        ]}
      />
      <Schema
        data={{
          "@type": "FAQPage",
          mainEntity: faq.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          })),
        }}
      />
      <div>
        <nav className="label">
          <Link href="/">Home</Link> / <Link href="/#devices">Devices</Link> /{" "}
          {model}
        </nav>
        <h1>
          Debloat {model}{" "}
          <span className="text-emerald-300">on {firmware}</span>
        </h1>
        <p className="mt-5 max-w-3xl text-lg">
          Is it safe to debloat {model} on {firmware}? Before you remove ads or
          preinstalled apps on {model}, check which packages are safe to disable
          for your build. This summary combines model and platform records.
          Confirm the exact firmware match first.
        </p>
      </div>
      <div>
        <Stats
          items={[
            ["Safe consensus", s.settled_safe_packages, "text-emerald-300"],
            ["Caution", s.caution_packages],
            ["Source conflicts", s.conflict_flagged_packages, "text-amber-300"],
            ["Never touch", s.do_not_touch_packages, "text-red-300"],
            ["Procedures", s.verified_procedures],
            ["Reports", s.user_reports_total],
          ]}
        />
        <p className="mt-4 text-sm">
          Community outcomes · {s.user_worked_reports} worked ·{" "}
          {s.user_broke_reports} broke something · {s.user_bricked_reports}{" "}
          bricked
        </p>
      </div>
      <section>
        <h2>Starter packages with safe consensus</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {safe.map((p) => (
            <div className="card" key={p.package_id}>
              <code>{p.package_id}</code>
              <p className="mt-2 text-sm">
                Sources · {p.source_count} &nbsp; Successful reports ·{" "}
                {p.user_worked_count}
              </p>
            </div>
          ))}
        </div>
        {!safe.length && (
          <p>No starter packages have reached safe consensus.</p>
        )}
      </section>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section className="card">
          <h2 className="text-amber-300">Source conflicts</h2>
          {conflicts.map((p) => (
            <div className="border-t border-white/10 py-4" key={p.package_id}>
              <code className="text-amber-200">{p.package_id}</code>
              <p>{p.dominant_breaks_what}</p>
              <p className="text-sm">{p.resolution_reason}</p>
              <Sources urls={p.source_urls} />
            </div>
          ))}
          {!conflicts.length && <p>No unresolved conflicts recorded.</p>}
        </section>
        <section className="card">
          <h2 className="text-red-300">Never touch · Bootloop risks</h2>
          {avoid.map((p) => (
            <div className="border-t border-white/10 py-4" key={p.package_id}>
              <code className="text-red-200">{p.package_id}</code>
              <p>{p.dominant_breaks_what}</p>
              <p className="text-sm">
                Bootloop sources · {p.bootloop_source_count} &nbsp; Brick
                reports · {p.user_bricked_count}
              </p>
              <Sources urls={p.source_urls} />
            </div>
          ))}
          {!avoid.length && (
            <p>
              No never-touch packages recorded. Unlisted packages may still
              cause bootloops.
            </p>
          )}
        </section>
      </div>
      <section>
        <h2>Firmware coverage</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {procedures.map((p) => (
            <div className="card" key={p.id}>
              <span
                className={
                  "badge " +
                  (p.risk_level === "safe"
                    ? "text-emerald-300"
                    : p.risk_level === "do_not_touch" ||
                        p.risk_level === "risky"
                      ? "text-red-300"
                      : "text-amber-300")
                }
              >
                {p.risk_level.replaceAll("_", " ")}
              </span>
              <h3 className="mt-3">
                {p.device} · {p.firmware_range}
              </h3>
              <p>
                Procedure #{p.id} · {p.safe_package_count} packages ·{" "}
                {p.known_breakage_count} known issues
              </p>
            </div>
          ))}
        </div>
        {!procedures.length ? (
          <p>No matching procedures recorded.</p>
        ) : (
          <>
            <p className="mt-5">
              The paid API includes ordered disable lists, breakage details and
              rollback commands.
            </p>
            <div className="actions">
              <Link href="/dashboard" className="btn primary">
                Open dashboard
              </Link>
              <Link href="/pricing" className="btn">
                View pricing
              </Link>
            </div>
          </>
        )}
      </section>
      <section>
        <h2>Frequently asked questions</h2>
        {faq.map(([q, a]) => (
          <details key={q} className="border-t border-white/10 py-4">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-3">{a}</p>
          </details>
        ))}
      </section>
      <section>
        <h2>
          Related {device.brand} &amp;{" "}
          {device.category === "tv" ? "TV" : "Phone"} Devices
        </h2>
        <Devices items={related_devices} />
        <Link className="mt-4 inline-block text-emerald-300" href="/#devices">
          All devices →
        </Link>
      </section>
    </article>
  );
}
