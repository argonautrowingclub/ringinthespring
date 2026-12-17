# Ring in the Spring: prompts for Claude Code

Unzip this folder, open it in Claude Code, and paste the prompts one at a time.
`design/` holds the approved design. Do prompt 3 only when you want the page online.

---

## Prompt 1: build the page

```
Build a one-page static website for Ring in the Spring, an indoor rowing relay run by Argonaut Rowing Club in Toronto on February 27, 2027.

The approved design is in design/:
- design/reference.html is the finished page as plain HTML. It is the source of truth for wording, colours, sizes, spacing and behaviour. Read all of it before you start.
- design/desktop.png (1440 px wide), design/tablet.png (820 px) and design/phone.png (390 px) show how it should look.
- design/images/ and design/logos/ hold the photos, logos, favicon and share image.

Set-up
- Create the Astro project in this folder, using the current version of Astro and plain CSS. No Tailwind, no React, no CMS, no tracking.
- The finished site must be static files only.
- Leave design/ as it is. Copy what you need out of it.

Structure
- One component per section, in this order: Hero, HowItWorks, Races, Cost, OnTheDay, Questions, SignUp, Footer.
- Shared components: SignUpForm (used twice), Button, and StrokeBars for the coloured bars.
- Put the event facts (date, venue, price, email address, races, questions) in one file, src/data/event.ts, so they can be changed in one place.
- The reference uses inline styles. Turn them into tidy CSS with variables for the colours. Keep the same sizes, including the clamp() values, container queries and the 900 px breakpoint.

Details to get right
- Fonts: Smooch Sans 800 and Barlow 400 and 600. Install them from Fontsource so they load from our own site, not from Google.
- Headlines are uppercase and slanted with skewX(-12deg). Smooch Sans has no italic, so don't use font-style: italic.
- Use Astro's image component for the photos so phones get smaller files. Load the hero photo first and the others lazily. Keep the alt text and the crop positions.
- Keep the relay splitter working ("Four equal pulls", "Quick swaps", "Play to strengths"), in a small plain script.
- Keep the questions as native <details> elements, and the race list as a real table that stacks on phones.
- Keep the bar animation, and turn it off for people who prefer reduced motion.
- Every link and button needs a visible focus outline.

Forms
- The forms don't send or store anything yet. When someone submits one, show the same "Sign-ups aren't open yet" message as the reference. Never show a message suggesting they've signed up.
- Keep all the form logic in SignUpForm so we can connect it later.

Page information
- Title: "Ring in the Spring: indoor rowing relay, Toronto, February 27, 2027"
- Write a one-sentence description from the wording on the page. Use share.jpg as the share image and favicon.svg as the icon.
- Add a noindex tag, controlled by one setting, so search engines ignore the site until launch.

Use the wording exactly as it is in reference.html. Don't rewrite, add or invent anything. If something looks like a mistake, list it for me at the end instead of changing it.

When you've finished, run the build, fix any errors, start the local preview and give me the address.
```

---

## Prompt 2: check it against the design

```
Compare the site with the approved design and fix the differences.

1. Take full-page screenshots of the built site at 1440, 820 and 390 px wide, with the bar animation turned off. Compare them section by section with design/desktop.png, design/tablet.png and design/phone.png. Look at type size, spacing, photo crops, slants, colours and line breaks.
2. Compare all the text on the built page with design/reference.html. It should match word for word.
3. At 320, 390, 820, 1440 and 1920 px, check that nothing overlaps, gets cut off or scrolls sideways.
4. Using only the keyboard, go through the menu, splitter, questions, forms and links. Check that the focus outline always shows.
5. Try all three splitter buttons, and submit both forms with valid and invalid details.
6. Run an accessibility check with axe, and run Lighthouse for mobile. Fix any accessibility errors and anything slow that's easy to fix.

Fix what you find, then check again. Finish with a short list of what you changed and anything that still differs from the design.
```

---

## Prompt 3: put it online

```
Put this site online with GitHub Pages.

- Create a GitHub repository called ring-in-the-spring. Before you create it, ask me which account or organisation it belongs in, and whether it should be public or private. Tell me if my GitHub plan only allows Pages on public repositories.
- Commit the project with a short README covering how to run it, where to change the event details and how to turn off noindex.
- Add a GitHub Actions workflow that builds and publishes the site on every push to main. Follow Astro's current guide for GitHub Pages.
- For now, use the normal github.io address. Set Astro's site and base values to match, and check that the images, fonts, icon and menu links all work there.
- Keep noindex on.
- Don't set up ringinthespring.com or change any DNS yet. Make the switch a one-line change later, and explain it in the README.

When it has published, open the live address, check it on desktop and phone widths, and send me the link.
```
