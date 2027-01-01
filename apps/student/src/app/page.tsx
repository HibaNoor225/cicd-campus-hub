import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@campus-hub/ui/components/ui/button";

import { Footer } from "~/components/footer";

export default async function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-orange-200 via-pink-200 to-yellow-100 dark:from-zinc-950 dark:via-purple-950 dark:to-zinc-950">
      {/* NAVBAR */}
      <div className="flex w-full items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            width={32}
            height={32}
            alt="Student Portal Logo"
          />
          <h1 className="text-xl font-semibold">UNI Team — Student Hub</h1>
        </div>
        <Link href="/login" className={`${buttonVariants()}`}>
          Sign in
        </Link>
      </div>

      {/* MAIN CONTENT */}
      <div className="container flex flex-1 flex-col items-center justify-center gap-12 px-4 py-16">
        <div className="flex flex-col items-center">
          <h1 className="text-5xl font-bold tracking-tight text-foreground">
            Welcome — CI/CD Assignment 2026
          </h1>
          <p className="mt-4 max-w-md text-balance text-center text-lg text-foreground">
            Implemented a CI/CD pipeline for the Student Hub application using GitHub Actions. The pipeline automates the build, test, and deployment processes, ensuring that any changes made to the codebase are automatically tested and deployed to the staging environment. This enhances the development workflow by providing immediate feedback on code changes and reducing the risk of introducing bugs into production.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href={"/signup"} className={buttonVariants()}>
              Sign up
            </Link>
            <Link
              href={"/signup"}
              className={buttonVariants({
                variant: "outline",
                className: "border-primary bg-transparent",
              })}
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className={`mb-4`}>
        <Footer />
      </div>
    </main>
  );
}
