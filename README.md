# Renaissance.Engineer

[The public site](https://renaissance.engineer/) is a static directory of people who build across disciplines. GitHub Pages publishes only `v3/` on each push to `main`. Keep working notes and test data outside that directory.

## Preview

From the repository root, run `python3 -m http.server 8427 --bind 127.0.0.1 --directory v3`. Open [the directory](http://127.0.0.1:8427/). The site needs no build step, credentials or package installation. Google Fonts are optional.

## Smoke checks

- At desktop and phone widths, open two directory entries in succession. Check that the first closes. Follow Join and check that the form is visible. Skip submissions.
- Open `graph.html` and switch between People, Everything and Visions. Check that the header leaves the three buttons accessible.
- Follow the header links to `visions.html`, `showcase.html`, `feed.html`, `lists.html` and `manifesto.html`. Check the page titles and the link back to the directory.
- Open [Paths](http://127.0.0.1:8427/paths.html). Paint a patch with touch or use the arrow keys and Space. Try a repeat pattern, change width, spin, stop and preview the printed sheet at actual size.
- Copy a disc link with a sample message. Open it in another browser profile, change the disc and copy a new link. The fragment carries two designs and only the new sender’s optional message. Verify the previous message stays out of the new link.
- At [the project worksheet](http://127.0.0.1:8427/paths.html#path), enter two fictional notes. Select one and check the preview and text download. Reload, then erase the notes in the test profile and reload again. Do this in a disposable profile to protect existing data.

Paths v3.1 keeps drafts, the theme and notes in local storage on the current origin. Clearing site data removes them. No account or server sync is available. Anyone with a disc link can read its contents. The preview image uses the starter disc.
