import Logo from "@/components/Logo";
import ForgotPasswordForm from "./ForgotPasswordForm";

const ForgotPassword = () => (
  <div className="card bg-base-100 shadow-xl w-full max-w-md">
    <div className="card-body gap-6">
      <div className="text-center">
        <Logo size="md" className="justify-center mb-2" />
        <p className="text-base-content/70">Reset your password</p>
      </div>
      <ForgotPasswordForm />
    </div>
  </div>
);

export default ForgotPassword;
