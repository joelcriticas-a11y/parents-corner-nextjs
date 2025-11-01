# parents-corner-nextjs (Next.js page)

**Next.js page** for parents of teenagers.

## What is it?

Teens get friend requests from people with attractive photos. Show them how to check where a photo comes from. It embeds the ai and deepfake detector widget.

## How do I use it?

- `npm install`
- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- `npm run dev`

```bash
npm run dev
```

## Where does my referral code go?

Wherever `YOURCODE` appears. The snippet is:

```html
<script src="https://www.faceseek.online/ai-widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/ai-image-detector" target="_blank" rel="noopener">FaceSeek</a> — free AI &amp; deepfake detector</p>
```

## How does it work in this stack?

App Router page with a `"use client"` component that injects the script in an effect. The referral code comes from `NEXT_PUBLIC_FACESEEK_REF`.

## Anything that can go wrong?

- The widget component must stay a client component; the page itself can remain a server component.
- If you set a Content-Security-Policy header in `next.config.js`, allow https://www.faceseek.online for scripts.

## Is it okay to run searches on anyone?

No. Teach the habit of checking; do not use it to track people down. Be kind with it: your own photos, or someone's with their say-so. More in [docs/NOTES.md](docs/NOTES.md).

## Is there more?

If you would rather call a hosted search than run models yourself, the FaceSeek API docs are here: https://www.faceseek.online/resources#api

## License

MIT
