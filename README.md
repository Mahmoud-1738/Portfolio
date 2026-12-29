# Mahmoud Suliman — Web developer portfolio

React 19, React Router and Vite. The homepage draws a rotating double helix with the Canvas 2D API. Visitors can pause it from the slide controls. Interior pages animate a ribbon of delayed waves. Both canvas effects share a pause control and stop when off screen. Motion is disabled for visitors who prefer reduced motion. GSAP handles section reveals. The Projects page loads its interactive phone separately on larger screens when motion is enabled.

## Run locally

Use Node 22.13+ or Node 24 and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run lint` and `npm run build` to check the source. Run `npm run preview` to serve the production build in `dist/`. The provided Vercel and Netlify rewrites support direct entry to project routes.

## Portfolio mode

The default internship build shows availability, projects, a CV and a short contact form. Old services links redirect to Projects in the same language. Set `VITE_PORTFOLIO_MODE=freelance` in the deployment environment and rebuild to restore the Services page, prices, sales links and enquiry fields. For local development, set it in `.env.local` and restart Vite.

## Optional music

Visitors press **Music** in the header to start playback. **Next track** skips to the next song. The playlist loops in order of most recent upload, with ties sorted by title. The site requests no music before the visitor presses a playback control.

The [audio analyser](src/music/response.js) measures bass, midrange and treble before the volume adjustment. Bass and sudden beats open the waves and the homepage helix. Midrange bends the waves and treble adds fine ripples and brightens the helix points. The motion control freezes both effects independently of playback. They also respect reduced motion.

1. Open `/music` or `/nl/music` to check the live playlist and preview an MP3 between one second and five minutes, up to 4 MiB. The preview stays on your device.
2. Select **Save MP3** to save a copy without ID3 tags or cover art. Choose a filename that works as a public track title. Only publish music you have the right to share. The file will be public and remain in Git history.
3. Select **Upload on GitHub** and upload the saved copy directly into `src/assets` using the **Mahmoud-1738** account. Commit to `main` in the GitHub web interface. Use a new filename to add a song, or the same filename to replace it. Delete a track in GitHub to remove it from playback. Vercel rebuilds automatically.

The [build check](scripts/verifyMusic.js) validates each MP3, requires a verified GitHub web commit by owner ID `180165597` for the latest change to its path and compares its original bytes with the signed revision. It strips tags and artwork before including audio in the site. Builds stop if GitHub cannot confirm an upload. Protect access to the repository and Vercel, since administrators can change the code or deployment settings.

Run `node --test tests/*.test.js` to check the file and ownership rules. Use `npm run dev` for local experiments. Production builds with music require a Git checkout or Vercel commit SHA and access to GitHub.

## Freelance work and languages

- English pages keep their existing URLs. Add `/nl` before the path to open a Dutch page. The header language switch preserves the current page and query string. Use the internal [Link and NavLink components](src/components/Link.jsx) with paths starting with `/`.
- Edit [services.js](src/data/services.js) for prices, units and copy in both languages. Keep service IDs stable so saved links such as `/nl/contact?service=shop` still work. Add client-approved quotes to `testimonials` with `author`, `en` and `nl`. An empty list hides that section.
- In freelance mode, the contact form uses the same service list. Career and general enquiries skip the budget field. Test `/contact?service=career` for recruitment. The email subject reflects the topic.
- Keep Dutch [project descriptions and captions](src/data/projects.nl.js) keyed by the corresponding English project ID. The original screenshots and CV are shared across languages.

## Content

- Edit [project entries](src/data/projects.js) to change the order, copy, stack, team type and external links. Each project needs a unique route ID, at least one image and a matching caption for each image. Use `live` for a website and `repository` for GitHub.
- The [EJH Photography website](https://www.ejhphotography.com/en) is the public destination for the team project. The [source repository](https://github.com/Levi-Elias/EJH-Photography) was unavailable to visitors during the review. The case study uses the supplied project README and screenshots of the public website. Photography © EJH Photography.
- Update the CV in `src/assets/CV.pdf`. The header links directly to the bundled file.
- The contact form uses Web3Forms. The existing public access key is in [Contact.jsx](src/pages/Contact/Contact.jsx). Keep the Web3Forms recipient, on-page email and CV current. Check the deployed domain in Web3Forms before relying on live delivery.

## Manual checks

1. On Home, use the mouse wheel, swipe, keyboard arrows and slide buttons. Check the destination for each word. Pause and resume the helix, then check that it stays still with reduced motion enabled.
2. On Projects, switch between the three views, filter by team or solo when both are available, search by technology, change year order and clear an empty result.
3. Open an individual project directly, use the gallery buttons and arrow keys, and check its website or source link.
4. Test About and Contact at narrow widths. Test form responses with a mocked endpoint to avoid sending test messages.
5. Turn on reduced motion and verify that the content is readable and the 3D model stays unloaded.

## Credits and performance

[Phone model by TechFreak](https://sketchfab.com/3d-models/iphone-15-pro-max-black-b6a3fb1799024cfe80537dbc92dabfdf), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The model was recompressed with Meshopt for local decoding. It uses local studio lighting and renders on demand as visitors rotate it. A WebP render of the same model appears while loading, on small screens, when WebGL is unavailable and when reduced motion is enabled. The Three.js chunk exceeds Vite’s default size warning threshold and is lazy-loaded only on the Projects route. Original project images remain available in the source tree. The website serves WebP versions from `src/assets/work/`.
