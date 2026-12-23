import Link from "next/link";
import type { DeviceRecord } from "@/lib/catalog";
export function Devices({
  items,
}: {
  items: Pick<DeviceRecord, "display_name" | "slug">[];
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {items.map((d) => (
        <Link
          key={d.slug}
          href={"/devices/" + d.slug}
          prefetch={false}
          className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-zinc-900/60 p-4 text-sm font-medium hover:border-emerald-400/50"
        >
          {d.display_name}
          <span aria-hidden className="text-emerald-300">
            ↗
          </span>
        </Link>
      ))}
    </div>
  );
}
export function Stats({ items }: { items: [string, number, string?][] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 sm:grid-cols-3 lg:grid-cols-6">
      {items.map(([label, value, color]) => (
        <div
          key={label}
          className="flex flex-col-reverse justify-end gap-1 bg-zinc-950 p-4"
        >
          <dt className="text-sm text-zinc-400">{label}</dt>
          <dd className={"font-mono text-2xl tracking-tight " + (color || "")}>
            {value.toLocaleString("en-US")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
