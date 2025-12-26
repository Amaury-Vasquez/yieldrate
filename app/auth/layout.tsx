import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => (
  <div className="min-h-content bg-base-200 flex items-center justify-center p-4">
    {children}
  </div>
);

export default AuthLayout;
