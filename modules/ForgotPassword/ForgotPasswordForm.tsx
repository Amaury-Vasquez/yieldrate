"use client";
import { Button, Input } from "amvasdev-ui";
import { CheckCircle, Mail } from "lucide-react";
import posthog from "posthog-js";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import TextLink from "@/components/TextLink";
import { EMAIL_REGEX } from "@/constants/regex";
import { stackClientApp } from "@/stack/client";

interface ForgotPasswordFormData {
  email: string;
}

// Stack Auth: sendForgotPasswordEmail for password reset
// Reference: /docs/sdk/objects/stack-app#stackclientappsendforgotpasswordemailemail
const ForgotPasswordForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ForgotPasswordFormData>({
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = useCallback(
    async (data: ForgotPasswordFormData) => {
      try {
        const result = await stackClientApp.sendForgotPasswordEmail(data.email);

        if (result.status === "error") {
          setError("root", {
            message: "No account found with this email address.",
          });
          posthog.capture("forgot_password_failed", {
            error_type: "user_not_found",
          });
          return;
        }

        posthog.capture("forgot_password_email_sent");
      } catch (error) {
        setError("root", {
          message: "An unexpected error occurred. Please try again.",
        });
        posthog.captureException(error, {
          tags: {
            feature: "authentication",
            action: "forgot_password",
          },
        });
      }
    },
    [setError]
  );

  if (isSubmitSuccessful && !errors.root) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <CheckCircle className="w-16 h-16 text-success" />
        <div>
          <h2 className="text-xl font-semibold mb-2">Check your email</h2>
          <p className="text-base-content/70">
            We&apos;ve sent you a link to reset your password. Please check your
            inbox and follow the instructions.
          </p>
        </div>
        <TextLink href="/auth/login" className="mt-4">
          Back to sign in
        </TextLink>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {errors.root ? (
        <div className="alert alert-error text-sm">
          <span>{errors.root.message}</span>
        </div>
      ) : null}
      <p className="text-sm text-base-content/70">
        Enter your email address and we&apos;ll send you a link to reset your
        password.
      </p>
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
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={isSubmitting}
      >
        Send Reset Link
      </Button>
      <p className="text-center text-sm text-base-content/70">
        Remember your password?{" "}
        <TextLink href="/auth/login">Sign in</TextLink>
      </p>
    </form>
  );
};

export default ForgotPasswordForm;
