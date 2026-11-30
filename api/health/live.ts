// Route file for GET /api/health/live — re-uses the health handler,
// which detects the "/live" suffix in req.url.
export { default } from "../health";
