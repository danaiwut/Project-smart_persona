"use client"

import type React from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Sparkles, Mail, ArrowLeft, Building2, User } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"

type Step = "details" | "otp"
type AccountType = "talent" | "company"

export default function SignUpPage() {
  const [step, setStep] = useState<Step>("details")
  const [accountType, setAccountType] = useState<AccountType>("talent")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [otp, setOtp] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }

    const supabase = createClient()
    setIsLoading(true)

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            full_name: fullName,
            account_type: accountType,
          },
        },
      })
      if (error) throw error
      setStep("otp")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (otp.length !== 6) {
      setError("Please enter the 6-digit code")
      return
    }

    const supabase = createClient()
    setIsLoading(true)

    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: "email",
      })
      if (error) throw error

      if (accountType === "company") {
        router.push("/auth/company-register")
      } else {
        router.push("/dashboard")
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid or expired code")
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendOtp = async () => {
    const supabase = createClient()
    setError(null)
    setIsLoading(true)
    try {
      const { error } = await supabase.auth.resend({ type: "signup", email })
      if (error) throw error
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to resend code")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-6 bg-[#faf8f5]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-[400px] w-[400px] rounded-full bg-[#8B5A2B]/8 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-[300px] w-[300px] rounded-full bg-[#c48c54]/8 blur-3xl" />
      </div>

      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold text-[#382418]">
            <Sparkles className="h-6 w-6 text-[#8B5A2B]" />
            Smart Persona
          </Link>
        </div>

        {step === "details" ? (
          <Card className="border border-[#e6d5c5] shadow-lg bg-white">
            <CardHeader className="space-y-3 text-center">
              <CardTitle className="text-2xl font-bold text-[#382418]">Create Your Account</CardTitle>
              <CardDescription className="text-[#8a6c57]">Start building your professional identity today</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignUp} className="space-y-5">
                {/* Account type selector */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-[#382418]">Account Type</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAccountType("talent")}
                      className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 text-sm transition-all ${
                        accountType === "talent"
                          ? "border-[#8B5A2B] bg-[#8B5A2B]/5 text-[#8B5A2B]"
                          : "border-[#e6d5c5] text-[#8a6c57] hover:border-[#8B5A2B]/40"
                      }`}
                    >
                      <User className="h-5 w-5" />
                      <span className="font-medium">Job Seeker</span>
                      <span className="text-xs opacity-70">Find jobs & showcase skills</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccountType("company")}
                      className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 text-sm transition-all ${
                        accountType === "company"
                          ? "border-[#8B5A2B] bg-[#8B5A2B]/5 text-[#8B5A2B]"
                          : "border-[#e6d5c5] text-[#8a6c57] hover:border-[#8B5A2B]/40"
                      }`}
                    >
                      <Building2 className="h-5 w-5" />
                      <span className="font-medium">Company</span>
                      <span className="text-xs opacity-70">Post jobs & find talent</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-sm font-medium text-[#382418]">Full Name</Label>
                    <Input id="fullName" type="text" placeholder="John Doe" required value={fullName}
                      onChange={(e) => setFullName(e.target.value)} className="h-11 border-[#e6d5c5] focus:border-[#8B5A2B]" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-[#382418]">Email Address</Label>
                    <Input id="email" type="email" placeholder="you@example.com" required value={email}
                      onChange={(e) => setEmail(e.target.value)} className="h-11 border-[#e6d5c5] focus:border-[#8B5A2B]" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-[#382418]">Password</Label>
                    <Input id="password" type="password" required value={password}
                      onChange={(e) => setPassword(e.target.value)} className="h-11 border-[#e6d5c5] focus:border-[#8B5A2B]"
                      placeholder="At least 8 characters" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-[#382418]">Confirm Password</Label>
                    <Input id="confirmPassword" type="password" required value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)} className="h-11 border-[#e6d5c5] focus:border-[#8B5A2B]" />
                  </div>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button type="submit" className="h-11 w-full bg-[#8B5A2B] hover:bg-[#7a4e25] text-white text-base font-medium" disabled={isLoading}>
                  {isLoading ? "Sending verification code..." : "Continue"}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-[#8a6c57]">
                  Already have an account?{" "}
                  <Link href="/auth/login" className="font-semibold text-[#8B5A2B] hover:underline">Sign in instead</Link>
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border border-[#e6d5c5] shadow-lg bg-white">
            <CardHeader className="space-y-3 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#8B5A2B]/10">
                <Mail className="h-8 w-8 text-[#8B5A2B]" />
              </div>
              <CardTitle className="text-2xl font-bold text-[#382418]">Verify Your Email</CardTitle>
              <CardDescription className="text-[#8a6c57]">
                Enter the 6-digit code sent to <span className="font-medium text-[#382418]">{email}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <div className="flex justify-center">
                  <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button type="submit" className="h-11 w-full bg-[#8B5A2B] hover:bg-[#7a4e25] text-white text-base font-medium" disabled={isLoading || otp.length !== 6}>
                  {isLoading ? "Verifying..." : "Verify & Continue"}
                </Button>

                <div className="text-center space-y-2">
                  <p className="text-sm text-[#8a6c57]">
                    Didn't receive the code?{" "}
                    <button type="button" onClick={handleResendOtp} disabled={isLoading}
                      className="font-semibold text-[#8B5A2B] hover:underline disabled:opacity-50">
                      Resend code
                    </button>
                  </p>
                  <button type="button" onClick={() => { setStep("details"); setOtp(""); setError(null) }}
                    className="flex items-center gap-1 text-sm text-[#8a6c57] hover:text-[#382418] mx-auto">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to details
                  </button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <p className="mt-6 text-center text-xs text-[#8a6c57]">
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  )
}
