"use client";
import { Button, Input, PasswordInput } from "amvasdev-ui";
import { Mail } from "lucide-react";
import posthog from "posthog-js";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import TextLink from "@/components/TextLink";
import { EMAIL_REGEX } from "@/constants/regex";
import { stackClientApp } from "@/stack/client";

interface LoginFormData {
  email: string;
  password: string;
}

// Stack Auth: signInWithCredential for email/password authentication
// Reference: /docs/sdk/objects/stack-app#stackclientappsigninwithcredentialoptions
const CredentialLoginForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = useCallback(
    async (data: LoginFormData) => {
      try {
        const result = await stackClientApp.signInWithCredential({
          email: data.email,
          password: data.password,
        });

        if (result.status === "error") {
          setError("root", {
            message: "Invalid email or password. Please try again.",
          });
          posthog.capture("login_failed", {
            provider: "credentials",
            error_type: "email_password_mismatch",
          });
        }
      } catch (error) {
        setError("root", {
          message: "An unexpected error occurred. Please try again.",
        });
        posthog.captureException(error, {
          tags: {
            feature: "authentication",
            provider: "credentials",
            action: "sign_in",
          },
        });
      }
    },
    [setError]
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {errors.root ? (
        <div className="alert alert-error text-sm">
          <span>{errors.root.message}</span>
        </div>
      ) : null}
      <Input
        id="email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        leftIcon={<Mail className="w-4 h-4 text-base-content/50" />}
        errorMessage={errors.email?.message}
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: EMAIL_REGEX,
            message: "Please enter a valid email address",
          },
        })}
      />
      <PasswordInput
        id="password"
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        errorMessage={errors.password?.message}
        {...register("password", {
          required: "Password is required",
          minLength: {
            value: 8,
            message: "Password must be at least 8 characters",
          },
        })}
      />
      <div className="text-right">
        <TextLink href="/auth/forgot-password" className="text-sm">
          Forgot password?
        </TextLink>
      </div>
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={isSubmitting}
      >
        Sign In
      </Button>
      <p className="text-center text-sm text-base-content/70">
        Don&apos;t have an account?{" "}
        <TextLink href="/auth/register">Sign up</TextLink>
      </p>
    </form>
  );
};

export default CredentialLoginForm;
