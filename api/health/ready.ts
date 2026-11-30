// Route file for GET /api/health/ready — re-uses the health handler,
// which detects the "/ready" suffix in req.url.
export { default } from "../health";
