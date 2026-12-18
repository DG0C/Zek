import type { IncomingMessage, ServerResponse } from "node:http"
import { extractAuthFromHeader } from "./auth.js"
import type { AuthTokenPayload } from "./types.js"

export interface RouteContext {
  req: IncomingMessage
  res: ServerResponse
  method: string
  pathname: string
  query: URLSearchParams
  params: Record<string, string>
  auth: AuthTokenPayload | null
  readJson: <T = Record<string, unknown>>() => Promise<T>
}

export type RouteHandler = (ctx: RouteContext) => Promise<void> | void

interface RegisteredRoute {
  method: string
  segments: string[]
  handler: RouteHandler
}

interface VercelRequestLike extends IncomingMessage {
  body?: unknown
}

const MAX_BODY_BYTES = 4 * 1024 * 1024
const ALLOWED_ORIGIN = process.env.CORS_ORIGIN || "*"

export function setCorsHeaders(res: ServerResponse): void {
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN)
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST,PATCH,PUT,DELETE,OPTIONS",
  )
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization")
  res.setHeader("X-Content-Type-Options", "nosniff")
  res.setHeader("X-Frame-Options", "DENY")
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin")
}

export function sendJson(
  res: ServerResponse,
  statusCode: number,
  payload: unknown,
): void {
  setCorsHeaders(res)
  res.statusCode = statusCode
  res.setHeader("Content-Type", "application/json; charset=utf-8")
  res.end(JSON.stringify(payload))
}

export function sendError(
  res: ServerResponse,
  statusCode: number,
  error: string,
): void {
  sendJson(res, statusCode, { error })
}

async function readRequestJson<T = Record<string, unknown>>(
  req: IncomingMessage,
): Promise<T> {
  const maybeVercel = req as VercelRequestLike
  if (maybeVercel.body !== undefined && maybeVercel.body !== null) {
    if (typeof maybeVercel.body === "string") {
      return (maybeVercel.body.trim() ? JSON.parse(maybeVercel.body) : {}) as T
    }
    if (Buffer.isBuffer(maybeVercel.body)) {
      const text = maybeVercel.body.toString("utf-8").trim()
      return (text ? JSON.parse(text) : {}) as T
    }
    return maybeVercel.body as T
  }

  return new Promise<T>((resolve, reject) => {
    const chunks: Buffer[] = []
    let totalBytes = 0
    let aborted = false
    req.on("data", (chunk: Buffer | string) => {
      if (aborted) return
      const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk
      totalBytes += buf.length
      if (totalBytes > MAX_BODY_BYTES) {
        aborted = true
        reject(new Error("Payload Too Large"))
        return
      }
      chunks.push(buf)
    })
    req.on("end", () => {
      if (aborted) return
      const raw = Buffer.concat(chunks).toString("utf-8").trim()
      if (!raw) {
        resolve({} as T)
        return
      }
      try {
        resolve(JSON.parse(raw) as T)
      } catch {
        reject(new Error("Invalid JSON request body"))
      }
    })
    req.on("error", reject)
  })
}

export class ApiRouter {
  private readonly routes: RegisteredRoute[] = []

  private addRoute(method: string, pattern: string, handler: RouteHandler) {
    const segments = pattern.split("/").filter(Boolean)
    this.routes.push({ method: method.toUpperCase(), segments, handler })
  }

  get(pattern: string, handler: RouteHandler) {
    this.addRoute("GET", pattern, handler)
  }

  post(pattern: string, handler: RouteHandler) {
    this.addRoute("POST", pattern, handler)
  }

  patch(pattern: string, handler: RouteHandler) {
    this.addRoute("PATCH", pattern, handler)
  }

  delete(pattern: string, handler: RouteHandler) {
    this.addRoute("DELETE", pattern, handler)
  }

  async handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
    setCorsHeaders(res)

    const method = (req.method || "GET").toUpperCase()
    if (method === "OPTIONS") {
      res.statusCode = 204
      res.end()
      return
    }

    const host = req.headers.host || "localhost"
    const parsedUrl = new URL(req.url || "/", `http://${host}`)
    const pathname = parsedUrl.pathname.replace(/\/+$/, "") || "/"
    const pathSegments = pathname.split("/").filter(Boolean)

    for (const route of this.routes) {
      if (route.method !== method) continue
      if (route.segments.length !== pathSegments.length) continue

      const params: Record<string, string> = {}
      let matched = true

      for (let i = 0; i < route.segments.length; i += 1) {
        const expected = route.segments[i]
        const actual = pathSegments[i]
        if (expected.startsWith(":")) {
          params[expected.slice(1)] = decodeURIComponent(actual)
        } else if (expected !== actual) {
          matched = false
          break
        }
      }

      if (!matched) continue

      const authHeader =
        typeof req.headers.authorization === "string"
          ? req.headers.authorization
          : undefined

      try {
        await route.handler({
          req,
          res,
          method,
          pathname,
          query: parsedUrl.searchParams,
          params,
          auth: extractAuthFromHeader(authHeader),
          readJson: <T = Record<string, unknown>>() => readRequestJson<T>(req),
        })
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Internal server error"
        const status =
          message === "Payload Too Large"
            ? 413
            : message.includes("Invalid JSON")
              ? 400
              : 500
        sendError(res, status, message)
      }
      return
    }

    sendError(res, 404, `Route not found: ${method} ${pathname}`)
  }
}
