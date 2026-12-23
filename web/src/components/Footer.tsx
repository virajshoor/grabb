import Link from "next/link";
export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="wrap flex flex-wrap gap-5 py-8 text-sm text-zinc-400">
        <Link className="mr-auto font-bold text-white" href="/">
          grabb
        </Link>
        <Link href="/pricing">Pricing</Link>
        <a href="/sitemap.xml">Sitemap</a>
        <a href="mailto:viraj@grabb.io">viraj@grabb.io</a>
      </div>
    </footer>
  );
}
