import Link from "next/link";
import PortTemplate from "./PortTemplate";
import { FiChevronLeft } from "react-icons/fi";

export default function Task2Page() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <FiChevronLeft size={18} />
            <span>Back</span>
          </Link>
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Task 2 – Port Template
          </span>
        </div>
      </header>
      <main className="flex flex-1 items-start justify-center p-8">
        <div className="w-full max-w-5xl">
          <PortTemplate />
        </div>
      </main>
    </div>
  );
}

