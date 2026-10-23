import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react"

interface RouterContextType {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextType>({
  path: window.location.pathname,
  navigate: () => {},
})

export function useRouter() {
  return useContext(RouterContext)
}

export default function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname)
    }

    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [])

  const navigate = (to: string) => {
    if (to.startsWith("#")) {
      const element = document.querySelector(to)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
      return
    }

    if (
      to.startsWith("http://") ||
      to.startsWith("https://") ||
      to.startsWith("mailto:")
    ) {
      window.location.href = to
      return
    }

    // Split path and hash/query if any
    const [pathname] = to.split("?")
    window.history.pushState({}, "", to)
    setPath(pathname || "/")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}
