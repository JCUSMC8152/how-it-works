# Experiences 151–200: release repair and verification

Source for the fifty additions was committed November 30, 2026. Public release was verified December 1, 2026. These are distinct milestones.

The project uses Cloudflare Pages direct upload; a GitHub push alone did not publish the additions. CGHMain reproduced a Windows cp1252 UnicodeEncodeError in the builder. PR #4 makes text encoding explicit, corrects stale qualification counts, server ports and accessible navigation selectors, and makes browser failures close cleanly. The 200% zoom check also exposed navigation overflow, fixed by allowing the header and links to wrap. The existing 1–150 lesson records are unchanged.

Final CGHMain qualification passed 211 model tests, all 200 local routes and 206 sitemap entries, 114 desktop/mobile lesson journeys, and 27 no-JavaScript/200% zoom checks. The uploaded bundle matches all 424 tested assets. Production deployment `30c3aaef-b6bb-4dac-91cf-0f9f7c0de4dd` uses qualified source `6281aa7d40657fcc16b6408064f9b49252706283`; all 424 public assets and 200 lesson routes matched, security headers passed, and 12 representative live desktop/mobile journeys passed.

See DEPLOYMENT-200.json and asset-manifest-200.json. Earlier release evidence remains historical. Mobile contexts are emulated; native screen-reader testing was not performed. New diagrams depict qualitative sequences and do not establish real-world operating limits.
