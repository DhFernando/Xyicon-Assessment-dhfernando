import Link from "next/link";
import PolygonVisualizer from "./PolygonVisualizer";

export default function Task1Page() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Back to Home
          </Link>
        </div>
      </header>
      <main className="flex flex-1 items-start justify-center p-8">
        <div className="w-full max-w-5xl">
          <h1 className="mb-2 text-3xl font-bold text-black dark:text-zinc-50">
            Task 1: Polygon Visualizer
          </h1>
          <p className="mb-6 text-zinc-600 dark:text-zinc-400">
            Interactive visualization of the{" "}
            <code className="rounded bg-zinc-100 px-1 py-0.5 dark:bg-zinc-800">
              closestPointInPolygon
            </code>{" "}
            function
          </p>
          <PolygonVisualizer width={800} height={600} />
        </div>
      </main>
    </div>
  );
}
