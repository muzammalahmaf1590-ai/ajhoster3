import { Router } from "express";

const router = Router();

router.get("/domains/check", async (req, res) => {
  const domain = (req.query.domain as string ?? "").toLowerCase().trim();

  if (!domain || !/^[a-z0-9][a-z0-9-]*\.[a-z]{2,}(\.[a-z]{2,})?$/.test(domain)) {
    return res.status(400).json({ error: "Invalid domain" });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const dohUrl = `https://1.1.1.1/dns-query?name=${encodeURIComponent(domain)}&type=NS`;
    const response = await fetch(dohUrl, {
      signal: controller.signal,
      headers: { Accept: "application/dns-json" },
    });
    clearTimeout(timeout);

    if (!response.ok) {
      return res.json({ domain, available: null });
    }

    const data = await response.json() as { Status: number };
    if (data.Status === 3) {
      return res.json({ domain, available: true });
    } else if (data.Status === 0) {
      return res.json({ domain, available: false });
    } else {
      return res.json({ domain, available: null });
    }
  } catch (err: unknown) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return res.status(isAbort ? 504 : 500).json({ domain, available: null, error: "Lookup failed" });
  }
});

export default router;
