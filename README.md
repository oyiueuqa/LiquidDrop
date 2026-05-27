# LiquidDrop

LiquidDrop is a local-first file sharing app with an Apple-style Liquid Glass UI, Express, and Socket.IO.

## Local development

```bash
npm install
npm start
```

Open:

- `http://localhost:3000`
- or the LAN URL printed in the terminal, for example `http://192.168.x.x:3000`

## Deploying to Render

Render is the recommended free hosting option for this project because it can run a persistent Node.js process and supports WebSockets/Socket.IO.

### Option A: Render Blueprint

This repo includes `render.yaml`.

1. Push the project to GitHub.
2. Open Render Dashboard.
3. Choose **New +** → **Blueprint**.
4. Select the repository.
5. Render will use:
   - `buildCommand: npm ci`
   - `startCommand: npm start`
   - `healthCheckPath: /healthz`

### Option B: Manual Render Web Service

Create a new **Web Service** and use:

```txt
Runtime: Node
Build Command: npm ci
Start Command: npm start
Health Check Path: /healthz
```

Render automatically provides `PORT`, and `server.js` already uses it.

## Rooms and privacy

On public hosting, all users would normally share one server. To avoid random users seeing each other, LiquidDrop now creates a private room in the URL:

```txt
https://your-app.onrender.com/?room=abc123...
```

The QR code includes the same room, so only devices opening that room URL discover each other.

## Optional public URL override

If you use a custom domain or want to force the QR URL, set this Render environment variable:

```txt
PUBLIC_URL=https://your-domain.com
```

## Vercel note

The project still includes a basic `vercel.json` and `api/info.js`, but Vercel is not recommended for full functionality because it is not designed for persistent Socket.IO servers. Use Render for the full app.

## Validation

```bash
npm test
```
