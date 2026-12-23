# Renaissance.Engineer

[The public site](https://renaissance.engineer/) is a static directory of people who build across disciplines. GitHub Pages publishes only `v3/` on each push to `main`. Keep working notes and test data outside that directory.

## Preview

From the repository root, run `python3 -m http.server 8427 --bind 127.0.0.1 --directory v3`. Open [the directory](http://127.0.0.1:8427/). The site needs no build step, credentials or package installation. Google Fonts are optional.

## Smoke checks

- At desktop and phone widths, open two directory entries in succession. Check that the first closes. Follow Join and check that the form is visible. Skip submissions.
- Open `graph.html` and switch between People, Everything and Visions. Check that the header leaves the three buttons accessible.
- Follow the header links to `visions.html`, `showcase.html`, `feed.html`, `lists.html` and `manifesto.html`. Check the page titles and the link back to the directory.
- Open [Paths](http://127.0.0.1:8427/paths.html) in a disposable profile. Start a thread with a fictional question and memory. Add a past experience and move it earlier. Reflect on a missing experience, plan it and record what happened. Create a branch, reload, and follow the link to its parent.
- Select one item for export and verify that the downloaded file contains only that item. Delete the test parent and check that the branch survives. Test with storage disabled to see the warning.
- Follow the optional [disc experiment](http://127.0.0.1:8427/disc.html). Try painting with touch or the arrow keys and Space. Spin, stop and print the sheet at actual size. Copy a link, open it in another profile, and pass on a change. Only the two designs and the current message travel in the fragment. Older Paths disc links redirect with their fragment intact.

Paths v3.2 keeps threads, disc drafts, the theme and earlier worksheet notes in local storage on the current origin. The [original worksheet](http://127.0.0.1:8427/disc.html#path) still reads its existing notes. Clearing site data removes local saves. Anyone with access to this browser profile can read them. Each user selects what to export. The site has no account or sync service.
