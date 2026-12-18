import { useState, useEffect, type FormEvent } from "react"
import Arrow from "../components/common/Arrow"
import NavLink from "../components/common/NavLink"
import AuthVisual from "../components/auth/AuthVisual"
import AuthForm from "../components/auth/AuthForm"
import AuthSuccess from "../components/auth/AuthSuccess"
import { useRouter } from "../context/RouterContext"
import { useProperties } from "../context/PropertyContext"
import {
  BackendHttpError,
  setUserToken,
  userLoginRequest,
  userRegisterRequest,
} from "../services/backendApi"

export default function AuthPage() {
  const { navigate, search } = useRouter()
  const { login } = useProperties()
  const [mode, setMode] = useState<"signin" | "signup">(() =>
    new URLSearchParams(search).get("mode") === "signin" ? "signin" : "signup",
  )
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")

  useEffect(() => {
    const nextMode =
      new URLSearchParams(search).get("mode") === "signin" ? "signin" : "signup"
    setMode(nextMode)
    setSubmitted(false)
    setError("")
    setNotice("")
  }, [search])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")
    setNotice("")

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") || "").trim()
    const email = String(formData.get("email") || "").trim()
    const password = String(formData.get("password") || "")

    if (!email || password.length < 8) {
      setError(
        "Please enter a valid email address and a password of at least 8 characters.",
      )
      return
    }

    if (mode === "signup" && !name) {
      setError("Please enter your full name to create an account.")
      return
    }

    setIsSubmitting(true)
    try {
      const response =
        mode === "signup"
          ? await userRegisterRequest({
              name,
              email,
              password,
              role: "Both",
            })
          : await userLoginRequest({ email, password })

      setUserToken(response.token)
      login(response.user)
      navigate("/dashboard")
    } catch (err) {
      if (err instanceof BackendHttpError) {
        setError(err.message)
      } else {
        setError(
          "Authentication service is temporarily unreachable. Please check your connection and try again.",
        )
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const switchMode = (nextMode: "signin" | "signup") => {
    setMode(nextMode)
    setSubmitted(false)
    setError("")
    setNotice("")
  }

  return (
    <main className="auth-page">
      <AuthVisual />

      <section className="auth-panel">
        <div className="auth-panel-inner">
          <NavLink className="auth-back" href="/">
            <Arrow /> Back to home
          </NavLink>
          <div className="auth-heading">
            <p className="section-kicker">Welcome to ZEK</p>
            <h2>
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </h2>
            <p>
              {mode === "signup"
                ? "No extra agent fee. Join now and live comfortably in one of our properties."
                : "Sign in to check an available home for you in ZEK."}
            </p>
          </div>

          <div
            className="auth-tabs"
            role="tablist"
            aria-label="Authentication options"
          >
            <button
              aria-selected={mode === "signin"}
              className={mode === "signin" ? "active" : ""}
              onClick={() => switchMode("signin")}
              role="tab"
              type="button"
            >
              Sign in
            </button>
            <button
              aria-selected={mode === "signup"}
              className={mode === "signup" ? "active" : ""}
              onClick={() => switchMode("signup")}
              role="tab"
              type="button"
            >
              Sign up
            </button>
          </div>

          {submitted ? (
            <AuthSuccess mode={mode} />
          ) : (
            <AuthForm
              error={error}
              isSubmitting={isSubmitting}
              mode={mode}
              notice={notice}
              onForgotPassword={() => {
                setError("")
                setNotice(
                  "For password assistance, contact ZEK Corporate Support at support@zek.ng or via the Contact page.",
                )
              }}
              onOpenLegal={(doc) => {
                setError("")
                setNotice(
                  doc === "terms"
                    ? "ZEK Terms of Service: All property inquiries and agent communications remain strictly inside the ZEK Web App with zero extra agent fees."
                    : "ZEK Privacy Policy: Your account details and saved homes are used only to coordinate verified inspections and applications.",
                )
              }}
              onSubmit={handleSubmit}
            />
          )}

          <p className="auth-switch">
            {mode === "signup" ? "Already have an account?" : "New to ZEK?"}
            <button
              onClick={() =>
                switchMode(mode === "signup" ? "signin" : "signup")
              }
              type="button"
            >
              {mode === "signup" ? "Sign in" : "Create an account"}
            </button>
          </p>

          <div className="auth-agent-redirect">
            <span>Are you a registered ZEK Housing agent?</span>
            <button type="button" onClick={() => navigate("/agent-portal")}>
              Sign in with Agent ID &amp; PIN &rarr;
            </button>
            <span style={{ marginTop: "6px" }}>
              Web App Owner or Platform Admin?
            </span>
            <button type="button" onClick={() => navigate("/admin")}>
              Open Owner / Admin Console &rarr;
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
