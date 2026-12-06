# ClipForge production deployment settings

## Vercel

Root Directory: `clipforge-extracted/frontend`
Framework: Vite
Install: `npm install`
Build: `npm run build`
Output: `dist`

Keep `VITE_API_BASE_URL` unset. Use same-origin relative `/api/*` and `/media/*` requests. `frontend/vercel.json` must send both paths to `https://clipforge-backend-rcf7.onrender.com` before the SPA catch-all.

## Render

Set the backend working directory to `clipforge-extracted/backend`, install `requirements.txt`, and start:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Required environment:

```env
ENVIRONMENT=production
AUTH_REQUIRED=true
SESSION_COOKIE_SECURE=true
SESSION_COOKIE_SAMESITE=lax
FRONTEND_ORIGIN=https://clipforge-extracted.vercel.app
PUBLIC_API_URL=https://clipforge-backend-rcf7.onrender.com
LOCAL_AI=true
ALLOW_CLOUD_AI=false
PRIVACY_MODE=true
```

72% is the `creating_clips` stage, where FFmpeg renders clips sequentially. It is not success. Inspect `project.status`, `project.error`, Render logs, FFmpeg availability, memory, and persistent storage. The backend supports transcription, scene/highlight detection, FFmpeg clip rendering, ASS/SRT captions, thumbnails, local content packs, and SEO analysis. Configure a persistent disk and `STORAGE_ROOT` for production media/database durability.

Do not disable authentication or CSRF. Verify cookies and CSRF after login and use readable API errors in the UI.
