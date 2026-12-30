# For palangga

A small New Year keepsake site. Made to be opened on a phone.

Scenes: loading, first letter, memories, our year wrapped, second letter with
the record player, tulips drawn with letters, and a menu.

The loading heart is real: it downloads every photo, font, the song and the
tulips before moving on, so nothing has to load later.

## Run it on your computer

1. Install Node.js 20.9 or newer.
2. `npm install`
3. `npm run dev`, then open http://localhost:3000

## Change the words

Open `content/recap.ts`. All letters, captions, button labels, photo file names
and the song title and artist are there. Change only the text between quotes.

## Important: a changed file needs a new name

Phones are told to keep photos and music for a year. If you replace a file but
keep its name, she may still see the old one. Always save it under a new name
(for example `memory-01-v2.webp`) and update that line in `content/recap.ts`.
The letters and numbers in the current names are a version code of this kind.

## Change or add photos

1. Make the photo small first: WebP or JPG, about 1080 pixels on the long side,
   under roughly 150 KB. Convert iPhone HEIC photos, and remove location data.
2. Put it in `public/photos/` with a new name.
3. In `content/recap.ts` set its `src`, `caption`, `alt`, and its `width` and
   `height` in pixels. The frame uses those to keep the photo's shape, so
   nothing is cropped.
4. To add a memory, copy one line in `memories.photos` and edit it.

## Change the song

1. Put a new MP3 (about 100 to 128 kbps) in `public/music/` with a new name.
2. For the sleeve, add a square picture there, also with a new name.
3. Change `file`, `cover`, `title` and `artist` under `song` in `content/recap.ts`.

## Put it online with Vercel

1. Push this folder to GitHub.
2. Go to vercel.com, choose **Add New > Project**, and pick the repository.
3. Press **Deploy**. No settings or keys are needed.
4. Send her the link. Every later push updates the site.

The site asks search engines not to list it, but anyone with the link can open it,
and if the GitHub repository is public, anyone can see and download its files,
including the photos and the song.
