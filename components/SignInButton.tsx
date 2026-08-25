"use client";

import { authClient } from "@/lib/auth-client";
import { GitHubIcon } from "@/components/icons";

export function SignInButton() {
  return (
    <button
      onClick={() =>
        authClient.signIn.social({ provider: "github", callbackURL: "/" })
      }
      className="flex items-center gap-2 rounded-full bg-black px-5 py-3 font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
    >
      <GitHubIcon className="h-5 w-5" />
      Entrar com GitHub
    </button>
  );
}
