import Logo from "@/components/Logo";
import ResetPasswordForm from "./ResetPasswordForm";

interface ResetPasswordProps {
  code: string;
}

const ResetPassword = ({ code }: ResetPasswordProps) => (
  <div className="card bg-base-100 shadow-xl w-full max-w-md">
    <div className="card-body gap-6">
      <div className="text-center">
        <Logo size="md" className="justify-center mb-2" />
        <p className="text-base-content/70">Create a new password</p>
      </div>
      <ResetPasswordForm code={code} />
    </div>
  </div>
);

export default ResetPassword;
