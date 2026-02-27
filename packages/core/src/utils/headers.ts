/**
 * Hop-by-hop headers that should not be forwarded
 * @see RFC 2616 Section 13.5.1
 */
const HOP_BY_HOP_HEADERS = ["connection", "keep-alive", "proxy-authenticate", "proxy-authorization", "te", "trailers", "transfer-encoding", "upgrade", "sec-websocket-key", "sec-websocket-extensions", "sec-websocket-accept", "sec-websocket-protocol"];

/**
 * Strip hop-by-hop headers from the given headers object
 */
export function stripHopByHopHeaders(
    headers: Record<string, string | string[] | undefined>
): Record<string, string | string[] | undefined> {
    const result: Record<string, string | string[] | undefined> = {};
    for (const [key, value] of Object.entries(headers)) {
        if (!HOP_BY_HOP_HEADERS.includes(key.toLowerCase())) {
            result[key] = value;
        }
    }
    return result;
}
