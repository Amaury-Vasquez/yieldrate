"use client";
import { Button, Input, PasswordInput } from "amvasdev-ui";
import { Mail, User } from "lucide-react";
import posthog from "posthog-js";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import TextLink from "@/components/TextLink";
import { EMAIL_REGEX } from "@/constants/regex";
import { stackClientApp } from "@/stack/client";

interface RegisterFormData {
  displayName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const getRegistrationErrorMessage = (errorMessage: string): string => {
  if (errorMessage.includes("already exists")) {
    return "An account with this email already exists.";
  }
  if (errorMessage.includes("password")) {
    return "Password does not meet requirements.";
  }
  return "Registration failed. Please try again.";
};

// Stack Auth: signUpWithCredential for email/password registration
// Reference: /docs/sdk/objects/stack-app#stackclientappsignupwithcredentialoptions
const CredentialRegisterForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    defaultValues: {
      displayName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = useCallback(
    async (data: RegisterFormData) => {
      try {
        const result = await stackClientApp.signUpWithCredential({
          email: data.email,
          password: data.password,
        });

        if (result.status === "error") {
          setError("root", {
            message: getRegistrationErrorMessage(result.error.message),
          });
          posthog.capture("register_failed", {
            provider: "credentials",
            error_type: result.error.message,
          });
          return;
        }

        // Update user display name after successful registration
        const user = await stackClientApp.getUser();
        if (user) {
          await user.update({ displayName: data.displayName });
        }
      } catch (error) {
        setError("root", {
          message: "An unexpected error occurred. Please try again.",
        });
        posthog.captureException(error, {
          tags: {
            feature: "authentication",
            provider: "credentials",
            action: "sign_up",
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
        id="displayName"
        type="text"
        label="Full Name"
        placeholder="John Doe"
        autoComplete="name"
        leftIcon={<User className="w-4 h-4 text-base-content/50" />}
        errorMessage={errors.displayName?.message}
        {...register("displayName", {
          required: "Full name is required",
          minLength: {
            value: 2,
            message: "Name must be at least 2 characters",
          },
        })}
      />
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
        placeholder="Create a password"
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
        placeholder="Confirm your password"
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
        Create Account
      </Button>
      <p className="text-center text-sm text-base-content/70">
        Already have an account? <TextLink href="/auth/login">Sign in</TextLink>
      </p>
    </form>
  );
};

export default CredentialRegisterForm;
