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

Create a new **Web Service** and use:

```txt
Runtime: Node
Build Command: npm ci
Start Command: npm start
Health Check Path: /healthz
```

Render automatically provides `PORT`, and `server.js` already uses it.

## Discovery behavior

Devices opening the same Render URL join the same public discovery space and should see each other immediately. The app no longer creates `?room=...` automatically.

## Optional public URL override

If you use a custom domain or want to force the QR URL, set this Render environment variable:

```txt
PUBLIC_URL=https://your-domain.com
```

## Validation

```bash
npm test
```
