/**
 * Admin API Router
 * Routes to appropriate admin handlers
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleAdminList, handleAdminStats, handleAdminExport, handleAdminGet, handleAdminUpdateStatus } from "../src/admin";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const path = req.url || "";
  const method = req.method || "GET";

  // /api/admin/stats
  if (path.includes("/stats")) {
    return handleAdminStats(req, res);
  }

  // /api/admin/export
  if (path.includes("/export")) {
    return handleAdminExport(req, res);
  }

  // /api/admin/applications/:id/status (PATCH)
  const statusMatch = path.match(/\/applications\/([^\/]+)\/status/);
  if (statusMatch && method === "PATCH") {
    req.query = { ...req.query, id: statusMatch[1] };
    return handleAdminUpdateStatus(req, res);
  }

  // /api/admin/applications/:id (GET)
  const idMatch = path.match(/\/applications\/([^\/]+)$/);
  if (idMatch && method === "GET") {
    req.query = { ...req.query, id: idMatch[1] };
    return handleAdminGet(req, res);
  }

  // /api/admin/applications (GET - list)
  if (method === "GET") {
    return handleAdminList(req, res);
  }

  return res.status(405).json({ error: "Method not allowed" });
}