module.exports = function handler(req, res) {
  const protocol = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers.host;

  if (!host) {
    res.status(500).json({ error: "Missing host header" });
    return;
  }

  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.status(200).json({ url: `${protocol}://${host}` });
};
