# PUKNO — Personalised Intelligence

**For your eyes only.**

PUKNO is a local-first AI app for Mac. It turns your activity into a searchable timeline of apps, sessions and captured screens. Find a moment by topic, ask a question about it in chat, and follow the source cards back to what you saw.

[Try the interactive demo](https://pukno.ai/#product) · [Request the private beta](https://pukno.ai/#notify) · [Browse the guides](https://pukno.ai/knowledge.html) · [Ελληνικά](https://pukno.ai/index-el.html)

## Meet PUKNO

Remember reading a paper about private AI but not where you found it? Search for the topic, open the matching screen in your timeline, or ask PUKNO Memory to bring the relevant context into chat.

The [browser demo](https://pukno.ai/#product) uses sample data. Pick a starter to see an example reply, explore the timeline, or try the search and model settings. The demo doesn’t send your questions to an AI service.

## Get started on your Mac

PUKNO is in **private beta** for Apple silicon Macs. [Request a download link by email](https://pukno.ai/#notify), then follow the [installation guide](https://pukno.ai/guides/en/getting-started/install.html).

Choose a video below to open the corresponding guide. Each guide also includes an interactive walkthrough and written instructions.

| Getting started | Local AI | Tinfoil | Phala |
| --- | --- | --- | --- |
| [![Watch Getting started with PUKNO](https://r2.media.pukno.net/knowledge-base/media/1_VIDEO_GETTING_STARTED/THUMBNAILS/1a5698c3-635f-4064-a31c-4b9fa8edb929.png)](https://pukno.ai/guides/en/getting-started/getting-started.html#video) | [![Watch Run AI on your Mac](https://r2.media.pukno.net/knowledge-base/media/2_VIDEO_RUN_AI_ON_YOUR_MAC/THUMBNAILS/PUKNO_01_thumbnail_A.png)](https://pukno.ai/guides/en/models-providers/on-this-mac.html#video) | [![Watch Use Tinfoil confidential AI in PUKNO](https://r2.media.pukno.net/knowledge-base/media/4_VIDEO_USE_TINFOIL/THUMBNAILS/PUKNO_02_thumbnail.png)](https://pukno.ai/guides/en/models-providers/tinfoil.html#video) | [![Watch Use Phala confidential AI in PUKNO](https://r2.media.pukno.net/knowledge-base/media/3_VIDEO_USE_PHALA/THUMBNAILS/PUKNO_03_thumbnail.png)](https://pukno.ai/guides/en/models-providers/phala.html#video) |
| [Explore PUKNO](https://pukno.ai/guides/en/getting-started/getting-started.html) | [Run a model without an account](https://pukno.ai/guides/en/models-providers/on-this-mac.html) | [Connect Tinfoil with an API key](https://pukno.ai/guides/en/models-providers/tinfoil.html) | [Connect Phala](https://pukno.ai/guides/en/models-providers/phala.html) |

## Where your data is processed

- **On your Mac by default.** Activity capture, history and local AI recall work offline. You don’t need a remote provider to search your memory.
- **Confidential inference.** If you choose a remote model through a provider such as Tinfoil, the context needed for that request is processed in a protected environment. This requires an internet connection. Tinfoil bills API usage separately from its Chat subscription.
- **Confidential Compute.** This is a separate option for running agents remotely, with support for verifying the trusted execution environment through attestation.

Agents currently have read-only access to memory. They can retrieve context but cannot change your data or take actions for you. Agent actions, multi-agent coordination, cross-device sync, and Windows and Linux support are planned, not available in the current beta.

## About this repository

This is the **PUKNO website**, not the Mac app’s source code. It contains English and Greek landing pages, the interactive product demo and an English knowledge base. No package installation or build step is required.

### Preview locally

From the directory containing `index.html`, run:

```sh
python3 -m http.server 8000
```

Open the [English landing page](http://localhost:8000/index.html), [Greek landing page](http://localhost:8000/index-el.html) or [knowledge base](http://localhost:8000/knowledge.html).

### Editing the site

| Area | Files |
| --- | --- |
| Landing pages and FAQs | `index.html` and `index-el.html`. Keep section IDs aligned and update both translations. |
| Shared layout and interactions | `assets/site.css`, `assets/site.js`, `assets/theme-init.js` and `assets/platform-hero.css` |
| Interactive demo | `assets/product-demo.css`, `assets/product-demo.js` and the `assets/product-*.js` feature modules |
| Knowledge base | `knowledge.html`, `assets/knowledge.js` and `assets/guide-directory.js` |
| Guides | `guides/en/`, `assets/guide.js` and `assets/guide-walkthrough.js` |

To add a video in `assets/guide-videos.js`, use the guide filename without `.html` as the key and `guideMedia(folder, video, thumbnail)` as the value. The R2 folder must contain the MP4 under `VIDEO/` and the PNG under `THUMBNAILS/`. Check both the knowledge base card and the guide’s `#video` link.

### Deployment

Publish `index.html`, `index-el.html`, `knowledge.html`, `guides/` and `assets/` together, preserving their relative paths. Keep `CNAME` for the existing GitHub Pages domain. The site is static; the beta request form uses Tally and guide videos play directly from Cloudflare R2 using native browser controls. Both services require an internet connection.
