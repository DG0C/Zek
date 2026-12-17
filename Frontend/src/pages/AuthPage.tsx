import { useState, useEffect, type FormEvent } from "react"
import Arrow from "../components/common/Arrow"
import NavLink from "../components/common/NavLink"
import AuthVisual from "../components/auth/AuthVisual"
import AuthForm from "../components/auth/AuthForm"
import AuthSuccess from "../components/auth/AuthSuccess"
import { useRouter } from "../context/RouterContext"
import { useProperties } from "../context/PropertyContext"

export default function AuthPage() {
  const { navigate, search } = useRouter()
  const { login } = useProperties()
  const [mode, setMode] = useState<"signin" | "signup">(() =>
    new URLSearchParams(search).get("mode") === "signin" ? "signin" : "signup",
  )
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const nextMode =
      new URLSearchParams(search).get("mode") === "signin" ? "signin" : "signup"
    setMode(nextMode)
    setSubmitted(false)
  }, [search])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = formData.get("name") as string || "Alex Morgan"
    const email = formData.get("email") as string || "alex@example.com"

    login({
      name,
      email,
      role: "Both",
    })

    navigate("/dashboard")
  }

  const handleGoogleAuth = () => {
    login({
      name: "Alex Morgan",
      email: "alex.morgan@gmail.com",
      role: "Both",
    })
    navigate("/dashboard")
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
              onClick={() => {
                setMode("signin")
                setSubmitted(false)
              }}
              role="tab"
              type="button"
            >
              Sign in
            </button>
            <button
              aria-selected={mode === "signup"}
              className={mode === "signup" ? "active" : ""}
              onClick={() => {
                setMode("signup")
                setSubmitted(false)
              }}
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
              mode={mode}
              onSubmit={handleSubmit}
              onGoogleAuth={handleGoogleAuth}
            />
          )}

          <p className="auth-switch">
            {mode === "signup" ? "Already have an account?" : "New to ZEK?"}
            <button
              onClick={() => {
                setMode(mode === "signup" ? "signin" : "signup")
                setSubmitted(false)
              }}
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
