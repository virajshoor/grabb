import { SignUp } from "@clerk/nextjs";
export const metadata = {
  title: "Sign up | grabb",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <div className="grid place-items-center">
      {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? (
        <SignUp />
      ) : (
        <p>Account access is unavailable until Clerk is configured.</p>
      )}
    </div>
  );
}
