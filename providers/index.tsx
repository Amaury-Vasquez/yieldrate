"use client";
import { StackProvider } from "@stackframe/stack";
import { DeviceProvider } from "@/contexts/DeviceContext";
import { stackClientApp } from "@/stack/client";
import PosthogProvider from "./Posthog";

const Provider = ({ children }: { children: React.ReactNode }) => (
  <StackProvider app={stackClientApp}>
    <PosthogProvider>
      <DeviceProvider>{children}</DeviceProvider>
    </PosthogProvider>
  </StackProvider>
);

export default Provider;
