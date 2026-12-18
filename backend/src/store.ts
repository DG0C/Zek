import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { hashSecret, verifySecret } from "./auth.js"
import { createInitialDatabase } from "./seed.js"
import type {
  AdminAccount,
  Agent,
  AuthRole,
  BootstrapPayload,
  BuyerRenterPreferences,
  DatabaseSchema,
  InquiryMessage,
  InquiryReply,
  InquirySender,
  NewAgentPayload,
  OfficeContact,
  Property,
  PublicAgent,
  RentalApplication,
  StoredUserAccount,
  TourBooking,
  UserAccount,
} from "./types.js"

const srcDir = path.dirname(fileURLToPath(import.meta.url))
const backendRoot = path.resolve(srcDir, "..")
const PRIMARY_DB_PATH = path.resolve(backendRoot, "data/db.json")
const TMP_DB_PATH = path.join(os.tmpdir(), "zek-backend-db.json")

const VALID_ADMIN_IDS = new Set(["ADMIN-001", "OWNER@ZEK.NG", "ADMIN@ZEK.NG"])
const FALLBACK_AGENT_AVATAR =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=300"

function toPublicAgent(agent: Agent): PublicAgent {
  const { pin: _pin, ...publicFields } = agent
  return publicFields
}

function toPublicUser(user: StoredUserAccount): UserAccount {
  const { passwordHash: _pw, createdAt: _createdAt, ...publicFields } = user
  return publicFields
}

interface AgentAuthResult {
  agent?: PublicAgent
  error?: string
}

interface AdminAuthResult {
  admin?: AdminAccount
  error?: string
}

interface UserAuthResult {
  user?: UserAccount
  error?: string
  status?: number
}

interface WritablePathResult {
  filePath: string
  mode: "disk" | "memory"
}

interface StorageInfo {
  storageMode: string
  storagePath: string
}

export class BackendStore {
  private db: DatabaseSchema
  private storagePath: string
  private readonly mode: "disk" | "memory"

  constructor() {
    const resolved = this.resolveWritablePath()
    this.storagePath = resolved.filePath
    this.mode = resolved.mode
    this.db = this.loadDatabase()
  }

  private resolveWritablePath(): WritablePathResult {
    for (const candidate of [PRIMARY_DB_PATH, TMP_DB_PATH]) {
      try {
        fs.mkdirSync(path.dirname(candidate), { recursive: true })
        fs.accessSync(path.dirname(candidate), fs.constants.W_OK)
        return { filePath: candidate, mode: "disk" }
      } catch {
        // Read-only filesystem (e.g. serverless source dir) -> fall through to /tmp or memory
      }
    }
    return { filePath: "memory", mode: "memory" }
  }

  private sanitizeDatabase(raw: DatabaseSchema): DatabaseSchema {
    const seed = createInitialDatabase()
    return {
      properties: Array.isArray(raw.properties)
        ? raw.properties
        : seed.properties,
      // Enforce web-app-only policy: strip any legacy off-platform agent contact fields
      agents: Array.isArray(raw.agents)
        ? raw.agents.map((a) => ({
            id: a.id,
            agentIdNumber: a.agentIdNumber,
            pin: a.pin,
            name: a.name,
            role: a.role,
            avatar: a.avatar,
            focus: a.focus,
            zones: Array.isArray(a.zones) ? a.zones : ["Akure Metro"],
            rating: typeof a.rating === "number" ? a.rating : 5.0,
            reviewsCount:
              typeof a.reviewsCount === "number" ? a.reviewsCount : 0,
            activeListingsCount:
              typeof a.activeListingsCount === "number"
                ? a.activeListingsCount
                : 0,
            experience: a.experience || "Verified ZEK Agent",
            bio: a.bio,
          }))
        : seed.agents,
      inquiries: Array.isArray(raw.inquiries) ? raw.inquiries : seed.inquiries,
      tours: Array.isArray(raw.tours) ? raw.tours : seed.tours,
      applications: Array.isArray(raw.applications)
        ? raw.applications
        : seed.applications,
      preferences: raw.preferences || seed.preferences,
      savedPropertyIds: Array.isArray(raw.savedPropertyIds)
        ? raw.savedPropertyIds
        : seed.savedPropertyIds,
      users: Array.isArray(raw.users) ? raw.users : [],
      officeContact: raw.officeContact || seed.officeContact,
    }
  }

  private loadDatabase(): DatabaseSchema {
    if (this.mode === "disk" && fs.existsSync(this.storagePath)) {
      try {
        const parsed = JSON.parse(
          fs.readFileSync(this.storagePath, "utf-8"),
        ) as DatabaseSchema
        return this.sanitizeDatabase(parsed)
      } catch {
        // Corrupt file falls back cleanly to seed
      }
    }
    return createInitialDatabase()
  }

  private persist(): void {
    if (this.mode !== "disk") return
    try {
      fs.mkdirSync(path.dirname(this.storagePath), { recursive: true })
      fs.writeFileSync(
        this.storagePath,
        JSON.stringify(this.db, null, 2),
        "utf-8",
      )
    } catch {
      // Keep running in-memory if write fails
    }
  }

  getStorageInfo(): StorageInfo {
    return {
      storageMode: this.mode,
      storagePath: this.storagePath,
    }
  }

  getBootstrap(): BootstrapPayload {
    return {
      properties: this.db.properties,
      agents: this.db.agents.map(toPublicAgent),
      messages: this.db.inquiries,
      tours: this.db.tours,
      applications: this.db.applications,
      preferences: this.db.preferences,
      savedPropertyIds: this.db.savedPropertyIds,
      officeContact: this.db.officeContact,
    }
  }

  getOfficeContact(): OfficeContact {
    return this.db.officeContact
  }

  getProperties(): Property[] {
    return this.db.properties
  }

  getPropertyById(id: number): Property | undefined {
    return this.db.properties.find((p) => p.id === id)
  }

  createProperty(
    newPropData: Omit<Property, "id"> & { id?: number },
    callerRole: AuthRole,
  ): Property {
    const nextId =
      newPropData.id ||
      (this.db.properties.length > 0
        ? Math.max(...this.db.properties.map((p) => p.id)) + 1
        : 1)

    // Only owner/admin may assign an agent directly on upload
    const assignedAgent = callerRole === "admin" ? newPropData.agent : undefined

    const createdProperty: Property = {
      ...newPropData,
      id: nextId,
      status: newPropData.status || "Available",
      purpose: newPropData.purpose || "For Sale",
      dateAdded: new Date().toISOString(),
      agent: assignedAgent,
    }

    this.db.properties = [createdProperty, ...this.db.properties]
    this.persist()
    return createdProperty
  }

  updateProperty(
    id: number,
    data: Partial<Property>,
    callerRole: AuthRole,
  ): Property | null {
    const index = this.db.properties.findIndex((p) => p.id === id)
    if (index === -1) return null

    const safePatch: Partial<Property> = { ...data }
    if (callerRole !== "admin") {
      delete safePatch.agent
    }

    const updated: Property = {
      ...this.db.properties[index],
      ...safePatch,
      id,
    }
    this.db.properties[index] = updated
    this.persist()
    return updated
  }

  deleteProperty(id: number): boolean {
    const before = this.db.properties.length
    this.db.properties = this.db.properties.filter((p) => p.id !== id)
    const deleted = this.db.properties.length !== before
    if (deleted) this.persist()
    return deleted
  }

  assignAgentToProperty(
    propertyId: number,
    agentId: number | null,
  ): Property | null {
    const propertyIndex = this.db.properties.findIndex(
      (p) => p.id === propertyId,
    )
    if (propertyIndex === -1) return null

    const selectedAgent =
      agentId !== null
        ? this.db.agents.find((a) => a.id === agentId)
        : undefined

    if (agentId !== null && !selectedAgent) {
      return null
    }

    const assignedAgent: Property["agent"] = selectedAgent
      ? {
          id: selectedAgent.id,
          agentIdNumber: selectedAgent.agentIdNumber,
          name: selectedAgent.name,
          role: selectedAgent.role,
          avatar: selectedAgent.avatar,
        }
      : undefined

    const updatedProperty: Property = {
      ...this.db.properties[propertyIndex],
      agent: assignedAgent,
    }
    this.db.properties[propertyIndex] = updatedProperty

    this.db.tours = this.db.tours.map((t) =>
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
    )

    this.db.applications = this.db.applications.map((a) =>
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
    )

    this.persist()
    return updatedProperty
  }

  getAgents(): PublicAgent[] {
    return this.db.agents.map(toPublicAgent)
  }

  authenticateAgent(agentIdInput: string, pin: string): AgentAuthResult {
    const cleanId = agentIdInput.trim().toUpperCase()
    const cleanPin = pin.trim()

    if (!cleanId || !cleanPin) {
      return { error: "Please enter both Agent ID Number and Security PIN." }
    }

    const foundAgent = this.db.agents.find(
      (a) =>
        a.agentIdNumber.toUpperCase() === cleanId ||
        cleanId === a.id.toString() ||
        cleanId === `AKR-${a.id}`,
    )

    if (!foundAgent) {
      return {
        error: `Agent ID "${cleanId}" was not found. Please verify your credentials.`,
      }
    }

    const pinMatches = foundAgent.pin.includes(":")
      ? verifySecret(cleanPin, foundAgent.pin)
      : foundAgent.pin === cleanPin

    if (!pinMatches) {
      return { error: "Incorrect Security PIN. Please try again." }
    }

    return { agent: toPublicAgent(foundAgent) }
  }

  registerAgent(agentData: NewAgentPayload): PublicAgent {
    const nextId =
      this.db.agents.length > 0
        ? Math.max(...this.db.agents.map((a) => a.id)) + 1
        : 1
    const codeNumber = nextId * 101
    const plainPin = agentData.pin.trim() || "1234"

    const newAgent: Agent = {
      id: nextId,
      agentIdNumber: `AKR-${codeNumber}`,
      pin: hashSecret(plainPin),
      name: agentData.name.trim(),
      role: agentData.role.trim() || "Verified ZEK Field Agent",
      focus: agentData.focus.trim() || "Residential Sales & Rentals",
      zones: agentData.zones.length > 0 ? agentData.zones : ["Akure Metro"],
      avatar: agentData.avatar?.trim() || FALLBACK_AGENT_AVATAR,
      rating: 5.0,
      reviewsCount: 0,
      activeListingsCount: 0,
      experience: "Verified ZEK Agent",
    }

    this.db.agents = [newAgent, ...this.db.agents]
    this.persist()
    return toPublicAgent(newAgent)
  }

  authenticateAdmin(
    adminIdInput: string,
    passcodeInput: string,
  ): AdminAuthResult {
    const cleanId = adminIdInput.trim().toUpperCase()
    const cleanPass = passcodeInput.trim()
    const expectedPasscode = process.env.ZEK_ADMIN_PASSCODE || "2026"

    if (!VALID_ADMIN_IDS.has(cleanId) || cleanPass !== expectedPasscode) {
      return { error: "Invalid Owner / Admin ID or Security Passcode." }
    }

    return {
      admin: {
        id: "ADMIN-001",
        name: "ZEK Web App Owner",
        role: "Super Admin & Operations Owner",
      },
    }
  }

  registerUser(userData: {
    name: string
    email: string
    password: string
    role?: "Buyer" | "Renter" | "Both"
  }): UserAuthResult {
    const cleanName = userData.name.trim()
    const normalizedEmail = userData.email.trim().toLowerCase()
    const password = userData.password

    if (!cleanName || !normalizedEmail || password.length < 8) {
      return {
        status: 400,
        error:
          "Full name, valid email, and a password of at least 8 characters are required.",
      }
    }

    const exists = this.db.users.some(
      (u) => u.email.toLowerCase() === normalizedEmail,
    )
    if (exists) {
      return {
        status: 409,
        error:
          "An account with this email already exists. Please sign in instead.",
      }
    }

    const storedUser: StoredUserAccount = {
      name: cleanName,
      email: normalizedEmail,
      role: userData.role || "Both",
      passwordHash: hashSecret(password),
      createdAt: new Date().toISOString(),
    }

    this.db.users.push(storedUser)
    this.persist()
    return { user: toPublicUser(storedUser) }
  }

  authenticateUser(credentials: {
    email: string
    password: string
  }): UserAuthResult {
    const normalizedEmail = credentials.email.trim().toLowerCase()
    const password = credentials.password

    if (!normalizedEmail || !password) {
      return {
        status: 400,
        error: "Email address and password are required.",
      }
    }

    const existing = this.db.users.find(
      (u) => u.email.toLowerCase() === normalizedEmail,
    )
    if (!existing || !existing.passwordHash) {
      return {
        status: 401,
        error:
          "Invalid email or password. If you are new to ZEK, please create an account first.",
      }
    }

    if (!verifySecret(password, existing.passwordHash)) {
      return {
        status: 401,
        error: "Invalid email or password.",
      }
    }

    return { user: toPublicUser(existing) }
  }

  getInquiries(): InquiryMessage[] {
    return this.db.inquiries
  }

  createInquiry(
    msgData: Omit<InquiryMessage, "id" | "createdAt" | "status" | "replies"> & {
      status?: InquiryMessage["status"]
    },
  ): InquiryMessage {
    const newMessage: InquiryMessage = {
      ...msgData,
      id: `inq-${Date.now()}`,
      status: msgData.status || "new",
      createdAt: new Date().toISOString(),
      replies: [],
    }
    this.db.inquiries = [newMessage, ...this.db.inquiries]
    this.persist()
    return newMessage
  }

  updateInquiryStatus(
    id: string,
    status: InquiryMessage["status"],
  ): InquiryMessage | null {
    const index = this.db.inquiries.findIndex((m) => m.id === id)
    if (index === -1) return null
    const updated: InquiryMessage = {
      ...this.db.inquiries[index],
      status,
    }
    this.db.inquiries[index] = updated
    this.persist()
    return updated
  }

  replyToInquiry(
    id: string,
    text: string,
    sender: InquirySender = "agent",
  ): InquiryMessage | null {
    const cleanText = text.trim()
    if (!cleanText) return null
    const index = this.db.inquiries.findIndex((m) => m.id === id)
    if (index === -1) return null

    const reply: InquiryReply = {
      id: `rep-${Date.now()}`,
      sender,
      text: cleanText,
      timestamp: new Date().toISOString(),
    }

    const current = this.db.inquiries[index]
    const nextStatus =
      sender === "agent" && current.status === "new"
        ? "contacted" as const
        : current.status

    const updated: InquiryMessage = {
      ...current,
      status: nextStatus,
      replies: [...(current.replies || []), reply],
    }
    this.db.inquiries[index] = updated
    this.persist()
    return updated
  }

  deleteInquiry(id: string): boolean {
    const before = this.db.inquiries.length
    this.db.inquiries = this.db.inquiries.filter((m) => m.id !== id)
    const deleted = this.db.inquiries.length !== before
    if (deleted) this.persist()
    return deleted
  }

  getTours(): TourBooking[] {
    return this.db.tours
  }

  bookTour(tourData: Omit<TourBooking, "id" | "status">): TourBooking {
    const newTour: TourBooking = {
      ...tourData,
      id: `tour-${Date.now()}`,
      status: "Confirmed",
    }
    this.db.tours = [newTour, ...this.db.tours]
    this.persist()
    return newTour
  }

  cancelTour(id: string): TourBooking | null {
    const index = this.db.tours.findIndex((t) => t.id === id)
    if (index === -1) return null
    const updated: TourBooking = {
      ...this.db.tours[index],
      status: "Cancelled",
    }
    this.db.tours[index] = updated
    this.persist()
    return updated
  }

  getApplications(): RentalApplication[] {
    return this.db.applications
  }

  submitApplication(
    appData: Omit<RentalApplication, "id" | "status" | "currentStep">,
  ): RentalApplication {
    const newApp: RentalApplication = {
      ...appData,
      id: `app-${Date.now()}`,
      status: "Submitted",
      currentStep: 1,
    }
    this.db.applications = [newApp, ...this.db.applications]
    this.persist()
    return newApp
  }

  getPreferences(): BuyerRenterPreferences {
    return this.db.preferences
  }

  updatePreferences(
    patch: Partial<BuyerRenterPreferences>,
  ): BuyerRenterPreferences {
    this.db.preferences = {
      ...this.db.preferences,
      ...patch,
    }
    this.persist()
    return this.db.preferences
  }

  getSavedPropertyIds(): number[] {
    return this.db.savedPropertyIds
  }

  toggleSavedProperty(propertyId: number): number[] {
    const exists = this.db.savedPropertyIds.includes(propertyId)
    this.db.savedPropertyIds = exists
      ? this.db.savedPropertyIds.filter((id) => id !== propertyId)
      : [...this.db.savedPropertyIds, propertyId]
    this.persist()
    return this.db.savedPropertyIds
  }

  resetToDefaults(): BootstrapPayload {
    this.db = createInitialDatabase()
    this.persist()
    return this.getBootstrap()
  }
}

export const backendStore = new BackendStore()
