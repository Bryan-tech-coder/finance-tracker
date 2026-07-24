import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

const FEATURES = [
  {
    title: "Track income & expenses",
    description:
      "Log every transaction with type, category, amount, and date — or import a bank CSV in one shot.",
  },
  {
    title: "See where your money goes",
    description:
      "A spending-by-category breakdown and a 6-month income vs. expense trend, updated in real time.",
  },
  {
    title: "Hit your savings goals",
    description:
      "Set a target, log contributions, and watch a progress bar close the gap.",
  },
];

export default async function Home() {
  const session = await auth();
  if (session) redirect("/dashboard");

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <span className="text-sm font-semibold">Finance Tracker</span>
          <div className="flex items-center gap-4 text-sm">
            <Link
              href="/login"
              className="text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="rounded-md bg-neutral-900 px-3 py-1.5 font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-4 py-20 text-center sm:px-6">
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Know exactly where your money goes.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-neutral-500">
          A personal finance dashboard for tracking income, expenses, and
          savings goals — free, and yours.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/register"
            className="rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            Create a free account
          </Link>
          <Link
            href="/login"
            className="rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
          >
            Log in
          </Link>
        </div>

        <div className="mt-20 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-neutral-200 p-5 dark:border-neutral-800"
            >
              <p className="font-medium">{feature.title}</p>
              <p className="mt-1.5 text-sm text-neutral-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
