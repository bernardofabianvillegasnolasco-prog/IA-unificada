export function blindaje(req) {
  const origen = req.headers.origin || "";
  const permitidos = ["https://ia-bf.vercel.app", "https://bf.vercel.app", "http://localhost:3000"\]\;
  if (origen && !permitidos.some(d => origen.startsWith(d)) && !origen.includes("vercel.app")) {
    return false;
  }
  const ua = (req.headers["user-agent"] || "").toLowerCase();
  if (ua.includes("bot") && !ua.includes("mozilla")) return false;
  return true;
}
