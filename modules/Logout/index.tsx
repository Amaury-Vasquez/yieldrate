"use client";
import { useUser } from "@stackframe/stack";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Stack Auth: user.signOut() for logging out
// Reference: /docs/sdk/types/user#currentusersignout
const Logout = () => {
  const user = useUser();
  const router = useRouter();

  useEffect(() => {
    const handleLogout = async () => {
      if (user) {
        await user.signOut();
      }
      router.push("/");
    };
    handleLogout();
  }, [user, router]);

  return (
    <h1 className="text-2xl font-bold flex items-center gap-2 animate-bounce">
      Signing out
      <span className="loading loading-lg loading-dots" />
    </h1>
  );
};

export default Logout;
