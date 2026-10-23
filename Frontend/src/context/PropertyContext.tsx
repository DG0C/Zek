import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react"
import { availableProperties as defaultProperties } from "../data/properties"
import { initialInquiries } from "../data/inquiries"
import {
  initialTours,
  initialApplications,
  initialPreferences,
  defaultSavedPropertyIds,
} from "../data/buyerRenterData"
import type {
  Property,
  InquiryMessage,
  InquiryReply,
  TourBooking,
  RentalApplication,
  BuyerRenterPreferences,
  UserAccount,
} from "../types"

interface PropertyContextType {
  currentUser: UserAccount | null
  isLoggedIn: boolean
  login: (userData: {
    name?: string
    email: string
    role?: "Buyer" | "Renter" | "Both"
  }) => void
  logout: () => void
  properties: Property[]
  messages: InquiryMessage[]
  unreadMessagesCount: number
  savedPropertyIds: number[]
  tours: TourBooking[]
  applications: RentalApplication[]
  preferences: BuyerRenterPreferences
  addProperty: (newProperty: Omit<Property, "id"> & { id?: number }) => Property
  updateProperty: (id: number, data: Partial<Property>) => void
  deleteProperty: (id: number) => void
  addMessage: (
    message: Omit<InquiryMessage, "id" | "createdAt" | "status" | "replies"> & {
      status?: InquiryMessage["status"]
    },
  ) => InquiryMessage
  updateMessageStatus: (id: string, status: InquiryMessage["status"]) => void
  replyToMessage: (id: string, text: string) => void
  deleteMessage: (id: string) => void
  toggleSaveProperty: (id: number) => void
  isPropertySaved: (id: number) => boolean
  bookTour: (tour: Omit<TourBooking, "id" | "status">) => TourBooking
  cancelTour: (id: string) => void
  submitApplication: (
    app: Omit<RentalApplication, "id" | "status" | "currentStep">,
  ) => RentalApplication
  updatePreferences: (prefs: Partial<BuyerRenterPreferences>) => void
  resetToDefaults: () => void
}

const STORAGE_KEY_PROPERTIES = "zek_properties_v1"
const STORAGE_KEY_INQUIRIES = "zek_inquiries_v1"
const STORAGE_KEY_SAVED = "zek_saved_properties_v1"
const STORAGE_KEY_TOURS = "zek_tours_v1"
const STORAGE_KEY_APPS = "zek_applications_v1"
const STORAGE_KEY_PREFS = "zek_preferences_v1"
const STORAGE_KEY_USER = "zek_user_session_v1"
const SYNC_EVENT = "zek_sync_event"

const PropertyContext = createContext<PropertyContextType | null>(null)

export function PropertyProvider({ children }: { children: ReactNode }) {
  const [properties, setProperties] = useState<Property[]>(() => {
    if (typeof window === "undefined") return defaultProperties
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PROPERTIES)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore
    }
    return defaultProperties
  })

  const [messages, setMessages] = useState<InquiryMessage[]>(() => {
    if (typeof window === "undefined") return initialInquiries
    try {
      const stored = localStorage.getItem(STORAGE_KEY_INQUIRIES)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore
    }
    return initialInquiries
  })

  const [savedPropertyIds, setSavedPropertyIds] = useState<number[]>(() => {
    if (typeof window === "undefined") return defaultSavedPropertyIds
    try {
      const stored = localStorage.getItem(STORAGE_KEY_SAVED)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore
    }
    return defaultSavedPropertyIds
  })

  const [tours, setTours] = useState<TourBooking[]>(() => {
    if (typeof window === "undefined") return initialTours
    try {
      const stored = localStorage.getItem(STORAGE_KEY_TOURS)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore
    }
    return initialTours
  })

  const [applications, setApplications] = useState<RentalApplication[]>(() => {
    if (typeof window === "undefined") return initialApplications
    try {
      const stored = localStorage.getItem(STORAGE_KEY_APPS)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore
    }
    return initialApplications
  })

  const [preferences, setPreferences] = useState<BuyerRenterPreferences>(() => {
    if (typeof window === "undefined") return initialPreferences
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PREFS)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed) return parsed
      }
    } catch {
      // ignore
    }
    return initialPreferences
  })

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROPERTIES, JSON.stringify(properties))
    } catch {
      // ignore
    }
  }, [properties])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(messages))
    } catch {
      // ignore
    }
  }, [messages])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(savedPropertyIds))
    } catch {
      // ignore
    }
  }, [savedPropertyIds])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TOURS, JSON.stringify(tours))
    } catch {
      // ignore
    }
  }, [tours])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applications))
    } catch {
      // ignore
    }
  }, [applications])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(preferences))
    } catch {
      // ignore
    }
  }, [preferences])

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    if (typeof window === "undefined") return null
    try {
      const stored = localStorage.getItem(STORAGE_KEY_USER)
      if (stored) return JSON.parse(stored)
    } catch {
      // ignore
    }
    return null
  })

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(currentUser))
      } else {
        localStorage.removeItem(STORAGE_KEY_USER)
      }
    } catch {
      // ignore
    }
  }, [currentUser])

  // Cross-tab and in-tab event listener
  useEffect(() => {
    const handleSync = () => {
      try {
        const storedProps = localStorage.getItem(STORAGE_KEY_PROPERTIES)
        if (storedProps) setProperties(JSON.parse(storedProps))
        const storedInqs = localStorage.getItem(STORAGE_KEY_INQUIRIES)
        if (storedInqs) setMessages(JSON.parse(storedInqs))
        const storedSaved = localStorage.getItem(STORAGE_KEY_SAVED)
        if (storedSaved) setSavedPropertyIds(JSON.parse(storedSaved))
        const storedTours = localStorage.getItem(STORAGE_KEY_TOURS)
        if (storedTours) setTours(JSON.parse(storedTours))
        const storedApps = localStorage.getItem(STORAGE_KEY_APPS)
        if (storedApps) setApplications(JSON.parse(storedApps))
        const storedPrefs = localStorage.getItem(STORAGE_KEY_PREFS)
        if (storedPrefs) setPreferences(JSON.parse(storedPrefs))
        const storedUser = localStorage.getItem(STORAGE_KEY_USER)
        if (storedUser) {
          setCurrentUser(JSON.parse(storedUser))
        } else {
          setCurrentUser(null)
        }
      } catch {
        // ignore
      }
    }

    window.addEventListener("storage", handleSync)
    window.addEventListener(SYNC_EVENT, handleSync)
    return () => {
      window.removeEventListener("storage", handleSync)
      window.removeEventListener(SYNC_EVENT, handleSync)
    }
  }, [])

  const triggerSync = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(SYNC_EVENT))
    }
  }

  const addProperty = (
    newPropData: Omit<Property, "id"> & { id?: number },
  ): Property => {
    const nextId =
      newPropData.id ||
      (properties.length > 0 ? Math.max(...properties.map((p) => p.id)) + 1 : 1)

    const createdProperty: Property = {
      ...newPropData,
      id: nextId,
      status: newPropData.status || "Available",
      purpose: newPropData.purpose || "For Sale",
      dateAdded: new Date().toISOString(),
      agent: newPropData.agent || {
        name: "Engr. Damilola Alabi",
        role: "Senior Real Estate Consultant — Akure Metro",
        phone: "+234 803 214 5590",
        avatar:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
      },
    }

    setProperties((prev) => {
      const updated = [createdProperty, ...prev]
      try {
        localStorage.setItem(STORAGE_KEY_PROPERTIES, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
    return createdProperty
  }

  const updateProperty = (id: number, data: Partial<Property>) => {
    setProperties((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, ...data } : p))
      try {
        localStorage.setItem(STORAGE_KEY_PROPERTIES, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
  }

  const deleteProperty = (id: number) => {
    setProperties((prev) => {
      const updated = prev.filter((p) => p.id !== id)
      try {
        localStorage.setItem(STORAGE_KEY_PROPERTIES, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
  }

  const addMessage = (
    msgData: Omit<InquiryMessage, "id" | "createdAt" | "status" | "replies"> & {
      status?: InquiryMessage["status"]
    },
  ): InquiryMessage => {
    const newMessage: InquiryMessage = {
      ...msgData,
      id: `inq-${Date.now()}`,
      status: msgData.status || "new",
      createdAt: new Date().toISOString(),
      replies: [],
    }

    setMessages((prev) => {
      const updated = [newMessage, ...prev]
      try {
        localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
    return newMessage
  }

  const updateMessageStatus = (
    id: string,
    status: InquiryMessage["status"],
  ) => {
    setMessages((prev) => {
      const updated = prev.map((m) => (m.id === id ? { ...m, status } : m))
      try {
        localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
  }

  const replyToMessage = (id: string, text: string) => {
    if (!text.trim()) return
    const reply: InquiryReply = {
      id: `rep-${Date.now()}`,
      sender: "agent",
      text: text.trim(),
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => {
      const updated = prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status: m.status === "new" ? "contacted" as const : m.status,
              replies: [...(m.replies || []), reply],
            }
          : m,
      )
      try {
        localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
  }

  const deleteMessage = (id: string) => {
    setMessages((prev) => {
      const updated = prev.filter((m) => m.id !== id)
      try {
        localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
  }

  // Buyer / Renter Dashboard helpers
  const toggleSaveProperty = (id: number) => {
    setSavedPropertyIds((prev) => {
      const exists = prev.includes(id)
      const updated = exists
        ? prev.filter((item) => item !== id)
        : [...prev, id]
      try {
        localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
  }

  const isPropertySaved = (id: number) => savedPropertyIds.includes(id)

  const bookTour = (
    tourData: Omit<TourBooking, "id" | "status">,
  ): TourBooking => {
    const newTour: TourBooking = {
      ...tourData,
      id: `tour-${Date.now()}`,
      status: "Confirmed",
    }
    setTours((prev) => {
      const updated = [newTour, ...prev]
      try {
        localStorage.setItem(STORAGE_KEY_TOURS, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
    return newTour
  }

  const cancelTour = (id: string) => {
    setTours((prev) => {
      const updated = prev.map((t) =>
        t.id === id ? { ...t, status: "Cancelled" as const } : t,
      )
      try {
        localStorage.setItem(STORAGE_KEY_TOURS, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
  }

  const submitApplication = (
    appData: Omit<RentalApplication, "id" | "status" | "currentStep">,
  ): RentalApplication => {
    const newApp: RentalApplication = {
      ...appData,
      id: `app-${Date.now()}`,
      status: "Submitted",
      currentStep: 1,
    }
    setApplications((prev) => {
      const updated = [newApp, ...prev]
      try {
        localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
    return newApp
  }

  const updatePreferences = (prefs: Partial<BuyerRenterPreferences>) => {
    setPreferences((prev) => {
      const updated = { ...prev, ...prefs }
      try {
        localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(updated))
      } catch {
        // ignore
      }
      return updated
    })
    triggerSync()
  }

  const login = (userData: {
    name?: string
    email: string
    role?: "Buyer" | "Renter" | "Both"
  }) => {
    const user: UserAccount = {
      name: userData.name || "Alex Morgan",
      email: userData.email,
      role: userData.role || "Both",
    }
    setCurrentUser(user)
    try {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user))
    } catch {
      // ignore
    }
    triggerSync()
  }

  const logout = () => {
    setCurrentUser(null)
    try {
      localStorage.removeItem(STORAGE_KEY_USER)
    } catch {
      // ignore
    }
    triggerSync()
  }

  const resetToDefaults = () => {
    setProperties(defaultProperties)
    setMessages(initialInquiries)
    setSavedPropertyIds(defaultSavedPropertyIds)
    setTours(initialTours)
    setApplications(initialApplications)
    setPreferences(initialPreferences)
    setCurrentUser(null)
    try {
      localStorage.setItem(
        STORAGE_KEY_PROPERTIES,
        JSON.stringify(defaultProperties),
      )
      localStorage.setItem(
        STORAGE_KEY_INQUIRIES,
        JSON.stringify(initialInquiries),
      )
      localStorage.setItem(
        STORAGE_KEY_SAVED,
        JSON.stringify(defaultSavedPropertyIds),
      )
      localStorage.setItem(STORAGE_KEY_TOURS, JSON.stringify(initialTours))
      localStorage.setItem(
        STORAGE_KEY_APPS,
        JSON.stringify(initialApplications),
      )
      localStorage.setItem(
        STORAGE_KEY_PREFS,
        JSON.stringify(initialPreferences),
      )
      localStorage.removeItem(STORAGE_KEY_USER)
    } catch {
      // ignore
    }
    triggerSync()
  }

  const unreadMessagesCount = messages.filter((m) => m.status === "new").length

  return (
    <PropertyContext.Provider
      value={{
        currentUser,
        isLoggedIn: currentUser !== null,
        login,
        logout,
        properties,
        messages,
        unreadMessagesCount,
        savedPropertyIds,
        tours,
        applications,
        preferences,
        addProperty,
        updateProperty,
        deleteProperty,
        addMessage,
        updateMessageStatus,
        replyToMessage,
        deleteMessage,
        toggleSaveProperty,
        isPropertySaved,
        bookTour,
        cancelTour,
        submitApplication,
        updatePreferences,
        resetToDefaults,
      }}
    >
      {children}
    </PropertyContext.Provider>
  )
}

export function useProperties() {
  const context = useContext(PropertyContext)
  if (!context) {
    throw new Error("useProperties must be used within a PropertyProvider")
  }
  return context
}
