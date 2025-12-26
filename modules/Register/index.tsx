import GoogleLoginButton from "@/components/GoogleLoginButton";
import Logo from "@/components/Logo";
import CredentialRegisterForm from "./CredentialRegisterForm";
import RegisterDivider from "./RegisterDivider";

const Register = () => (
  <div className="card bg-base-100 shadow-xl w-full max-w-md">
    <div className="card-body gap-6">
      <div className="text-center">
        <Logo size="md" className="justify-center mb-2" />
        <p className="text-base-content/70">Create your account</p>
      </div>
      <GoogleLoginButton />
      <RegisterDivider />
      <CredentialRegisterForm />
    </div>
  </div>
);

export default Register;
