import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Signed in as {session?.user?.email ?? session?.user?.name ?? "unknown"}</p>
      <Link
        href="/api/auth/signout"
        className="inline-flex items-center rounded-md bg-black px-3 py-2 text-white hover:bg-zinc-800"
      >
        Sign out
      </Link>
    </main>
  );
}
