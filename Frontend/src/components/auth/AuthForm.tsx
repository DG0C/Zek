import type { FormEvent } from "react"
import Button from "../common/Button"
import Arrow from "../common/Arrow"

interface AuthFormProps {
  mode: "signin" | "signup"
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  isSubmitting?: boolean
  error?: string
  notice?: string
  onForgotPassword?: () => void
  onOpenLegal?: (doc: "terms" | "privacy") => void
}

export default function AuthForm({
  mode,
  onSubmit,
  isSubmitting = false,
  error,
  notice,
  onForgotPassword,
  onOpenLegal,
}: AuthFormProps) {
  return (
    <form className="auth-form" onSubmit={onSubmit}>
      {error && (
        <div className="auth-error" role="alert">
          {error}
        </div>
      )}
      {notice && (
        <div className="auth-notice" role="status">
          {notice}
        </div>
      )}
      {mode === "signup" && (
        <label>
          Full name
          <input
            autoComplete="name"
            name="name"
            placeholder="e.g. Adebayo Adeyemi"
            required
          />
        </label>
      )}
      <label>
        Email address
        <input
          autoComplete="email"
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
      </label>
      <label>
        <span>
          Password
          {mode === "signin" && (
            <button
              className="forgot-link"
              type="button"
              onClick={onForgotPassword}
            >
              Forgot password?
            </button>
          )}
        </span>
        <input
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          minLength={8}
          name="password"
          placeholder="At least 8 characters"
          required
          type="password"
        />
      </label>
      {mode === "signup" && (
        <label className="terms">
          <input required type="checkbox" />
          <span>
            I agree to the{" "}
            <a
              href="/contact"
              onClick={(e) => {
                if (onOpenLegal) {
                  e.preventDefault()
                  onOpenLegal("terms")
                }
              }}
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              href="/contact"
              onClick={(e) => {
                if (onOpenLegal) {
                  e.preventDefault()
                  onOpenLegal("privacy")
                }
              }}
            >
              Privacy Policy
            </a>
            .
          </span>
        </label>
      )}
      <Button className="auth-submit" disabled={isSubmitting} type="submit">
        {isSubmitting
          ? mode === "signup"
            ? "Creating account..."
            : "Signing in..."
          : mode === "signup"
            ? "Create account"
            : "Sign in"}{" "}
        <Arrow />
      </Button>
    </form>
  )
}
