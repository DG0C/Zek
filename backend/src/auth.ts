import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto"
import type { AuthTokenPayload } from "./types.js"

function getTokenSecret(): string {
  return process.env.ZEK_JWT_SECRET || "zek-akure-hmac-secret-2026"
}

const TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60

function toBase64Url(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
}

function fromBase64Url(input: string): Buffer {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/")
  const padLen = (4 - (padded.length % 4)) % 4
  return Buffer.from(`${padded}${"=".repeat(padLen)}`, "base64")
}

export type SignableTokenInput = Omit<AuthTokenPayload, "iat" | "exp">

export function signToken(payload: SignableTokenInput): string {
  const now = Math.floor(Date.now() / 1000)
  const fullPayload: AuthTokenPayload = {
    ...payload,
    iat: now,
    exp: now + TOKEN_TTL_SECONDS,
  }

  const headerEncoded = toBase64Url(
    JSON.stringify({ alg: "HS256", typ: "JWT" }),
  )
  const payloadEncoded = toBase64Url(JSON.stringify(fullPayload))
  const signingInput = `${headerEncoded}.${payloadEncoded}`

  const signature = createHmac("sha256", getTokenSecret())
    .update(signingInput)
    .digest()

  return `${signingInput}.${toBase64Url(signature)}`
}

export function verifyToken(token: string): AuthTokenPayload | null {
  try {
    const parts = token.split(".")
    if (parts.length !== 3) return null

    const [headerEncoded, payloadEncoded, signatureEncoded] = parts
    const signingInput = `${headerEncoded}.${payloadEncoded}`
    const expectedSig = createHmac("sha256", getTokenSecret())
      .update(signingInput)
      .digest()
    const receivedSig = fromBase64Url(signatureEncoded)

    if (expectedSig.length !== receivedSig.length) return null
    if (!timingSafeEqual(expectedSig, receivedSig)) return null

    const decoded = JSON.parse(
      fromBase64Url(payloadEncoded).toString("utf-8"),
    ) as AuthTokenPayload

    if (!decoded || typeof decoded.exp !== "number") return null
    if (decoded.exp < Math.floor(Date.now() / 1000)) return null
    return decoded
  } catch {
    return null
  }
}

export function hashSecret(plain: string): string {
  const salt = randomBytes(16).toString("hex")
  const derived = scryptSync(plain, salt, 64).toString("hex")
  return `${salt}:${derived}`
}

export function verifySecret(plain: string, stored: string): boolean {
  try {
    const parts = stored.split(":")
    if (parts.length !== 2) return false
    const [salt, expectedHex] = parts
    const expected = Buffer.from(expectedHex, "hex")
    const derived = scryptSync(plain, salt, 64)
    if (expected.length !== derived.length) return false
    return timingSafeEqual(expected, derived)
  } catch {
    return false
  }
}

export function extractAuthFromHeader(
  authorizationHeader: string | undefined,
): AuthTokenPayload | null {
  if (!authorizationHeader) return null
  const match = authorizationHeader.match(/^Bearer\s+(.+)$/i)
  if (!match) return null
  return verifyToken(match[1].trim())
}
