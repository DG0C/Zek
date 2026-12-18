import type { IncomingMessage, ServerResponse } from "node:http"
import { signToken } from "./auth.js"
import { ApiRouter, sendError, sendJson } from "./router.js"
import { backendStore } from "./store.js"
import type {
  AuthTokenPayload,
  BuyerRenterPreferences,
  InquiryMessage,
  InquirySender,
  NewAgentPayload,
  Property,
  RentalApplication,
  TourBooking,
} from "./types.js"

const router = new ApiRouter()

function requireAdmin(
  auth: AuthTokenPayload | null,
  res: ServerResponse,
): auth is AuthTokenPayload {
  if (!auth) {
    sendError(res, 401, "Admin authentication required.")
    return false
  }
  if (auth.role !== "admin") {
    sendError(
      res,
      403,
      "Forbidden: Only the Web App Owner / Admin can perform this action.",
    )
    return false
  }
  return true
}

function requireStaff(
  auth: AuthTokenPayload | null,
  res: ServerResponse,
): auth is AuthTokenPayload {
  if (!auth) {
    sendError(res, 401, "Agent or Admin authentication required.")
    return false
  }
  if (auth.role !== "agent" && auth.role !== "admin") {
    sendError(res, 403, "Forbidden: Staff role required.")
    return false
  }
  return true
}

router.get("/api/v1/health", ({ res }) => {
  sendJson(res, 200, {
    ok: true,
    service: "zek-backend",
    timestamp: new Date().toISOString(),
    ...backendStore.getStorageInfo(),
  })
})

router.get("/api/v1/bootstrap", ({ res }) => {
  sendJson(res, 200, backendStore.getBootstrap())
})

router.get("/api/v1/office-contact", ({ res }) => {
  sendJson(res, 200, backendStore.getOfficeContact())
})

interface AdminLoginBody {
  adminId?: string
  passcode?: string
}

interface AgentLoginBody {
  agentId?: string
  pin?: string
}

interface InquiryReplyBody {
  text?: string
  sender?: InquirySender
}

// Auth endpoints
router.post("/api/v1/auth/admin-login", async ({ res, readJson }) => {
  const body = await readJson<AdminLoginBody>()
  const result = backendStore.authenticateAdmin(
    body.adminId || "",
    body.passcode || "",
  )
  if (!result.admin) {
    sendError(res, 401, result.error || "Invalid Owner / Admin credentials.")
    return
  }

  const token = signToken({
    sub: result.admin.id,
    role: "admin",
    name: result.admin.name,
  })
  sendJson(res, 200, { token, admin: result.admin })
})

router.post("/api/v1/auth/agent-login", async ({ res, readJson }) => {
  const body = await readJson<AgentLoginBody>()
  const result = backendStore.authenticateAgent(
    body.agentId || "",
    body.pin || "",
  )
  if (!result.agent) {
    sendError(res, 401, result.error || "Invalid Agent credentials.")
    return
  }

  const token = signToken({
    sub: result.agent.agentIdNumber,
    role: "agent",
    name: result.agent.name,
    agentNumericId: result.agent.id,
  })
  sendJson(res, 200, { token, agent: result.agent })
})

interface UserRegisterBody {
  name?: string
  email?: string
  password?: string
  role?: "Buyer" | "Renter" | "Both"
}

interface UserLoginBody {
  email?: string
  password?: string
}

router.post("/api/v1/auth/user-register", async ({ res, readJson }) => {
  const body = await readJson<UserRegisterBody>()
  const result = backendStore.registerUser({
    name: body.name || "",
    email: body.email || "",
    password: body.password || "",
    role: body.role,
  })
  if (!result.user) {
    sendError(
      res,
      result.status || 400,
      result.error || "Unable to create user account.",
    )
    return
  }

  const token = signToken({
    sub: result.user.email,
    role: "user",
    name: result.user.name,
  })
  sendJson(res, 201, { token, user: result.user })
})

router.post("/api/v1/auth/user-login", async ({ res, readJson }) => {
  const body = await readJson<UserLoginBody>()
  const result = backendStore.authenticateUser({
    email: body.email || "",
    password: body.password || "",
  })
  if (!result.user) {
    sendError(
      res,
      result.status || 401,
      result.error || "Invalid email or password.",
    )
    return
  }

  const token = signToken({
    sub: result.user.email,
    role: "user",
    name: result.user.name,
  })
  sendJson(res, 200, { token, user: result.user })
})

// Properties endpoints
router.get("/api/v1/properties", ({ res, query }) => {
  let list = backendStore.getProperties()
  const status = query.get("status")
  const type = query.get("type")
  const search = query.get("search")?.trim().toLowerCase()

  if (status && status !== "All") {
    list = list.filter((p) => (p.status || "Available") === status)
  }
  if (type && type !== "All") {
    list = list.filter((p) => p.type.toLowerCase() === type.toLowerCase())
  }
  if (search) {
    list = list.filter((p) =>
      `${p.title} ${p.location} ${p.type}`.toLowerCase().includes(search),
    )
  }

  sendJson(res, 200, { data: list, total: list.length })
})

router.get("/api/v1/properties/:id", ({ params, res }) => {
  const id = Number(params.id)
  if (!Number.isInteger(id)) {
    sendError(res, 400, "Invalid property ID.")
    return
  }
  const property = backendStore.getPropertyById(id)
  if (!property) {
    sendError(res, 404, "Property not found.")
    return
  }
  sendJson(res, 200, { property })
})

router.post("/api/v1/properties", async ({ auth, res, readJson }) => {
  if (!requireStaff(auth, res)) return

  const body = await readJson<Omit<Property, "id"> & { id?: number }>()
  if (!body.title || !body.location || !body.price) {
    sendError(res, 400, "Title, location, and price are required.")
    return
  }

  const created = backendStore.createProperty(body, auth.role)
  sendJson(res, 201, { property: created })
})

router.patch(
  "/api/v1/properties/:id",
  async ({ auth, params, res, readJson }) => {
    if (!requireStaff(auth, res)) return

    const id = Number(params.id)
    if (!Number.isInteger(id)) {
      sendError(res, 400, "Invalid property ID.")
      return
    }

    const body = await readJson<Partial<Property>>()
    const updated = backendStore.updateProperty(id, body, auth.role)
    if (!updated) {
      sendError(res, 404, "Property not found.")
      return
    }
    sendJson(res, 200, { property: updated })
  },
)

router.delete("/api/v1/properties/:id", ({ auth, params, res }) => {
  if (!requireStaff(auth, res)) return

  const id = Number(params.id)
  if (!Number.isInteger(id)) {
    sendError(res, 400, "Invalid property ID.")
    return
  }
  const deleted = backendStore.deleteProperty(id)
  if (!deleted) {
    sendError(res, 404, "Property not found.")
    return
  }
  sendJson(res, 200, { deletedId: id })
})

router.patch(
  "/api/v1/properties/:id/assign-agent",
  async ({ auth, params, res, readJson }) => {
    if (!requireAdmin(auth, res)) return

    const propertyId = Number(params.id)
    if (!Number.isInteger(propertyId)) {
      sendError(res, 400, "Invalid property ID.")
      return
    }

    const body = await readJson<{ agentId?: number | null }>()
    const nextAgentId =
      body.agentId === null || body.agentId === undefined
        ? null
        : Number(body.agentId)

    if (nextAgentId !== null && !Number.isInteger(nextAgentId)) {
      sendError(res, 400, "Invalid agent ID.")
      return
    }

    const updated = backendStore.assignAgentToProperty(propertyId, nextAgentId)
    if (!updated) {
      sendError(res, 404, "Property or target agent not found.")
      return
    }
    sendJson(res, 200, { property: updated })
  },
)

// Agents endpoints (public response omits off-platform personal contacts & PINs in catalog view)
router.get("/api/v1/agents", ({ res }) => {
  sendJson(res, 200, { data: backendStore.getAgents() })
})

router.post("/api/v1/agents", async ({ auth, res, readJson }) => {
  if (!requireAdmin(auth, res)) return

  const body = await readJson<NewAgentPayload>()
  if (!body.name || !body.name.trim()) {
    sendError(res, 400, "Agent full name is required.")
    return
  }

  const created = backendStore.registerAgent({
    name: body.name,
    role: body.role || "Verified Akure Property Agent",
    focus: body.focus || "Residential Sales & Rentals",
    zones: Array.isArray(body.zones) ? body.zones : ["Akure Metro"],
    pin: body.pin || "1234",
    avatar: body.avatar,
  })
  sendJson(res, 201, { agent: created })
})

// Inquiries & Web-App Messaging endpoints
router.get("/api/v1/inquiries", ({ res }) => {
  sendJson(res, 200, { data: backendStore.getInquiries() })
})

router.post("/api/v1/inquiries", async ({ res, readJson }) => {
  const body =
    await readJson<Omit<InquiryMessage, "id" | "createdAt" | "status" | "replies"> & {
      status?: InquiryMessage["status"]
    }>()
  if (!body.clientName || !body.message) {
    sendError(res, 400, "Client name and inquiry message are required.")
    return
  }
  const created = backendStore.createInquiry(body)
  sendJson(res, 201, { inquiry: created })
})

router.patch(
  "/api/v1/inquiries/:id/status",
  async ({ auth, params, res, readJson }) => {
    if (!requireStaff(auth, res)) return

    const body = await readJson<{ status?: InquiryMessage["status"] }>()
    if (!body.status) {
      sendError(res, 400, "Status is required.")
      return
    }
    const updated = backendStore.updateInquiryStatus(params.id, body.status)
    if (!updated) {
      sendError(res, 404, "Inquiry thread not found.")
      return
    }
    sendJson(res, 200, { inquiry: updated })
  },
)

router.post(
  "/api/v1/inquiries/:id/replies",
  async ({ auth, params, res, readJson }) => {
    const body = await readJson<InquiryReplyBody>()
    if (!body.text || !body.text.trim()) {
      sendError(res, 400, "Reply text is required.")
      return
    }

    let sender: InquirySender = "client"
    if (body.sender === "agent") {
      if (!requireStaff(auth, res)) return
      sender = "agent"
    }

    const updated = backendStore.replyToInquiry(params.id, body.text, sender)
    if (!updated) {
      sendError(res, 404, "Inquiry thread not found.")
      return
    }
    sendJson(res, 201, { inquiry: updated })
  },
)

router.delete("/api/v1/inquiries/:id", ({ auth, params, res }) => {
  if (!requireStaff(auth, res)) return

  const deleted = backendStore.deleteInquiry(params.id)
  if (!deleted) {
    sendError(res, 404, "Inquiry thread not found.")
    return
  }
  sendJson(res, 200, { deletedId: params.id })
})

// Tours, Applications, Preferences & Saved Properties
router.get("/api/v1/tours", ({ res }) => {
  sendJson(res, 200, { data: backendStore.getTours() })
})

router.post("/api/v1/tours", async ({ res, readJson }) => {
  const body = await readJson<Omit<TourBooking, "id" | "status">>()
  if (!body.propertyId || !body.propertyTitle) {
    sendError(res, 400, "Property details are required to book a tour.")
    return
  }
  const created = backendStore.bookTour(body)
  sendJson(res, 201, { tour: created })
})

router.patch("/api/v1/tours/:id/cancel", ({ params, res }) => {
  const updated = backendStore.cancelTour(params.id)
  if (!updated) {
    sendError(res, 404, "Tour booking not found.")
    return
  }
  sendJson(res, 200, { tour: updated })
})

router.get("/api/v1/applications", ({ res }) => {
  sendJson(res, 200, { data: backendStore.getApplications() })
})

router.post("/api/v1/applications", async ({ res, readJson }) => {
  const body =
    await readJson<Omit<RentalApplication, "id" | "status" | "currentStep">>()
  if (!body.propertyId || !body.propertyTitle) {
    sendError(res, 400, "Property details are required for an application.")
    return
  }
  const created = backendStore.submitApplication(body)
  sendJson(res, 201, { application: created })
})

router.get("/api/v1/preferences", ({ res }) => {
  sendJson(res, 200, { preferences: backendStore.getPreferences() })
})

router.patch("/api/v1/preferences", async ({ res, readJson }) => {
  const body = await readJson<Partial<BuyerRenterPreferences>>()
  const updated = backendStore.updatePreferences(body)
  sendJson(res, 200, { preferences: updated })
})

router.get("/api/v1/saved-properties", ({ res }) => {
  sendJson(res, 200, { savedPropertyIds: backendStore.getSavedPropertyIds() })
})

router.post("/api/v1/saved-properties/toggle", async ({ res, readJson }) => {
  const body = await readJson<{ propertyId?: number }>()
  const propertyId = Number(body.propertyId)
  if (!Number.isInteger(propertyId)) {
    sendError(res, 400, "Valid propertyId is required.")
    return
  }
  const savedPropertyIds = backendStore.toggleSavedProperty(propertyId)
  sendJson(res, 200, { savedPropertyIds })
})

router.post("/api/v1/reset", ({ auth, res }) => {
  if (!requireAdmin(auth, res)) return
  const bootstrap = backendStore.resetToDefaults()
  sendJson(res, 200, bootstrap)
})

export async function handleApiRequest(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  await router.handle(req, res)
}
