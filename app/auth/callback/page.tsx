"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { stackClientApp } from "@/stack/client";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      const callback = await stackClientApp.callOAuthCallback();
      if (callback) {
        router.push("/");
      }
    };
    handleCallback();
  }, [router]);

  return (
    <h1 className="text-2xl font-bold flex items-center gap-2 animate-bounce">
      Completing sign in
      <span className="loading loading-lg loading-dots" />
    </h1>
  );
}
