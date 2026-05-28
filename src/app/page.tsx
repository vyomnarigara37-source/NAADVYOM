import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-neutral-950 text-white px-4">
      <h1 className="text-5xl font-bold tracking-tight mb-4">Naadvyom</h1>
      <p className="text-neutral-400 text-lg mb-10 text-center max-w-md">
        Where sound meets the infinite.
      </p>
      <nav className="flex gap-6">
        <Link
          href="/riyaz"
          className="px-5 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
        >
          Riyaz
        </Link>
        <Link
          href="/sadhna"
          className="px-5 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
        >
          Sadhna
        </Link>
        <Link
          href="/profile"
          className="px-5 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
        >
          Profile
        </Link>
      </nav>
    </main>
  );
}
