import type { AuthTokenPayload } from "./types.js";
export type SignableTokenInput = Omit<AuthTokenPayload, "iat" | "exp">;
export declare function signToken(payload: SignableTokenInput): string;
export declare function verifyToken(token: string): AuthTokenPayload | null;
export declare function hashSecret(plain: string): string;
export declare function verifySecret(plain: string, stored: string): boolean;
export declare function extractAuthFromHeader(authorizationHeader: string | undefined): AuthTokenPayload | null;
