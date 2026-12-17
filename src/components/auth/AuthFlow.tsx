"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Mail,
  Plus,
  Smartphone,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/cn";
import { useAppState } from "@/lib/app-state";
import { LoFiBackground } from "./LoFiBackground";
import { PhotoCropModal } from "./PhotoCropModal";

type AuthStep =
  | "entry"
  | "existing-password"
  | "forgot-request"
  | "forgot-sent"
  | "new-password"
  | "otp"
  | "profile";

type EntryMode = "email" | "phone";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EXISTING_EMAILS = new Set(["aanya@example.com", "karina@creators.app"]);

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

export function AuthFlow() {
  const router = useRouter();
  const { updateProfile } = useAppState();

  const [step, setStep] = useState<AuthStep>("entry");
  const [mode, setMode] = useState<EntryMode>("email");

  // Entry fields
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");

  // Password fields
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [resentReset, setResentReset] = useState(false);

  // OTP fields
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [countdown, setCountdown] = useState(30);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Profile fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [pendingCropImage, setPendingCropImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (step !== "otp" || countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [step, countdown]);

  const handleEntrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "email") {
      const trimmed = email.trim();
      if (!EMAIL_REGEX.test(trimmed)) {
        setEmailError("Please enter a valid email address.");
        return;
      }
      setEmailError("");
      setPassword("");
      setPasswordError("");
      if (EXISTING_EMAILS.has(trimmed.toLowerCase())) {
        setStep("existing-password");
      } else {
        setStep("new-password");
      }
    } else {
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 10) {
        setPhoneError("Please enter a valid 10-digit mobile number.");
        return;
      }
      setPhoneError("");
      setOtp(["", "", "", "", "", ""]);
      setOtpError("");
      setCountdown(30);
      setStep("otp");
    }
  };

  const handleExistingLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || password === "wrong" || password.length < 4) {
      setPasswordError("Incorrect password. Please try again.");
      return;
    }
    setPasswordError("");
    updateProfile({
      email: email.trim() || "aanya@example.com",
      isFirstTimeUser: false,
    });
    router.push("/bookings");
  };

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSymbol = /[^a-zA-Z0-9]/.test(password);
    if (password.length < 8 || !hasLetter || !hasNumber || !hasSymbol) {
      setPasswordError(
        "Use 8+ characters with a mix of letters, numbers & symbols."
      );
      return;
    }
    setPasswordError("");
    setOtp(["", "", "", "", "", ""]);
    setOtpError("");
    setCountdown(30);
    setStep("otp");
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    setOtpError("");
    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ["", "", "", "", "", ""];
    pasted.split("").forEach((char, idx) => {
      next[idx] = char;
    });
    setOtp(next);
    setOtpError("");
    const focusIndex = Math.min(pasted.length, 5);
    otpRefs.current[focusIndex]?.focus();
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) return;
    if (code === "000000") {
      setOtpError("Incorrect code. Please check and try again.");
      return;
    }
    setOtpError("");
    setStep("profile");
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      setUploadError("Invalid file type. Please upload a PNG or JPG image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image must be smaller than 5MB.");
      return;
    }
    setUploadError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPendingCropImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
    if (!firstName.trim() || !cleanUsername) return;
    if (cleanUsername === "taken" || cleanUsername === "admin") {
      setUsernameError("This username is already taken.");
      return;
    }
    setUsernameError("");
    updateProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: cleanUsername,
      email: email.trim() || "new.creator@example.com",
      phone: phone ? `+91 ${phone}` : "+91 98765 43210",
      avatarUrl,
    });
    router.push("/onboarding/website");
  };

  const EmailChip = ({ value }: { value: string }) => (
    <div className="flex items-center justify-between rounded-lg bg-[#f3f2ef] px-3.5 py-2.5 text-[13px]">
      <span className="truncate font-medium text-gray-800">{value}</span>
      <button
        type="button"
        onClick={() => setStep("entry")}
        className="ml-3 shrink-0 font-semibold text-gray-900 hover:underline cursor-pointer"
      >
        Edit
      </button>
    </div>
  );

  const otpDestination =
    mode === "phone"
      ? `+91 ${phone || "98765 43210"}`
      : email || "new.creator@example.com";

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-10">
      <LoFiBackground />

      <section
        aria-label="Creator authentication"
        className="relative z-10 w-full max-w-[400px] rounded-2xl border border-gray-100 bg-white p-7 shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
      >
        {/* Step 3a: Entry (Email or Phone) */}
        {step === "entry" && (
          <div>
            <div className="flex flex-col items-center text-center">
              <div
                aria-hidden="true"
                className="h-11 w-11 rounded-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:6px_6px] bg-gray-100 border border-gray-200/60"
              />
              <h1 className="mt-4 text-[18px] font-semibold tracking-tight text-gray-900">
                Welcome to Creators.app
              </h1>
              <p className="mt-1 text-[12.5px] text-gray-500">
                Please sign in or sign up below.
              </p>
            </div>

            <form onSubmit={handleEntrySubmit} className="mt-6 space-y-3.5" noValidate>
              {mode === "email" ? (
                <Input
                  label="Email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                  value={email}
                  error={emailError}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError("");
                  }}
                  rightLabel={
                    <button
                      type="button"
                      onClick={() => {
                        setMode("phone");
                        setEmailError("");
                      }}
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-gray-700 hover:text-gray-900 cursor-pointer"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      Use Mobile Number
                    </button>
                  }
                />
              ) : (
                <Input
                  label="Mobile number"
                  type="tel"
                  autoComplete="tel"
                  placeholder="00000 00000"
                  prefix="+91"
                  value={phone}
                  error={phoneError}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (phoneError) setPhoneError("");
                  }}
                  rightLabel={
                    <button
                      type="button"
                      onClick={() => {
                        setMode("email");
                        setPhoneError("");
                      }}
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-gray-700 hover:text-gray-900 cursor-pointer"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Use Email
                    </button>
                  }
                />
              )}

              <Button
                type="submit"
                fullWidth
                disabled={
                  mode === "email"
                    ? email.trim().length === 0
                    : phone.replace(/\D/g, "").length === 0
                }
              >
                {mode === "email" ? "Continue with Email" : "Send Code"}
              </Button>
            </form>

            {mode === "email" && (
              <>
                <div className="my-5 border-t border-gray-100" />
                <div className="space-y-2.5">
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => setStep("profile")}
                  >
                    <GoogleIcon />
                    Sign in with Google
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => setStep("profile")}
                  >
                    <AppleIcon />
                    Sign in with Apple
                  </Button>
                </div>
                <p className="mt-4 text-center text-[11px] text-gray-400">
                  Tip: try <span className="font-medium text-gray-600">aanya@example.com</span> for existing account or any new email for sign-up.
                </p>
              </>
            )}
          </div>
        )}

        {/* Step 3b: Existing Account Password */}
        {step === "existing-password" && (
          <div>
            <button
              type="button"
              onClick={() => setStep("entry")}
              aria-label="Go back"
              className="mb-4 inline-flex items-center text-gray-500 hover:text-gray-900 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <EmailChip value={email || "aanya@example.com"} />

            <h1 className="mt-5 text-[17px] font-semibold text-gray-900">
              Enter your password
            </h1>
            <p className="mt-1 text-[12.5px] text-gray-500">
              Welcome back! Enter your password to continue.
            </p>

            <form onSubmit={handleExistingLogin} className="mt-4 space-y-3" noValidate>
              <Input
                aria-label="Password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                error={passwordError}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError("");
                }}
                suffix={
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                }
              />

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setResentReset(false);
                    setStep("forgot-request");
                  }}
                  className="text-[12px] font-semibold text-gray-900 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                fullWidth
                disabled={password.length === 0}
              >
                Log In
              </Button>
            </form>
          </div>
        )}

        {/* Step 3b-recovery-1: Reset Password Request */}
        {step === "forgot-request" && (
          <div>
            <button
              type="button"
              onClick={() => setStep("existing-password")}
              aria-label="Go back"
              className="mb-4 inline-flex items-center text-gray-500 hover:text-gray-900 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <EmailChip value={email || "aanya@example.com"} />

            <h1 className="mt-5 text-[17px] font-semibold text-gray-900">
              Reset your password
            </h1>
            <p className="mt-1 text-[12.5px] text-gray-500">
              We&apos;ll send a reset link to the email above.
            </p>

            <Button
              fullWidth
              className="mt-5"
              onClick={() => setStep("forgot-sent")}
            >
              Send Reset Link
            </Button>
          </div>
        )}

        {/* Step 3b-recovery-2: Check Your Inbox */}
        {step === "forgot-sent" && (
          <div>
            <button
              type="button"
              onClick={() => setStep("forgot-request")}
              aria-label="Go back"
              className="mb-4 inline-flex items-center text-gray-500 hover:text-gray-900 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <EmailChip value={email || "aanya@example.com"} />

            <h1 className="mt-5 text-[17px] font-semibold text-gray-900">
              Check your inbox
            </h1>
            <p className="mt-1 text-[12.5px] text-gray-500">
              We&apos;ve sent a password reset link to{" "}
              <span className="text-gray-700 font-medium">
                {email || "aanya@example.com"}
              </span>
              .
            </p>

            <Button
              fullWidth
              className="mt-5"
              onClick={() => setStep("existing-password")}
            >
              Back to Log In
            </Button>

            <p className="mt-3.5 text-[11.5px] text-gray-500">
              Didn&apos;t get it?{" "}
              <button
                type="button"
                onClick={() => setResentReset(true)}
                className="font-semibold text-gray-900 hover:underline cursor-pointer"
              >
                {resentReset ? "Reset link resent" : "Resend link"}
              </button>
            </p>
          </div>
        )}

        {/* Step 3c: New Account Creation */}
        {step === "new-password" && (
          <div>
            <button
              type="button"
              onClick={() => setStep("entry")}
              aria-label="Go back"
              className="mb-4 inline-flex items-center text-gray-500 hover:text-gray-900 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <EmailChip value={email || "new.creator@example.com"} />

            <h1 className="mt-5 text-[17px] font-semibold text-gray-900">
              Create a password
            </h1>
            <p className="mt-1 text-[12.5px] text-gray-500">
              You&apos;re creating a new Creators.app account.
            </p>

            <form onSubmit={handleCreateAccount} className="mt-4 space-y-4" noValidate>
              <Input
                aria-label="Create a password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a password"
                value={password}
                error={passwordError}
                helperText="Use 8+ characters with a mix of letters, numbers & symbols."
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError("");
                }}
                suffix={
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                }
              />

              <Button
                type="submit"
                fullWidth
                disabled={password.length === 0}
              >
                Create Account
              </Button>
            </form>
          </div>
        )}

        {/* Step 3e: OTP Verification */}
        {step === "otp" && (
          <div>
            <button
              type="button"
              onClick={() =>
                setStep(mode === "phone" ? "entry" : "new-password")
              }
              aria-label="Go back"
              className="mb-4 inline-flex items-center text-gray-500 hover:text-gray-900 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <h1 className="text-[17px] font-semibold text-gray-900">
              Enter verification code
            </h1>
            <p className="mt-1 text-[12.5px] text-gray-500">
              We sent a 6-digit code to {otpDestination}.
            </p>

            <form onSubmit={handleVerifyOtp} className="mt-5 space-y-4">
              <div
                className="flex items-center justify-between gap-2"
                role="group"
                aria-label="6-digit verification code"
              >
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      otpRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`Digit ${index + 1}`}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    onPaste={handleOtpPaste}
                    className={cn(
                      "h-12 w-11 rounded-lg border text-center text-[16px] font-semibold text-gray-900 transition-colors focus:outline-none focus:ring-2",
                      otpError
                        ? "border-red-500 focus:ring-red-500/20"
                        : "border-gray-200 focus:border-gray-900 focus:ring-gray-900/10"
                    )}
                  />
                ))}
              </div>

              {otpError && (
                <p role="alert" className="text-center text-[12px] text-red-600">
                  {otpError}
                </p>
              )}

              <p className="text-center text-[11.5px] text-gray-500">
                Didn&apos;t get a code?{" "}
                {countdown > 0 ? (
                  <span className="font-medium text-gray-800 tabular-nums">
                    Resend in 00:{String(countdown).padStart(2, "0")}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCountdown(30)}
                    className="font-semibold text-gray-900 hover:underline cursor-pointer"
                  >
                    Resend code
                  </button>
                )}
              </p>

              <Button
                type="submit"
                fullWidth
                disabled={otp.join("").length < 6}
              >
                Verify
              </Button>
            </form>
          </div>
        )}

        {/* Step 3f: Profile Completion */}
        {step === "profile" && (
          <div>
            <div className="text-center">
              <h1 className="text-[19px] font-semibold text-gray-900">
                Complete your profile
              </h1>
              <p className="mt-1 text-[12.5px] text-gray-500">
                This is how fans will see you.
              </p>

              <div className="mt-5 flex flex-col items-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg"
                  className="hidden"
                  onChange={handleAvatarFileChange}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Upload profile photo"
                  className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#dadada] text-gray-600 hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt="Profile avatar"
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-8 w-8 stroke-[1.5]" />
                  )}
                  <span className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#18181b] text-white ring-2 ring-white">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </button>
                {uploadError && (
                  <p role="alert" className="mt-2 text-[11.5px] text-red-600">
                    {uploadError}
                  </p>
                )}
              </div>
            </div>

            <form onSubmit={handleProfileSubmit} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="First Name"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
                <Input
                  label="Last Name"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>

              <Input
                label="Username"
                placeholder="Choose a username"
                value={username}
                error={usernameError}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (usernameError) setUsernameError("");
                }}
              />

              <p className="text-center text-[11.5px] text-gray-400">
                creators.app/{username.trim().toLowerCase() || "username"}
              </p>

              <Button
                type="submit"
                fullWidth
                disabled={!firstName.trim() || !username.trim()}
              >
                Continue
              </Button>
            </form>
          </div>
        )}
      </section>

      <PhotoCropModal
        open={Boolean(pendingCropImage)}
        imageSrc={pendingCropImage}
        onCancel={() => setPendingCropImage(null)}
        onSave={(croppedUrl) => {
          setAvatarUrl(croppedUrl);
          setPendingCropImage(null);
        }}
      />
    </main>
  );
}
