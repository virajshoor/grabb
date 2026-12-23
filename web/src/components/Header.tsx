"use client";
import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
export default function Header() {
  const guest = (
    <>
      <Link href="/sign-in">Sign in</Link>
      <Link href="/sign-up" className="btn primary">
        Get API Key
      </Link>
    </>
  );
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-zinc-950/95 backdrop-blur">
      <nav className="wrap flex flex-wrap items-center gap-x-6 text-sm font-medium text-zinc-300">
        <Link
          className="flex items-center gap-2 py-4 text-2xl font-bold tracking-tight text-white"
          href="/"
        >
          <img width="30" height="30" alt="" src="/icon.svg" />
          grabb
        </Link>
        <div className="order-last flex w-full gap-6 pb-3 sm:order-none sm:w-auto sm:pb-0">
          <Link href="/#devices">Devices</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/dashboard" prefetch={false}>
            Dashboard
          </Link>
        </div>
        <div className="ml-auto flex min-h-11 items-center gap-3">
          {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? (
            <>
              <SignedOut>{guest}</SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </>
          ) : (
            guest
          )}
        </div>
      </nav>
    </header>
  );
}
