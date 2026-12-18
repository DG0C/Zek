import type { IncomingMessage, ServerResponse } from "node:http";
import type { AuthTokenPayload } from "./types.js";
export interface RouteContext {
    req: IncomingMessage;
    res: ServerResponse;
    method: string;
    pathname: string;
    query: URLSearchParams;
    params: Record<string, string>;
    auth: AuthTokenPayload | null;
    readJson: <T = Record<string, unknown>>() => Promise<T>;
}
export type RouteHandler = (ctx: RouteContext) => Promise<void> | void;
export declare function setCorsHeaders(res: ServerResponse): void;
export declare function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void;
export declare function sendError(res: ServerResponse, statusCode: number, error: string): void;
export declare class ApiRouter {
    private readonly routes;
    private addRoute;
    get(pattern: string, handler: RouteHandler): void;
    post(pattern: string, handler: RouteHandler): void;
    patch(pattern: string, handler: RouteHandler): void;
    delete(pattern: string, handler: RouteHandler): void;
    handle(req: IncomingMessage, res: ServerResponse): Promise<void>;
}
