import Button from "../common/Button"
import Arrow from "../common/Arrow"
import { ShieldIcon } from "../common/Icons"
import { useRouter } from "../../context/RouterContext"

interface AuthSuccessProps {
  mode: "signin" | "signup"
}

export default function AuthSuccess({ mode }: AuthSuccessProps) {
  const { navigate } = useRouter()

  return (
    <div className="auth-success" role="status">
      <span>
        <ShieldIcon />
      </span>
      <h3>
        {mode === "signup" ? "Your account is ready" : "You’re signed in"}
      </h3>
      <p>
        {mode === "signup"
          ? "Welcome to ZEK. Your investment dashboard is being prepared."
          : "Welcome back. Taking you to your investment dashboard."}
      </p>
      <Button className="auth-submit" onClick={() => navigate("/")}>
        Explore properties <Arrow />
      </Button>
    </div>
  )
}
