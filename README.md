# Open Water Field Notes

An unofficial, searchable study companion based on the ISC Diver Open Water Diver course. The study notes, practice quiz (`/quiz/`), and glossary (`/glossary/`) are public; the timestamped transcripts are encrypted and can be unlocked at `/transcript/`. No course audio is hosted here.

## Preview locally

Run `python3 -m http.server 8000` from this folder, then open <http://localhost:8000>. No package installs or build step are needed. Edit the study notes in `index.html`.

To regenerate the table walkthrough GIF after editing its example, run `uv run --python python3 scripts/make-dive-table-gif.py`. The GIF is checked in; the Pages workflow does not need Pillow or a rendering step.

The interactive air tables use the supplied ISC prototype values in `dive-table-data.mjs`. Run `node --test scripts/dive-table-data.test.mjs` to check the example and lookup boundaries.

## Update the encrypted transcripts

With Node.js 22 or later, run:

```bash
node scripts/encrypt-transcript.mjs "/path/to/Full Transcript.md"
```

By default this uses `~/Library/Application Support/Open Water Field Notes/transcript-password.txt`, generating a random password there on first run. Pass a different password file path as the second argument if needed. Never commit the plaintext transcript or the password.

GitHub Pages serves the encrypted archive publicly. The browser decrypts it locally using the password; this is not server-side authentication or a rate-limited login. Use a randomly generated password. Changing it only protects new archives: old encrypted copies may remain accessible in Git history.

## Publish with GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) publishes each push to `main`. You can also redeploy from **Actions → Deploy to GitHub Pages → Run workflow** and select `main`.

If you fork this repo, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** before running the workflow.

Once GitHub finishes the deployment, the site will be available at <https://daltonlim.github.io/open-water-dive-notes/>.
