import type { AuthTokenPayload } from "./types.js";
export type SignableTokenInput = Omit<AuthTokenPayload, "iat" | "exp">;
export declare function signToken(payload: SignableTokenInput): string;
export declare function verifyToken(token: string): AuthTokenPayload | null;
export declare function extractAuthFromHeader(authorizationHeader: string | undefined): AuthTokenPayload | null;
