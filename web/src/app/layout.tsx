import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { meta, siteUrl } from "@/components/Seo";
export const metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: "/icon.svg" },
  ...meta(
    "grabb | ADB debloat checker",
    "Check TV and phone packages against firmware and community reports.",
    "/",
  ),
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const content = (
    <>
      <Header />
      <main className="wrap flex-1 py-12 sm:py-20">{children}</main>
      <Footer />
    </>
  );
  return (
    <html lang="en">
      <body>
        {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? (
          <ClerkProvider
            signInUrl="/sign-in"
            signUpUrl="/sign-up"
            signInFallbackRedirectUrl="/dashboard"
            signUpFallbackRedirectUrl="/dashboard"
          >
            {content}
          </ClerkProvider>
        ) : (
          content
        )}
      </body>
    </html>
  );
}
