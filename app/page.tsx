import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { SignInButton } from "@/components/SignInButton";
import { SignOutButton } from "@/components/SignOutButton";

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-black/8 bg-white p-10 text-center shadow-sm dark:border-white/10 dark:bg-zinc-900">
        <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
          Hello World
        </h1>

        {session?.user ? (
          <>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Logado como{" "}
              <span className="font-medium text-black dark:text-zinc-50">
                {session.user.name ?? session.user.email}
              </span>
            </p>
            <SignOutButton />
          </>
        ) : (
          <>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Você não está logado
            </p>
            <SignInButton />
          </>
        )}
      </main>
    </div>
  );
}
