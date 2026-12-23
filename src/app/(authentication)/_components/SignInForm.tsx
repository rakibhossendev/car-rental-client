"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Loader2,
  Mail,
  LockKeyhole,
  ArrowRight,
  ShieldAlert,
  Truck,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { authClient, signIn } from "@/lib/auth-client";
import { toast } from "sonner";

interface SignInFormProps {
  isPending?: boolean;
}

interface DemoAccountConfig {
  role: "admin" | "owner" | "customer";
  label: string;
  badge: string;
  email: string;
  password: string;
  icon: typeof ShieldAlert;
  target: string;
  badgeClass: string;
}

const DEMO_ACCOUNTS: DemoAccountConfig[] = [
  {
    role: "admin",
    label: "Continue as Demo Admin",
    badge: "Admin",
    email: "demo.admin@gmail.com",
    password: "demoAdmin2@1234",
    icon: ShieldAlert,
    target: "/dashboard",
    badgeClass: "border-brand/40 bg-brand/10 text-brand",
  },
  {
    role: "owner",
    label: "Continue as Demo Owner",
    badge: "Owner",
    email: "demo.owner@gmail.com",
    password: "demoOwner2@1234",
    icon: Truck,
    target: "/dashboard",
    badgeClass: "border-primary/40 bg-primary/10 text-primary",
  },
  {
    role: "customer",
    label: "Continue as Demo Customer",
    badge: "Customer",
    email: "demo.customer@gmail.com",
    password: "demoCustomer2@1234",
    icon: User,
    target: "/dashboard",
    badgeClass: "border-border bg-secondary text-foreground",
  },
];

export default function SignInForm({ isPending = false }: SignInFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect") || searchParams.get("callbackURL");

  const [loading, setLoading] = useState(false);
  const [demoLoadingRole, setDemoLoadingRole] = useState<"admin" | "owner" | "customer" | null>(null);

  const pendingState = isPending || loading || demoLoadingRole !== null;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingState) return;

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const destination = redirectParam || "/cars";

    try {
      setLoading(true);
      const { error } = await signIn.email({
        email: email.trim(),
        password: password,
        callbackURL: destination,
      });

      if (error) {
        if (
          error.code === "EMAIL_NOT_VERIFIED" ||
          error.message?.toLowerCase().includes("not verified")
        ) {
          toast.error("Your email is not verified. Redirecting to verification...");
          try {
            await authClient.emailOtp.sendVerificationOtp({
              email: email.toLowerCase().trim(),
              type: "email-verification",
            });
          } catch {
            // Safe fallback if rate-limited
          }
          router.push(`/sign-up?verifyEmail=${encodeURIComponent(email.toLowerCase().trim())}`);
          return;
        }
        toast.error(error.message || "Invalid email or password");
        return;
      }

      toast.success("Signed in successfully!");
      window.location.replace(destination);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "An unexpected error occurred during login");
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin(account: DemoAccountConfig) {
    if (pendingState) return;

    try {
      setDemoLoadingRole(account.role);
      const destination = redirectParam || account.target;

      const { error } = await signIn.email({
        email: account.email,
        password: account.password,
        callbackURL: destination,
      });

      if (error) {
        if (
          error.code === "EMAIL_NOT_VERIFIED" ||
          error.message?.toLowerCase().includes("not verified")
        ) {
          toast.error(`The ${account.badge} demo account email is not verified.`);
          return;
        }
        if (
          error.code === "INVALID_EMAIL_OR_PASSWORD" ||
          error.message?.toLowerCase().includes("invalid")
        ) {
          toast.error(`Invalid credentials for ${account.badge} demo account. Please check database provisioning.`);
          return;
        }
        toast.error(error.message || `Failed to sign in as ${account.badge}`);
        return;
      }

      toast.success(`Signed in as ${account.badge}! Redirecting to dashboard...`);
      window.location.replace(destination);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Authentication service is currently unavailable");
    } finally {
      setDemoLoadingRole(null);
    }
  }

  const handleGoogleSignin = async () => {
    if (pendingState) return;
    const destination = redirectParam || "/cars";

    const data = await signIn.social({
      provider: "google",
      callbackURL: destination,
    });

    if (data.error) {
      toast.error(data.error.message || "Failed to sign in with Google");
      return;
    }
    toast.success("Signed in successfully!");
    router.replace(destination);
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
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
            disabled={pendingState}
            className="h-12 rounded-xl border-border/70 bg-background/60 pl-11 shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
          />
        </div>
      </div>

      {/* Password */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-sm font-semibold">
            Password
          </Label>
        </div>

        <div className="relative">
          <LockKeyhole className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            disabled={pendingState}
            className="h-12 rounded-xl border-border/70 bg-background/60 pl-11 shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
          />
        </div>
      </div>

      {/* Remember Me */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <Checkbox
            id="remember"
            disabled={pendingState}
            className="data-[state=checked]:border-brand data-[state=checked]:bg-brand"
          />
          <Label
            htmlFor="remember"
            className="cursor-pointer text-xs font-normal text-muted-foreground"
          >
            Remember me
          </Label>
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={pendingState}
        className="group h-12 w-full cursor-pointer rounded-xl bg-brand text-sm font-semibold text-brand-foreground shadow-lg shadow-brand/15 transition-all hover:brightness-95 active:scale-[0.99]"
      >
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            Sign in
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </Button>

      {/* Register Redirect */}
      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-brand underline-offset-4 hover:underline"
        >
          Sign up
        </Link>
      </p>

      {/* Google Signin Divider & Button */}
      <div className="relative flex items-center">
        <div className="h-px flex-1 bg-border" />
        <span className="px-4 text-xs font-medium text-muted-foreground">
          OR CONTINUE WITH
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <Button
        type="button"
        variant="outline"
        disabled={pendingState}
        onClick={handleGoogleSignin}
        className="h-12 w-full rounded-xl border-border/70 bg-background/60 font-semibold hover:bg-secondary"
      >
        <svg viewBox="0 0 48 48" className="size-5" aria-hidden="true">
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

      {/* One-Click Demo Access Section */}
      <div className="space-y-3 pt-2">
        <div className="relative flex items-center">
          <div className="h-px flex-1 bg-border" />
          <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            ONE-CLICK DEMO ACCESS
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Instant access with pre-configured reviewer credentials
        </p>

        <div className="space-y-2 pt-1">
          {DEMO_ACCOUNTS.map((account) => {
            const Icon = account.icon;
            const isThisLoading = demoLoadingRole === account.role;

            return (
              <button
                key={account.role}
                type="button"
                disabled={pendingState}
                onClick={() => handleDemoLogin(account)}
                aria-label={account.label}
                aria-busy={isThisLoading}
                className="group relative flex h-12 w-full cursor-pointer items-center justify-between rounded-xl border border-border/80 bg-card/60 px-4 text-sm font-semibold text-foreground backdrop-blur-sm transition-all duration-200 hover:border-brand/50 hover:bg-secondary/80 hover:shadow-sm active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <div className="flex items-center gap-2.5">
                  {isThisLoading ? (
                    <Loader2 className="size-4 animate-spin text-brand" />
                  ) : (
                    <Icon className="size-4 text-muted-foreground transition-colors group-hover:text-brand" />
                  )}
                  <span>
                    {isThisLoading ? `Signing in as ${account.badge}...` : account.label}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${account.badgeClass}`}
                >
                  {account.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </form>
  );
}
