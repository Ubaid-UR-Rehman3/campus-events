# Campus Events

Next.js classroom deployment example for COMSATS University Islamabad, Vehari Campus. The events are fictional. No API key, database or environment variables required.

## Run locally
Use Node.js 24 LTS. Run `npm ci`, then `npm run dev`. Open http://localhost:3000. For a production build run `npm run build`, then `npm start`.

## Vercel
Import the repository root using the Next.js preset and default settings. Use main for production. In app/page.js switch showRooms from false to true on feature/room, test the preview, then merge. Verify that the Next.js workshop shows Lab 02 and the Tech filter returns two events.
