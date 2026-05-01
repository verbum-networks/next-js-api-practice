"use client";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data, status } = useSession();
  console.log(data);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center justify-center">
          <h1 className="text-5xl font-bold text-center text-zinc-900 dark:text-white">
            Welcome to my website! {data?.user?.name}
          </h1>
          {status === "unauthenticated" &&<button onClick={() => signIn()}>SignIn</button>}
          {status === "authenticated" && <button onClick={() => signOut()}>SignOut</button>}
          <p className="mt-4 text-lg text-center text-zinc-600 dark:text-zinc-400">
            This is a simple website under construction.
          </p>
        </div>
      </main>
    </div>
  );
}
