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

## Optional rooms

By default, devices opening the same Render URL join the shared `public` room and should discover each other immediately.

Rooms are optional. If you want to isolate a group, manually add a room to the URL:

```txt
https://your-app.onrender.com/?room=my-private-room
```

The QR code preserves that room only when it exists in the current URL. Normal visits without `?room=...` stay in the shared public room.

## Optional public URL override

If you use a custom domain or want to force the QR URL, set this Render environment variable:

```txt
PUBLIC_URL=https://your-domain.com
```

## Validation

```bash
npm test
```
