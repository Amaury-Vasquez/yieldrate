"use client";
import { useStackApp } from "@stackframe/stack";
import { Button, PasswordInput } from "amvasdev-ui";
import { CheckCircle } from "lucide-react";
import posthog from "posthog-js";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import TextLink from "@/components/TextLink";

interface ResetPasswordFormProps {
  code: string;
}

interface ResetPasswordFormData {
  password: string;
  confirmPassword: string;
}

// Stack Auth: resetPassword for setting a new password with reset code
// Reference: /docs/customization/page-examples/password-reset
const ResetPasswordForm = ({ code }: ResetPasswordFormProps) => {
  const app = useStackApp();

  const {
    register,
    handleSubmit,
    setError,
    getValues,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ResetPasswordFormData>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = useCallback(
    async (data: ResetPasswordFormData) => {
      try {
        const result = await app.resetPassword({
          password: data.password,
          code,
        });

        if (result.status === "error") {
          setError("root", {
            message: "Failed to reset password. The link may have expired.",
          });
          posthog.capture("reset_password_failed", {
            error_type: "invalid_code",
          });
          return;
        }

        posthog.capture("reset_password_success");
      } catch (error) {
        setError("root", {
          message: "An unexpected error occurred. Please try again.",
        });
        posthog.captureException(error, {
          tags: {
            feature: "authentication",
            action: "reset_password",
          },
        });
      }
    },
    [app, code, setError]
  );

  if (isSubmitSuccessful && !errors.root) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <CheckCircle className="w-16 h-16 text-success" />
        <div>
          <h2 className="text-xl font-semibold mb-2">Password reset!</h2>
          <p className="text-base-content/70">
            Your password has been successfully reset. You can now sign in with
            your new password.
          </p>
        </div>
        <TextLink href="/auth/login" className="mt-4">
          Sign in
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
      <PasswordInput
        id="password"
        label="New Password"
        placeholder="Enter your new password"
        autoComplete="new-password"
        errorMessage={errors.password?.message}
        {...register("password", {
          required: "Password is required",
          minLength: {
            value: 8,
            message: "Password must be at least 8 characters",
          },
        })}
      />
      <PasswordInput
        id="confirmPassword"
        label="Confirm Password"
        placeholder="Confirm your new password"
        autoComplete="new-password"
        errorMessage={errors.confirmPassword?.message}
        {...register("confirmPassword", {
          required: "Please confirm your password",
          validate: (value) =>
            value === getValues("password") || "Passwords do not match",
        })}
      />
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={isSubmitting}
      >
        Reset Password
      </Button>
      <p className="text-center text-sm text-base-content/70">
        Remember your password?{" "}
        <TextLink href="/auth/login">Sign in</TextLink>
      </p>
    </form>
  );
};

export default ResetPasswordForm;
