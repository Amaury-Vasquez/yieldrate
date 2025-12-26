import { StackClientApp } from "@stackframe/stack";

export const stackClientApp = new StackClientApp({
  tokenStore: "nextjs-cookie",
  urls: {
    signIn: "/auth/login",
    signOut: "/auth/logout",
    signUp: "/auth/register",
    oauthCallback: "/auth/callback",
    afterSignIn: "/",
  },
});
