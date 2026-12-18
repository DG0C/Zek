import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react"
import { availableProperties as defaultProperties } from "../data/properties"
import { initialInquiries } from "../data/inquiries"
import { zekAgents } from "../data/agents"
import {
  initialTours,
  initialApplications,
  initialPreferences,
  defaultSavedPropertyIds,
} from "../data/buyerRenterData"
import type {
  Agent,
  Property,
  InquiryMessage,
  InquiryReply,
  InquirySender,
  TourBooking,
  RentalApplication,
  BuyerRenterPreferences,
  UserAccount,
} from "../types"
import {
  assignAgentRequest,
  bookTourRequest,
  cancelTourRequest,
  clearUserToken,
  createInquiryRequest,
  createPropertyRequest,
  deleteInquiryRequest,
  deletePropertyRequest,
  fetchBootstrap,
  registerAgentRequest,
  replyToInquiryRequest,
  resetBackendRequest,
  setUserToken,
  submitApplicationRequest,
  toggleSavedPropertyRequest,
  updateInquiryStatusRequest,
  updatePreferencesRequest,
  updatePropertyRequest,
  userLoginRequest,
} from "../services/backendApi"

interface PropertyContextType {
  isBackendConnected: boolean
  currentUser: UserAccount | null
  isLoggedIn: boolean
  login: (userData: {
    name?: string
    email: string
    role?: "Buyer" | "Renter" | "Both"
  }) => void
  logout: () => void
  properties: Property[]
  agents: Agent[]
  messages: InquiryMessage[]
  unreadMessagesCount: number
  savedPropertyIds: number[]
  tours: TourBooking[]
  applications: RentalApplication[]
  preferences: BuyerRenterPreferences
  addProperty: (newProperty: Omit<Property, "id"> & { id?: number }) => Property
  updateProperty: (id: number, data: Partial<Property>) => void
  deleteProperty: (id: number) => void
  assignAgentToProperty: (propertyId: number, agentId: number | null) => void
  registerAgent: (agentData: {
    name: string
    role: string
    focus: string
    zones: string[]
    pin: string
    avatar?: string
  }) => Agent
  addMessage: (
    message: Omit<InquiryMessage, "id" | "createdAt" | "status" | "replies"> & {
      status?: InquiryMessage["status"]
    },
  ) => InquiryMessage
  updateMessageStatus: (id: string, status: InquiryMessage["status"]) => void
  replyToMessage: (id: string, text: string, sender?: InquirySender) => void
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

const STORAGE_KEY_PROPERTIES = "zek_properties_v2"
const STORAGE_KEY_INQUIRIES = "zek_inquiries_v2"
const STORAGE_KEY_SAVED = "zek_saved_properties_v1"
const STORAGE_KEY_TOURS = "zek_tours_v2"
const STORAGE_KEY_APPS = "zek_applications_v2"
const STORAGE_KEY_PREFS = "zek_preferences_v1"
const STORAGE_KEY_USER = "zek_user_session_v1"
const STORAGE_KEY_AGENTS = "zek_agents_v1"

const PropertyContext = createContext<PropertyContextType | null>(null)

export function PropertyProvider({ children }: { children: ReactNode }) {
  const [isBackendConnected, setIsBackendConnected] = useState(false)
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

  const [agents, setAgents] = useState<Agent[]>(() => {
    if (typeof window === "undefined") return zekAgents
    try {
      const stored = localStorage.getItem(STORAGE_KEY_AGENTS)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore
    }
    return zekAgents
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
      localStorage.setItem(STORAGE_KEY_AGENTS, JSON.stringify(agents))
    } catch {
      // ignore
    }
  }, [agents])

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
        const storedAgents = localStorage.getItem(STORAGE_KEY_AGENTS)
        if (storedAgents) setAgents(JSON.parse(storedAgents))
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
    return () => {
      window.removeEventListener("storage", handleSync)
    }
  }, [])

  // Hydrate initial state from backend API when available (falls back cleanly to localStorage offline)
  useEffect(() => {
    let active = true
    fetchBootstrap()
      .then((data) => {
        if (!active) return
        if (Array.isArray(data.properties)) setProperties(data.properties)
        if (Array.isArray(data.agents)) setAgents(data.agents)
        if (Array.isArray(data.messages)) setMessages(data.messages)
        if (Array.isArray(data.tours)) setTours(data.tours)
        if (Array.isArray(data.applications)) setApplications(data.applications)
        if (data.preferences) setPreferences(data.preferences)
        if (Array.isArray(data.savedPropertyIds))
          setSavedPropertyIds(data.savedPropertyIds)
        setIsBackendConnected(true)
      })
      .catch(() => {
        // Static-only or offline fallback remains active via localStorage
      })

    return () => {
      active = false
    }
  }, [])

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
      agent: newPropData.agent,
    }

    setProperties((prev) => [createdProperty, ...prev])
    void createPropertyRequest({ ...newPropData, id: nextId })
      .then(({ property }) => {
        setIsBackendConnected(true)
        setProperties((prev) =>
          prev.map((p) => (p.id === nextId ? property : p)),
        )
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
    return createdProperty
  }

  const updateProperty = (id: number, data: Partial<Property>) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p)),
    )
    void updatePropertyRequest(id, data)
      .then(({ property }) => {
        setIsBackendConnected(true)
        setProperties((prev) => prev.map((p) => (p.id === id ? property : p)))
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
  }

  const deleteProperty = (id: number) => {
    setProperties((prev) => prev.filter((p) => p.id !== id))
    void deletePropertyRequest(id)
      .then(() => {
        setIsBackendConnected(true)
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
  }

  const assignAgentToProperty = (
    propertyId: number,
    agentId: number | null,
  ) => {
    const selectedAgent =
      agentId !== null ? agents.find((a) => a.id === agentId) : undefined

    const assignedAgent: Property["agent"] = selectedAgent
      ? {
          id: selectedAgent.id,
          agentIdNumber: selectedAgent.agentIdNumber,
          name: selectedAgent.name,
          role: selectedAgent.role,
          avatar: selectedAgent.avatar,
        }
      : undefined

    setProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId ? { ...p, agent: assignedAgent } : p,
      ),
    )

    setTours((prev) =>
      prev.map((t) =>
        t.propertyId === propertyId
          ? {
              ...t,
              agentName: assignedAgent
                ? assignedAgent.name
                : "Pending Admin Assignment",
              agentAvatar: assignedAgent
                ? assignedAgent.avatar
                : "/zek-brand-logo.png",
            }
          : t,
      ),
    )

    setApplications((prev) =>
      prev.map((a) =>
        a.propertyId === propertyId
          ? {
              ...a,
              agentName: assignedAgent
                ? assignedAgent.name
                : "Pending Admin Assignment",
              agentAvatar: assignedAgent
                ? assignedAgent.avatar
                : "/zek-brand-logo.png",
            }
          : a,
      ),
    )

    void assignAgentRequest(propertyId, agentId)
      .then(({ property }) => {
        setIsBackendConnected(true)
        setProperties((prev) =>
          prev.map((p) => (p.id === propertyId ? property : p)),
        )
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
  }

  const registerAgent = (agentData: {
    name: string
    role: string
    focus: string
    zones: string[]
    pin: string
    avatar?: string
  }): Agent => {
    const nextId =
      agents.length > 0 ? Math.max(...agents.map((a) => a.id)) + 1 : 1
    const codeNumber = nextId * 101
    const newAgent: Agent = {
      id: nextId,
      agentIdNumber: `AKR-${codeNumber}`,
      pin: agentData.pin.trim() || "1234",
      name: agentData.name.trim(),
      role: agentData.role.trim() || "Verified ZEK Field Agent",
      focus: agentData.focus.trim() || "Residential Sales & Rentals",
      zones: agentData.zones.length > 0 ? agentData.zones : ["Akure Metro"],
      avatar:
        agentData.avatar?.trim() ||
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=300",
      rating: 5.0,
      reviewsCount: 0,
      activeListingsCount: 0,
      experience: "Verified ZEK Agent",
    }

    setAgents((prev) => [newAgent, ...prev])
    void registerAgentRequest(agentData)
      .then(({ agent }) => {
        setIsBackendConnected(true)
        setAgents((prev) => prev.map((a) => (a.id === newAgent.id ? agent : a)))
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
    return newAgent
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

    setMessages((prev) => [newMessage, ...prev])
    void createInquiryRequest(msgData)
      .then(({ inquiry }) => {
        setIsBackendConnected(true)
        setMessages((prev) =>
          prev.map((m) => (m.id === newMessage.id ? inquiry : m)),
        )
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
    return newMessage
  }

  const updateMessageStatus = (
    id: string,
    status: InquiryMessage["status"],
  ) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)))
    void updateInquiryStatusRequest(id, status)
      .then(({ inquiry }) => {
        setIsBackendConnected(true)
        setMessages((prev) => prev.map((m) => (m.id === id ? inquiry : m)))
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
  }

  const replyToMessage = (
    id: string,
    text: string,
    sender: InquirySender = "agent",
  ) => {
    if (!text.trim()) return
    const reply: InquiryReply = {
      id: `rep-${Date.now()}`,
      sender,
      text: text.trim(),
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status:
                sender === "agent" && m.status === "new"
                  ? "contacted" as const
                  : m.status,
              replies: [...(m.replies || []), reply],
            }
          : m,
      ),
    )

    void replyToInquiryRequest(id, text, sender)
      .then(({ inquiry }) => {
        setIsBackendConnected(true)
        setMessages((prev) => prev.map((m) => (m.id === id ? inquiry : m)))
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
  }

  const deleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id))
    void deleteInquiryRequest(id)
      .then(() => {
        setIsBackendConnected(true)
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
  }

  // Buyer / Renter Dashboard helpers
  const toggleSaveProperty = (id: number) => {
    setSavedPropertyIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
    void toggleSavedPropertyRequest(id)
      .then(({ savedPropertyIds: nextIds }) => {
        setIsBackendConnected(true)
        setSavedPropertyIds(nextIds)
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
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
    setTours((prev) => [newTour, ...prev])
    void bookTourRequest(tourData)
      .then(({ tour }) => {
        setIsBackendConnected(true)
        setTours((prev) => prev.map((t) => (t.id === newTour.id ? tour : t)))
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
    return newTour
  }

  const cancelTour = (id: string) => {
    setTours((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: "Cancelled" as const } : t,
      ),
    )
    void cancelTourRequest(id)
      .then(({ tour }) => {
        setIsBackendConnected(true)
        setTours((prev) => prev.map((t) => (t.id === id ? tour : t)))
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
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
    setApplications((prev) => [newApp, ...prev])
    void submitApplicationRequest(appData)
      .then(({ application }) => {
        setIsBackendConnected(true)
        setApplications((prev) =>
          prev.map((a) => (a.id === newApp.id ? application : a)),
        )
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
    return newApp
  }

  const updatePreferences = (prefs: Partial<BuyerRenterPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...prefs }))
    void updatePreferencesRequest(prefs)
      .then(({ preferences: updated }) => {
        setIsBackendConnected(true)
        setPreferences(updated)
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
  }

  const login = useCallback(
    (userData: {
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
      void userLoginRequest(userData)
        .then(({ token, user: serverUser }) => {
          setUserToken(token)
          setCurrentUser(serverUser)
          setIsBackendConnected(true)
        })
        .catch(() => {
          // Fallback persists in localStorage
        })
    },
    [],
  )

  const logout = useCallback(() => {
    setCurrentUser((prev) => (prev === null ? null : null))
    clearUserToken()
  }, [])

  const resetToDefaults = () => {
    setProperties(defaultProperties)
    setAgents(zekAgents)
    setMessages(initialInquiries)
    setSavedPropertyIds(defaultSavedPropertyIds)
    setTours(initialTours)
    setApplications(initialApplications)
    setPreferences(initialPreferences)
    setCurrentUser(null)
    clearUserToken()
    try {
      localStorage.setItem(
        STORAGE_KEY_PROPERTIES,
        JSON.stringify(defaultProperties),
      )
      localStorage.setItem(STORAGE_KEY_AGENTS, JSON.stringify(zekAgents))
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
    void resetBackendRequest()
      .then((data) => {
        setIsBackendConnected(true)
        setProperties(data.properties)
        setAgents(data.agents)
        setMessages(data.messages)
        setSavedPropertyIds(data.savedPropertyIds)
        setTours(data.tours)
        setApplications(data.applications)
        setPreferences(data.preferences)
      })
      .catch(() => {
        // Fallback persists in localStorage
      })
  }

  const unreadMessagesCount = messages.filter((m) => m.status === "new").length

  return (
    <PropertyContext.Provider
      value={{
        isBackendConnected,
        currentUser,
        isLoggedIn: currentUser !== null,
        login,
        logout,
        properties,
        agents,
        messages,
        unreadMessagesCount,
        savedPropertyIds,
        tours,
        applications,
        preferences,
        addProperty,
        updateProperty,
        deleteProperty,
        assignAgentToProperty,
        registerAgent,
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
