import type {
  Agent,
  BuyerRenterPreferences,
  InquiryMessage,
  InquirySender,
  OfficeContact,
  Property,
  RentalApplication,
  TourBooking,
  UserAccount,
} from "../types"

const API_BASE_URL = (import.meta.env.VITE_API_URL || "/api/v1").replace(
  /\/+$/,
  "",
)

const ADMIN_TOKEN_KEY = "zek_admin_token_v1"
const AGENT_TOKEN_KEY = "zek_agent_token_v1"
const USER_TOKEN_KEY = "zek_user_token_v1"

export type TokenScope = "auto" | "admin" | "agent" | "user" | "none"

export class BackendHttpError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export interface BootstrapResponse {
  properties: Property[]
  agents: Agent[]
  messages: InquiryMessage[]
  tours: TourBooking[]
  applications: RentalApplication[]
  preferences: BuyerRenterPreferences
  savedPropertyIds: number[]
  officeContact: OfficeContact
}

export interface AdminLoginResponse {
  token: string
  admin: {
    id: string
    name: string
    role: string
  }
}

export interface AgentLoginResponse {
  token: string
  agent: Agent
}

export interface UserLoginResponse {
  token: string
  user: UserAccount
}

export interface NewAgentPayload {
  name: string
  role: string
  focus: string
  zones: string[]
  pin: string
  avatar?: string
}

function readToken(key: string): string | null {
  if (typeof window === "undefined") return null
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeToken(key: string, token: string): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, token)
  } catch {
    // ignore storage errors
  }
}

function deleteToken(key: string): void {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(key)
  } catch {
    // ignore storage errors
  }
}

export function getAdminToken(): string | null {
  return readToken(ADMIN_TOKEN_KEY)
}

export function setAdminToken(token: string): void {
  writeToken(ADMIN_TOKEN_KEY, token)
}

export function clearAdminToken(): void {
  deleteToken(ADMIN_TOKEN_KEY)
}

export function getAgentToken(): string | null {
  return readToken(AGENT_TOKEN_KEY)
}

export function setAgentToken(token: string): void {
  writeToken(AGENT_TOKEN_KEY, token)
}

export function clearAgentToken(): void {
  deleteToken(AGENT_TOKEN_KEY)
}

export function getUserToken(): string | null {
  return readToken(USER_TOKEN_KEY)
}

export function setUserToken(token: string): void {
  writeToken(USER_TOKEN_KEY, token)
}

export function clearUserToken(): void {
  deleteToken(USER_TOKEN_KEY)
}

function resolveBearerToken(scope: TokenScope): string | null {
  if (scope === "none") return null
  if (scope === "admin") return getAdminToken()
  if (scope === "agent") return getAgentToken()
  if (scope === "user") return getUserToken()
  return getAdminToken() || getAgentToken() || getUserToken()
}

export interface ApiRequestOptions extends RequestInit {
  tokenScope?: TokenScope
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { tokenScope = "auto", headers: customHeaders, ...rest } = options
  const token = resolveBearerToken(tokenScope)
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders as Record<string, string> | undefined,
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...rest,
    headers,
  })

  const contentType = response.headers.get("content-type") || ""
  if (!contentType.includes("application/json")) {
    throw new BackendHttpError(
      response.status || 502,
      "Backend returned a non-JSON response.",
    )
  }

  const payload = (await response.json()) as T & { error?: string }
  if (!response.ok) {
    throw new BackendHttpError(
      response.status,
      payload.error || `Request failed with status ${response.status}`,
    )
  }

  return payload
}

export function fetchBootstrap(): Promise<BootstrapResponse> {
  return apiRequest<BootstrapResponse>("/bootstrap", { tokenScope: "none" })
}

export function adminLoginRequest(
  adminId: string,
  passcode: string,
): Promise<AdminLoginResponse> {
  return apiRequest<AdminLoginResponse>("/auth/admin-login", {
    method: "POST",
    tokenScope: "none",
    body: JSON.stringify({ adminId, passcode }),
  })
}

export function agentLoginRequest(
  agentId: string,
  pin: string,
): Promise<AgentLoginResponse> {
  return apiRequest<AgentLoginResponse>("/auth/agent-login", {
    method: "POST",
    tokenScope: "none",
    body: JSON.stringify({ agentId, pin }),
  })
}

export interface UserRegisterPayload {
  name: string
  email: string
  password: string
  role?: "Buyer" | "Renter" | "Both"
}

export interface UserLoginPayload {
  email: string
  password: string
}

export function userRegisterRequest(
  userData: UserRegisterPayload,
): Promise<UserLoginResponse> {
  return apiRequest<UserLoginResponse>("/auth/user-register", {
    method: "POST",
    tokenScope: "none",
    body: JSON.stringify(userData),
  })
}

export function userLoginRequest(
  credentials: UserLoginPayload,
): Promise<UserLoginResponse> {
  return apiRequest<UserLoginResponse>("/auth/user-login", {
    method: "POST",
    tokenScope: "none",
    body: JSON.stringify(credentials),
  })
}

export function createPropertyRequest(
  property: Omit<Property, "id"> & { id?: number },
): Promise<{ property: Property }> {
  return apiRequest<{ property: Property }>("/properties", {
    method: "POST",
    body: JSON.stringify(property),
  })
}

export function updatePropertyRequest(
  id: number,
  data: Partial<Property>,
): Promise<{ property: Property }> {
  return apiRequest<{ property: Property }>(`/properties/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  })
}

export function deletePropertyRequest(
  id: number,
): Promise<{ deletedId: number }> {
  return apiRequest<{ deletedId: number }>(`/properties/${id}`, {
    method: "DELETE",
  })
}

export function assignAgentRequest(
  propertyId: number,
  agentId: number | null,
): Promise<{ property: Property }> {
  return apiRequest<{ property: Property }>(
    `/properties/${propertyId}/assign-agent`,
    {
      method: "PATCH",
      tokenScope: "admin",
      body: JSON.stringify({ agentId }),
    },
  )
}

export function registerAgentRequest(
  agentData: NewAgentPayload,
): Promise<{ agent: Agent }> {
  return apiRequest<{ agent: Agent }>("/agents", {
    method: "POST",
    tokenScope: "admin",
    body: JSON.stringify(agentData),
  })
}

export function createInquiryRequest(
  inquiry: Omit<InquiryMessage, "id" | "createdAt" | "status" | "replies"> & {
    status?: InquiryMessage["status"]
  },
): Promise<{ inquiry: InquiryMessage }> {
  return apiRequest<{ inquiry: InquiryMessage }>("/inquiries", {
    method: "POST",
    tokenScope: "none",
    body: JSON.stringify(inquiry),
  })
}

export function updateInquiryStatusRequest(
  id: string,
  status: InquiryMessage["status"],
): Promise<{ inquiry: InquiryMessage }> {
  return apiRequest<{ inquiry: InquiryMessage }>(`/inquiries/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  })
}

export function replyToInquiryRequest(
  id: string,
  text: string,
  sender: InquirySender,
): Promise<{ inquiry: InquiryMessage }> {
  return apiRequest<{ inquiry: InquiryMessage }>(`/inquiries/${id}/replies`, {
    method: "POST",
    body: JSON.stringify({ text, sender }),
  })
}

export function deleteInquiryRequest(
  id: string,
): Promise<{ deletedId: string }> {
  return apiRequest<{ deletedId: string }>(`/inquiries/${id}`, {
    method: "DELETE",
  })
}

export function toggleSavedPropertyRequest(
  propertyId: number,
): Promise<{ savedPropertyIds: number[] }> {
  return apiRequest<{ savedPropertyIds: number[] }>(
    "/saved-properties/toggle",
    {
      method: "POST",
      body: JSON.stringify({ propertyId }),
    },
  )
}

export function bookTourRequest(
  tour: Omit<TourBooking, "id" | "status">,
): Promise<{ tour: TourBooking }> {
  return apiRequest<{ tour: TourBooking }>("/tours", {
    method: "POST",
    body: JSON.stringify(tour),
  })
}

export function cancelTourRequest(id: string): Promise<{ tour: TourBooking }> {
  return apiRequest<{ tour: TourBooking }>(`/tours/${id}/cancel`, {
    method: "PATCH",
  })
}

export function submitApplicationRequest(
  app: Omit<RentalApplication, "id" | "status" | "currentStep">,
): Promise<{ application: RentalApplication }> {
  return apiRequest<{ application: RentalApplication }>("/applications", {
    method: "POST",
    body: JSON.stringify(app),
  })
}

export function updatePreferencesRequest(
  prefs: Partial<BuyerRenterPreferences>,
): Promise<{ preferences: BuyerRenterPreferences }> {
  return apiRequest<{ preferences: BuyerRenterPreferences }>("/preferences", {
    method: "PATCH",
    body: JSON.stringify(prefs),
  })
}

export function resetBackendRequest(): Promise<BootstrapResponse> {
  return apiRequest<BootstrapResponse>("/reset", {
    method: "POST",
    tokenScope: "admin",
  })
}
