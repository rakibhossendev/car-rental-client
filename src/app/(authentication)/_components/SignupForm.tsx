"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Loader2,
  UserRound,
  Mail,
  LockKeyhole,
  ArrowRight,
  Camera,
  ImagePlus,
  X,
  KeyRound,
  RefreshCw,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import { env } from "@/config/env-config";
import validatePassword from "@/lib/utils/verify-password";
import { authClient, signIn, signUp } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { SignUpType } from "../../../../typescript/main";

interface SignupFormProps {
  isPending?: boolean;
  initialVerifyEmail?: string;
}

export default function SignupForm({
  isPending = false,
  initialVerifyEmail = "",
}: SignupFormProps) {
  const router = useRouter();

  // Multi-step state: "form" for registration details, "otp" for 6-digit email code
  const [step, setStep] = useState<"form" | "otp">(initialVerifyEmail ? "otp" : "form");
  const [pendingEmail, setPendingEmail] = useState(initialVerifyEmail);
  const [otp, setOtp] = useState("");

  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  // 60-second resend cooldown & 5-minute (300s) OTP expiry timer
  const [resendCooldown, setResendCooldown] = useState(initialVerifyEmail ? 60 : 0);
  const [otpTimer, setOtpTimer] = useState(300);

  // Timer countdown hook for OTP verification view
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (step === "otp") {
      interval = setInterval(() => {
        setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
        setOtpTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [step]);

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;
    setPreview(URL.createObjectURL(file));
    const formData = new FormData();
    formData.append("image", file);
    try {
      setIsUploading(true);
      const response = await fetch(`https://api.imgbb.com/1/upload?key=${env.NEXT_PUBLIC_IMAGEBB_API_KEY}`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error?.message || "Image upload failed");
      }

      setImageUrl(data.data.url);
    } catch {
      setImageUrl(null);
      toast.error("Image upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleGoogleSignin = async () => {
    const data = await signIn.social({
      provider: "google",
      callbackURL: "/cars",
    });

    if (data.error) {
      toast.error(data.error.message);
      return;
    }
    router.replace("/dashboard");
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isUploading) return;

    const formData = new FormData(event.currentTarget);
    formData.delete("profileImage");

    const getUserData = {
      ...Object.fromEntries(formData.entries()),
      profileImageUrl: imageUrl,
    } as SignUpType;

    if (!getUserData.email || !getUserData.email.trim()) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const isValidPassword = validatePassword(getUserData.password, getUserData.confirmPassword);
    if (!isValidPassword) return;

    const normalizedEmail = getUserData.email.toLowerCase().trim();

    try {
      setIsSubmitting(true);

      const { error } = await signUp.email({
        name: getUserData.name,
        email: normalizedEmail,
        password: getUserData.password,
        image: getUserData.profileImageUrl,
        callbackURL: "/dashboard",
      });

      if (error) {
        // If account was previously registered but remains unverified, send a fresh OTP
        if (
          error.code === "USER_ALREADY_EXISTS" ||
          error.message?.toLowerCase().includes("already exists")
        ) {
          try {
            const resendRes = await authClient.emailOtp.sendVerificationOtp({
              email: normalizedEmail,
              type: "email-verification",
            });

            if (!resendRes.error) {
              toast.info("Account is pending email verification. A new 6-digit code has been sent.");
              setPendingEmail(normalizedEmail);
              setStep("otp");
              setResendCooldown(60);
              setOtpTimer(300);
              return;
            }
          } catch {
            // Fall through to general error toast
          }
        }

        toast.error(error.message || "Failed to create account");
        return;
      }

      toast.success("Verification code sent to your email!");
      setPendingEmail(normalizedEmail);
      setStep("otp");
      setResendCooldown(60);
      setOtpTimer(300);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Registration failed";
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleVerifyOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const sanitizedOtp = otp.trim();
    if (sanitizedOtp.length !== 6) {
      toast.error("Please enter the complete 6-digit verification code.");
      return;
    }

    try {
      setIsVerifying(true);

      const { error } = await authClient.emailOtp.verifyEmail({
        email: pendingEmail,
        otp: sanitizedOtp,
      });

      if (error) {
        toast.error(error.message || "Invalid or expired verification code. Please try again.");
        return;
      }

      toast.success("Email verified successfully! Welcome to DriveFlow.");
      window.location.replace("/dashboard");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Verification failed";
      toast.error(msg);
    } finally {
      setIsVerifying(false);
    }
  }

  async function handleResendOtp() {
    if (resendCooldown > 0 || isResending) return;

    try {
      setIsResending(true);

      const { error } = await authClient.emailOtp.sendVerificationOtp({
        email: pendingEmail,
        type: "email-verification",
      });

      if (error) {
        toast.error(error.message || "Failed to resend code. Please try again.");
        return;
      }

      toast.success("A new 6-digit verification code has been sent to your email!");
      setResendCooldown(60);
      setOtpTimer(300);
      setOtp("");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to resend code";
      toast.error(msg);
    } finally {
      setIsResending(false);
    }
  }

  // Format expiration timer as mm:ss
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // --------------------------------------------------------------------------
  // STEP 2: OTP VERIFICATION VIEW
  // --------------------------------------------------------------------------
  if (step === "otp") {
    return (
      <form className="space-y-6" onSubmit={handleVerifyOtp}>
        <div className="flex flex-col items-center text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <ShieldCheck className="size-7" />
          </div>
          <h2 className="mt-4 text-xl font-bold tracking-tight text-foreground">
            Verify your email
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We sent a 6-digit verification code to
          </p>
          <p className="font-semibold text-foreground text-sm mt-0.5">
            {pendingEmail}
          </p>
        </div>

        {/* 6-Digit OTP Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="otp" className="text-sm font-semibold">
              Enter 6-digit code
            </Label>
            <span className="text-xs font-medium text-muted-foreground">
              {otpTimer > 0 ? (
                <span className="text-amber-500 font-mono">
                  Expires in {formatTimer(otpTimer)}
                </span>
              ) : (
                <span className="text-destructive font-medium">Code expired</span>
              )}
            </span>
          </div>

          <div className="relative">
            <KeyRound className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
            <Input
              id="otp"
              name="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={otp}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/\D/g, "").slice(0, 6);
                setOtp(cleaned);
              }}
              placeholder="000000"
              required
              autoFocus
              className="h-14 rounded-xl border-border/70 bg-background/60 pl-11 text-center font-mono text-2xl font-bold tracking-[0.4em] shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Check your inbox and spam folder. Code is valid for 5 minutes.
          </p>
        </div>

        {/* Submit Verification */}
        <Button
          type="submit"
          disabled={isVerifying || otp.length !== 6 || otpTimer === 0}
          className="group h-12 w-full cursor-pointer rounded-xl bg-brand text-sm font-semibold text-brand-foreground shadow-lg shadow-brand/15 transition-all hover:brightness-95 active:scale-[0.99]"
        >
          {isVerifying ? (
            <>
              <Loader2 className="size-4 animate-spin mr-2" />
              Verifying code...
            </>
          ) : (
            <>
              Verify & Complete Registration
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 ml-1" />
            </>
          )}
        </Button>

        {/* Resend Code Action */}
        <div className="flex flex-col items-center gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            onClick={handleResendOtp}
            disabled={resendCooldown > 0 || isResending}
            className="text-xs text-muted-foreground hover:text-brand"
          >
            {isResending ? (
              <>
                <Loader2 className="size-3.5 animate-spin mr-1.5" />
                Sending new code...
              </>
            ) : resendCooldown > 0 ? (
              <>
                <RefreshCw className="size-3.5 mr-1.5 opacity-60" />
                Resend code in {resendCooldown}s
              </>
            ) : (
              <>
                <RefreshCw className="size-3.5 mr-1.5" />
                Didn&apos;t get the code? Resend code
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="link"
            onClick={() => {
              setStep("form");
              setOtp("");
            }}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5 mr-1" />
            Change email address or details
          </Button>
        </div>
      </form>
    );
  }

  // --------------------------------------------------------------------------
  // STEP 1: INITIAL REGISTRATION FORM
  // --------------------------------------------------------------------------
  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {/* Profile Image */}
      <div className="flex flex-col items-center gap-3">
        <div className="relative">
          <label
            htmlFor="profileImage"
            className="group flex size-24 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-border bg-secondary/60 transition hover:border-brand"
          >
            {preview ? (
              <Image
                width={96}
                height={96}
                src={preview}
                alt="Profile preview"
                className="size-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-1 text-muted-foreground transition group-hover:text-brand">
                <ImagePlus className="size-7" />
                <span className="text-[10px] font-medium">Upload</span>
              </div>
            )}
          </label>

          <div className="pointer-events-none absolute bottom-0 right-0 flex size-8 items-center justify-center rounded-full border-2 border-background bg-brand text-brand-foreground">
            <Camera className="size-3.5" />
          </div>

          {preview && (
            <button
              type="button"
              onClick={() => setPreview(null)}
              className="absolute -right-2 -top-1 flex size-6 items-center justify-center rounded-full bg-destructive text-white shadow"
              aria-label="Remove profile image"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <div className="text-center">
          <Label
            htmlFor="profileImage"
            className="cursor-pointer text-sm font-semibold hover:text-brand"
          >
            Profile photo
          </Label>
          <p className="mt-1 text-xs text-muted-foreground">
            Upload a profile picture (optional)
          </p>
        </div>

        <Input
          id="profileImage"
          name="profileImage"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />
      </div>

      {/* Full Name */}
      <div className="space-y-2">
        <Label htmlFor="name" className="text-sm font-semibold">
          Full name
        </Label>

        <div className="relative">
          <UserRound className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            autoComplete="name"
            required
            className="h-12 rounded-xl border-border/70 bg-background/60 pl-11 shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
          />
        </div>
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-semibold">
          Email address
        </Label>

        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            className="h-12 rounded-xl border-border/70 bg-background/60 pl-11 shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
          />
        </div>
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password" className="text-sm font-semibold">
          Password
        </Label>

        <div className="relative">
          <LockKeyhole className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Create a strong password"
            autoComplete="new-password"
            required
            className="h-12 rounded-xl border-border/70 bg-background/60 pl-11 shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
          />
        </div>

        <p className="text-xs text-muted-foreground">
          Use at least 6 characters with uppercase and lowercase letters.
        </p>
      </div>

      {/* Confirm Password */}
      <div className="space-y-2">
        <Label htmlFor="confirmPassword" className="text-sm font-semibold">
          Confirm password
        </Label>

        <div className="relative">
          <LockKeyhole className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            autoComplete="new-password"
            required
            className="h-12 rounded-xl border-border/70 bg-background/60 pl-11 shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
          />
        </div>
      </div>

      {/* Terms */}
      <div className="flex items-start gap-3 pt-1">
        <Checkbox
          id="terms"
          defaultChecked
          required
          className="mt-0.5 data-[state=checked]:border-brand data-[state=checked]:bg-brand"
        />

        <Label
          htmlFor="terms"
          className="cursor-pointer text-xs font-normal leading-relaxed text-muted-foreground"
        >
          I agree to the{" "}
          <Link
            href="/terms"
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy"
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            Privacy Policy
          </Link>
          .
        </Label>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={isPending || isSubmitting}
        className="group h-12 w-full cursor-pointer rounded-xl bg-brand text-sm font-semibold text-brand-foreground shadow-lg shadow-brand/15 transition-all hover:brightness-95 active:scale-[0.99]"
      >
        {isSubmitting || isPending ? (
          <>
            <Loader2 className="size-4 animate-spin mr-2" />
            Sending verification code...
          </>
        ) : (
          <>
            Continue & Send Verification Code
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 ml-1" />
          </>
        )}
      </Button>

      {/* Login */}
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-brand underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>

      <div className="relative flex items-center">
        <div className="h-px flex-1 bg-border" />
        <span className="px-4 text-xs font-medium text-muted-foreground">
          OR CONTINUE WITH SOCIAL
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Google Signup */}
      <Button
        type="button"
        variant="outline"
        onClick={handleGoogleSignin}
        className="h-12 w-full rounded-xl border-border/70 bg-background/60 font-semibold hover:bg-secondary"
      >
        <svg viewBox="0 0 48 48" className="size-5 mr-2" aria-hidden="true">
          <path
            fill="#FFC107"
            d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.7c3.9-3.6 6-8.9 6-14.9Z"
          />
          <path
            fill="#FF3D00"
            d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.7-5c-1.8 1.2-4 1.9-6.8 1.9-5.3 0-9.8-3.6-11.4-8.4H5.7v5.2A20 20 0 0 0 24 44Z"
          />
          <path
            fill="#4CAF50"
            d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.7a20 20 0 0 0 0 17.8l6.9-5.2Z"
          />
          <path
            fill="#1976D2"
            d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.7 15.1l6.9 5.2C14.2 15.6 18.7 12 24 12Z"
          />
        </svg>
        Continue with Google
      </Button>
    </form>
  );
}
