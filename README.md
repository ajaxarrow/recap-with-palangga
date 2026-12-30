# For palangga

A small New Year keepsake site. Made to be opened on a phone.

## Run it on your computer

1. Install Node.js 20.9 or newer.
2. `npm install`
3. `npm run dev`, then open http://localhost:3000

## Change the words

Open `content/recap.ts`. All letters, captions, the Wrapped cards, button labels
and the song title and artist are there. Change only the text between quotes.

## Swap the photos

1. Put your photos in `public/photos/` named `highlight-1.jpg` to `highlight-6.jpg`,
   replacing the dummy ones. Portrait and landscape both work (the edges get cropped to fit).
2. Use JPG. iPhone HEIC photos must be converted first (share or export as JPEG).
3. Update each `caption` and `alt` in `content/recap.ts`.

Using another name or file type? Change the `src` line for that photo too.

## Swap the song

1. Replace `public/music/song.mp3` with your song (keep the name).
2. Replace `public/music/album-cover.jpg` with a square picture.
3. Change `title` and `artist` under `song` in `content/recap.ts`.

## Put it online with Vercel

1. Push this folder to GitHub.
2. Go to vercel.com, choose **Add New > Project**, and pick the repository.
3. Press **Deploy**. No settings or keys are needed.
4. Send her the link. Every later push updates the site.

The site asks search engines not to list it, but anyone with the link can open it,
and if the GitHub repository is public, anyone can see its files and photos.
