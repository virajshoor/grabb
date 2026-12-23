import Link from "next/link";
import { meta, Breadcrumbs } from "@/components/Seo";
export const metadata = meta(
  "API pricing — Free and $5/month | grabb",
  "Search devices and check package risks free. Get firmware-specific ADB procedures, rollback commands and breakage forensics for $5/month.",
  "/pricing",
);
export default function Pricing() {
  return (
    <div className="mx-auto max-w-4xl">
      <Breadcrumbs items={[["Pricing", "/pricing"]]} />
      <div className="label">API pricing</div>
      <h1>Check risks for free.</h1>
      <p className="mt-4 text-lg">
        Upgrade for the complete procedure and rollback commands.
      </p>
      <div className="my-9 grid gap-5 md:grid-cols-2">
        {[
          [
            "Account and API key",
            "Device and firmware identification via /v1/search",
            "Conflict and never-touch safety summaries",
            "Unlimited outcome reporting via /v1/reports",
            "30 requests per minute",
          ],
          [
            "Everything in Free",
            "Full verified procedures via GET /v1/procedures/:id",
            "Disable lists for your exact firmware",
            "Reversible rollback commands",
            "Breakage forensics",
            "120 requests per minute",
          ],
        ].map((features, i) => (
          <section
            key={i}
            className={
              "card flex flex-col " + (i ? "border-emerald-400/60" : "")
            }
          >
            <h2>{i ? "Paid" : "Free"}</h2>
            <div className="text-5xl font-semibold tracking-tight">
              ${i ? 5 : 0}
              <span className="text-base font-normal tracking-normal text-zinc-400">
                {" "}
                / month
              </span>
            </div>
            <ul className="my-8 flex-1 space-y-4">
              {features.map((f) => (
                <li className="flex gap-3 text-zinc-200" key={f}>
                  <span aria-hidden className="text-emerald-300">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            {i ? (
              <a className="btn primary" href="mailto:viraj@grabb.io">
                Email to activate
              </a>
            ) : (
              <Link className="btn" href="/sign-up">
                Get free API key
              </Link>
            )}
          </section>
        ))}
      </div>
      <p className="notice">
        Paid access is $5/month. Email{" "}
        <a className="underline" href="mailto:viraj@grabb.io">
          viraj@grabb.io
        </a>{" "}
        with your account email to get access — paid access is currently
        activated manually over UPI while Stripe approval is pending.
      </p>
    </div>
  );
}
