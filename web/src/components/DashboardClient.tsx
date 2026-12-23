"use client";
import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { ApiKeyRecord } from "@/lib/api-auth";
import { buildAgentSetupPrompt } from "@/lib/prompts";

export type KeyRow = Omit<ApiKeyRecord, "user_id">;
type Props = {
  initialKeys: KeyRow[];
  user: { email: string; is_paid: boolean; paid_since: string | null };
  siteUrl: string;
};
function Copy({ value, label }: { value: string; label: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied");
    } catch {
      setMessage("Select and copy the text manually.");
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn" onClick={copy}>
        {label}
      </button>
      <span role="status" className="text-sm">
        {message}
      </span>
    </div>
  );
}
export default function DashboardClient({ initialKeys, user, siteUrl }: Props) {
  const [secret, setSecret] = useState<{ id: number; api_key: string } | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [refreshing, startTransition] = useTransition();
  const [error, setError] = useState("");
  const router = useRouter();
  const pending = busy || refreshing;
  const prompt = secret ? buildAgentSetupPrompt(secret.api_key, siteUrl) : "";
  async function mutate(id?: number, form?: HTMLFormElement) {
    if (pending) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(
        id ? "/api/keys/" + id : "/api/keys",
        id
          ? { method: "DELETE" }
          : {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name:
                  String(new FormData(form).get("name") || "").trim() ||
                  undefined,
              }),
            },
      );
      const data = await response.json();
      if (!response.ok) {
        setError(
          data.message ||
            "Could not update API keys. Refresh and check your session.",
        );
        return;
      }
      if (id) {
        if (secret?.id === id) setSecret(null);
      } else {
        setSecret({ id: data.id, api_key: data.api_key });
        form?.reset();
      }
    } catch {
      setError(
        "Unable to confirm the change. Check your keys before retrying.",
      );
    } finally {
      setBusy(false);
      startTransition(() => router.refresh());
    }
  }
  function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void mutate(undefined, e.currentTarget);
  }
  return (
    <div className="space-y-8">
      <div>
        <div className="label">Developer account</div>
        <h1>API dashboard</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="badge text-emerald-300">
            {user.is_paid ? "Paid ($5/mo)" : "Free"}
          </span>
          {user.email}
          {user.is_paid && user.paid_since && (
            <span>Paid since {user.paid_since.slice(0, 10)}</span>
          )}
        </div>
      </div>
      {!user.is_paid && (
        <p className="card text-sm">
          Unlock full procedures and rollback commands for $5/month. Email{" "}
          <a
            className="text-emerald-300 underline"
            href="mailto:viraj@grabb.io"
          >
            viraj@grabb.io
          </a>{" "}
          with your account email for manual activation via UPI.
        </p>
      )}
      <section className="card">
        <h2>Create API Key</h2>
        <form className="flex flex-wrap items-end gap-3" onSubmit={create}>
          <label className="grow text-sm">
            Key name (optional)
            <input
              className="mt-2 block min-h-11 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3"
              name="name"
              placeholder="Personal laptop"
              maxLength={60}
            />
          </label>
          <button className="btn primary" disabled={pending || !!secret}>
            Create API Key
          </button>
        </form>
        {secret && (
          <div key={secret.id} className="mt-6 space-y-4">
            <p role="status" className="font-semibold text-amber-200">
              Copy now — stored only as a SHA-256 hash and never shown again
            </p>
            <code className="block select-all rounded-lg border border-emerald-400/50 bg-zinc-950 p-4">
              {secret.api_key}
            </code>
            <Copy label="Copy key" value={secret.api_key} />
            <h3 className="pt-4">Copy-Paste Agent Setup Prompt</h3>
            <p className="notice">
              Warning: This prompt contains your live API key. Treat it like a
              password — never paste it into public repos, screenshots, or
              shared chats. You can revoke it anytime below.
            </p>
            <textarea
              aria-label="Agent setup prompt"
              className="block w-full rounded-lg bg-zinc-950 p-4 font-mono text-sm"
              rows={12}
              spellCheck={false}
              readOnly
              value={prompt}
            />
            <div className="flex flex-wrap justify-between gap-3">
              <Copy label="Copy prompt" value={prompt} />
              <button className="btn" onClick={() => setSecret(null)}>
                Hide permanently
              </button>
            </div>
          </div>
        )}
      </section>
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      <section>
        <h2>API keys</h2>
        {initialKeys.length ? (
          <div
            className="overflow-x-auto"
            tabIndex={0}
            role="region"
            aria-label="API keys"
          >
            <table className="w-full whitespace-nowrap text-sm">
              <thead>
                <tr>
                  {[
                    "Name",
                    "Prefix",
                    "Created",
                    "Last used",
                    "Status",
                    "Action",
                  ].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {initialKeys.map((k) => (
                  <tr key={k.id}>
                    <td>{k.name}</td>
                    <td>
                      <code>{k.key_prefix}…</code>
                    </td>
                    <td>{k.created_at.slice(0, 10)}</td>
                    <td>{k.last_used_at?.slice(0, 10) || "Never"}</td>
                    <td>
                      {k.revoked_at ? (
                        "Revoked"
                      ) : (
                        <span className="badge text-emerald-300">Active</span>
                      )}
                    </td>
                    <td>
                      {!k.revoked_at && (
                        <button
                          className="btn text-red-300"
                          disabled={pending}
                          aria-label={"Revoke " + k.name}
                          onClick={() => mutate(k.id)}
                        >
                          Revoke
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No API keys yet. Create one above to connect your agent.</p>
        )}
      </section>
    </div>
  );
}
