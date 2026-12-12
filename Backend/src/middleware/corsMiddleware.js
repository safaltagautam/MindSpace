const DEFAULT_CLIENT_URL = "http://localhost:5173";

// Lets the React (Vite) frontend call this API from another port.
// credentials are allowed because the login token lives in an httpOnly cookie.
// CLIENT_URL in .env can hold several origins separated by commas.
export function corsMiddleware(req, res, next) {
  const allowedOrigins = (process.env.CLIENT_URL || DEFAULT_CLIENT_URL)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  const origin = req.headers.origin;

  res.setHeader("Vary", "Origin");

  // Postman and curl send no Origin header, so they are never blocked
  if (origin && !allowedOrigins.includes(origin)) {
    return res.status(403).json({ message: "Origin is not allowed" });
  }

  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    );
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  }

  // Browsers ask "am I allowed?" first with an OPTIONS request (preflight)
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
}
