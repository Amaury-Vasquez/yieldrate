import { redirect } from "next/navigation";
import ResetPassword from "@/modules/ResetPassword";

interface ResetPasswordPageProps {
  searchParams: Promise<{ code?: string }>;
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const { code } = await searchParams;

  if (!code) {
    redirect("/auth/forgot-password");
  }

  return <ResetPassword code={code} />;
}
