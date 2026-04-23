# Song UI

Frontend for the Song App built with React, TypeScript, Vite, and MUI.

## Local development

1. Set the API endpoint in `.env`:

```env
VITE_SONGS_ENDPOINT=http://localhost:8080/lumba/songs
```

2. Install dependencies:

```bash
npm install
```

3. Start the dev server:

```bash
npm run dev
```

## Render deployment

Create a Static Site on Render and use these settings:

- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

Set this environment variable in Render:

```env
VITE_SONGS_ENDPOINT=https://<your-song-api>.onrender.com/lumba/songs
```

The repository also includes `render.yaml` for Blueprint-based setup.
