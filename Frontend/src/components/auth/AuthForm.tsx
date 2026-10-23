import type { FormEvent } from "react"
import Button from "../common/Button"
import Arrow from "../common/Arrow"

interface AuthFormProps {
  mode: "signin" | "signup"
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onGoogleAuth?: () => void
}

export default function AuthForm({
  mode,
  onSubmit,
  onGoogleAuth,
}: AuthFormProps) {
  return (
    <form className="auth-form" onSubmit={onSubmit}>
      {mode === "signup" && (
        <label>
          Full name
          <input
            autoComplete="name"
            name="name"
            placeholder="Alex Morgan"
            required
          />
        </label>
      )}
      <label>
        Email address
        <input
          autoComplete="email"
          name="email"
          placeholder="alex@example.com"
          required
          type="email"
        />
      </label>
      <label>
        <span>
          Password
          {mode === "signin" && (
            <button className="forgot-link" type="button">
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
            I agree to the <a href="#terms">Terms of Service</a> and{" "}
            <a href="#privacy">Privacy Policy</a>.
          </span>
        </label>
      )}
      <Button className="auth-submit" type="submit">
        {mode === "signup" ? "Create account" : "Sign in"} <Arrow />
      </Button>
      <div className="auth-divider">
        <span>or continue with</span>
      </div>
      <button className="google-button" type="button" onClick={onGoogleAuth}>
        <svg aria-hidden="true" height="18" viewBox="0 0 24 24" width="18">
          <path
            d="M21.8 12.2c0-.7-.1-1.5-.2-2.2H12v4.2h5.5a4.7 4.7 0 0 1-2 3.1V20h3.3c1.9-1.8 3-4.4 3-7.8Z"
            fill="#4285F4"
          />
          <path
            d="M12 22c2.7 0 5-.9 6.8-2.4l-3.3-2.6c-.9.6-2.1 1-3.5 1a6 6 0 0 1-5.6-4.2H3v2.7A10 10 0 0 0 12 22Z"
            fill="#34A853"
          />
          <path
            d="M6.4 13.8A6 6 0 0 1 6.1 12c0-.6.1-1.2.3-1.8V7.5H3A10 10 0 0 0 2 12c0 1.6.4 3.1 1 4.5l3.4-2.7Z"
            fill="#FBBC05"
          />
          <path
            d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9A9.8 9.8 0 0 0 3 7.5l3.4 2.7A6 6 0 0 1 12 6Z"
            fill="#EA4335"
          />
        </svg>
        Continue with Google
      </button>
    </form>
  )
}
