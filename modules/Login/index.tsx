import GoogleLoginButton from "@/components/GoogleLoginButton";
import Logo from "@/components/Logo";
import CredentialLoginForm from "./CredentialLoginForm";
import LoginDivider from "./LoginDivider";

const Login = () => (
  <div className="card bg-base-100 shadow-xl w-full max-w-md">
    <div className="card-body gap-6">
      <div className="text-center">
        <Logo size="md" className="justify-center mb-2" />
        <p className="text-base-content/70">Sign in to your account</p>
      </div>
      <GoogleLoginButton />
      <LoginDivider />
      <CredentialLoginForm />
    </div>
  </div>
);

export default Login;
