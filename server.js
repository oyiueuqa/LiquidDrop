const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");
const os = require("os");

const PORT = process.env.PORT || 3000;
const PUBLIC_URL =
  process.env.PUBLIC_URL || process.env.RENDER_EXTERNAL_URL || "";

const app = express();
app.set("trust proxy", true);

const server = http.createServer(app);
const io = new Server(server, {
  pingInterval: 10000,
  pingTimeout: 5000,
  maxHttpBufferSize: 1e7,
});

app.use(
  express.static(path.join(__dirname, "public"), {
    etag: false,
    lastModified: false,
    setHeaders: (res) => {
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");
    },
  }),
);

app.get("/healthz", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/api/info", (req, res) => {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.json({ url: getPublicUrl(req) });
});

const peers = new Map();

function getDevice(ua) {
  if (/iPhone/.test(ua)) return { type: "phone", icon: "📱", name: "iPhone" };
  if (/iPad/.test(ua)) return { type: "tablet", icon: "📱", name: "iPad" };
  if (/Android.*Mobile/.test(ua))
    return { type: "phone", icon: "📱", name: "Android" };
  if (/Android/.test(ua)) return { type: "tablet", icon: "📱", name: "Tablet" };
  if (/Macintosh/.test(ua))
    return { type: "laptop", icon: "💻", name: "MacBook" };
  if (/Windows/.test(ua))
    return { type: "desktop", icon: "🖥️", name: "Windows" };
  if (/Linux/.test(ua)) return { type: "desktop", icon: "🖥️", name: "Linux" };
  return { type: "desktop", icon: "🖥️", name: "Device" };
}

function genName() {
  const a = [
    "Swift",
    "Bright",
    "Cool",
    "Silent",
    "Vivid",
    "Neon",
    "Cosmic",
    "Crystal",
    "Amber",
    "Nova",
  ];
  const b = [
    "Fox",
    "Eagle",
    "Wolf",
    "Panther",
    "Falcon",
    "Tiger",
    "Phoenix",
    "Dragon",
    "Hawk",
    "Lion",
  ];
  return (
    a[Math.floor(Math.random() * a.length)] +
    " " +
    b[Math.floor(Math.random() * b.length)]
  );
}

io.on("connection", (socket) => {
  const ua = socket.handshake.headers["user-agent"] || "";
  const device = getDevice(ua);
  const name = genName();
  const peer = { id: socket.id, name, device };

  peers.set(socket.id, peer);
  socket.emit("your-info", peer);
  io.emit("peers-updated", Array.from(peers.values()));
  console.log(`+ ${name} (${device.name})`);

  [
    "transfer-request",
    "transfer-response",
    "file-chunk",
    "transfer-complete",
  ].forEach((ev) => {
    socket.on(ev, (data = {}) => {
      if (typeof data.to !== "string") return;
      if (!peers.has(data.to)) return;

      const target = io.sockets.sockets.get(data.to);
      if (target) target.emit(ev, { ...data, from: socket.id });
    });
  });

  socket.on("disconnect", () => {
    peers.delete(socket.id);
    io.emit("peers-updated", Array.from(peers.values()));
    console.log(`- ${name}`);
  });
});

function getPublicUrl(req) {
  if (PUBLIC_URL) return PUBLIC_URL.replace(/\/$/, "");

  const host = req.get("host") || `localhost:${PORT}`;
  const forwardedProto = req.get("x-forwarded-proto");
  const protocol = forwardedProto || req.protocol || "http";
  const isLocalhost = /^(localhost|127\.0\.0\.1|\[::1\])(?::|$)/.test(host);

  if (isLocalhost) {
    return `http://${getIP()}:${PORT}`;
  }

  return `${protocol}://${host}`;
}

function getIP() {
  for (const nets of Object.values(os.networkInterfaces())) {
    for (const n of nets) {
      if (n.family === "IPv4" && !n.internal) return n.address;
    }
  }
  return "localhost";
}

function shutdown() {
  console.log("Shutting down LiquidDrop...");
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 5000).unref();
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

server.listen(PORT, "0.0.0.0", () => {
  const ip = getIP();
  console.log("");
  console.log("  💧 LiquidDrop v1.2.0");
  console.log(`  Local:   http://localhost:${PORT}`);
  console.log(`  Network: http://${ip}:${PORT}`);
  if (PUBLIC_URL) console.log(`  Public:  ${PUBLIC_URL}`);
  console.log("");
});
