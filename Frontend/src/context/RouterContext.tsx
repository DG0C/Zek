import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react"

interface RouterContextType {
  path: string
  search: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextType>({
  path: typeof window !== "undefined" ? window.location.pathname : "/",
  search: typeof window !== "undefined" ? window.location.search : "",
  navigate: () => {},
})

export function useRouter() {
  return useContext(RouterContext)
}

export default function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(window.location.pathname)
  const [search, setSearch] = useState(window.location.search)

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname)
      setSearch(window.location.search)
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

    // Split path and query if any
    const [pathname, queryString] = to.split("?")
    window.history.pushState({}, "", to)
    setPath(pathname || "/")
    setSearch(queryString ? `?${queryString}` : "")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <RouterContext.Provider value={{ path, search, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}
