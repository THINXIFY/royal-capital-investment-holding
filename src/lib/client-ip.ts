/**
 * Client address for rate limiting. Reverse proxies append the address they
 * received the connection from to the end of X-Forwarded-For; anything before
 * it was sent by the client and can be forged. The address is therefore read
 * from the right. TRUSTED_PROXY_HOPS (default 1) is the number of trusted
 * proxies in front of the app.
 */
export function clientIp(headers: Headers): string {
  const hops = Math.max(
    1,
    Number.parseInt(process.env.TRUSTED_PROXY_HOPS ?? "", 10) || 1,
  );
  const chain = (headers.get("x-forwarded-for") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    chain[Math.max(0, chain.length - hops)] ||
    headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}
