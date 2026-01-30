import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center gap-12 py-32 px-16 bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50">
            Frontend Developer Interview Tasks
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Select a task to view the implementation
          </p>
        </div>
        <div className="flex flex-col gap-6 w-full max-w-md">
          <Link
            href="/task1"
            className="flex h-16 w-full items-center justify-center rounded-lg bg-blue-600 px-8 text-lg font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg active:scale-95"
          >
            Task 1: Polygon Visualizer
          </Link>
          <Link
            href="/task2"
            className="flex h-16 w-full items-center justify-center rounded-lg bg-green-600 px-8 text-lg font-semibold text-white transition-all hover:bg-green-700 hover:shadow-lg active:scale-95"
          >
            Task 2: PortTemplate Component
          </Link>
        </div>
      </main>
    </div>
  );
}
