import { Router } from "express";

const router = Router();

router.get("/domains/check", async (req, res) => {
  const domain = req.query.domain as string;
  if (!domain || !/^[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/.test(domain)) {
    return res.status(400).json({ error: "Invalid domain" });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const rdapUrl = `https://rdap.org/domain/${encodeURIComponent(domain.toLowerCase())}`;
    const response = await fetch(rdapUrl, {
      signal: controller.signal,
      headers: { Accept: "application/rdap+json, application/json" },
    });
    clearTimeout(timeout);

    if (response.status === 404) {
      return res.json({ domain, available: true });
    } else if (response.status === 200) {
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
