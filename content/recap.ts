// Everything you can personalise lives in this file: words, captions, labels
// and file paths. Change the text between the quotes, save, and you are done.

export const recap = {
  // Browser tab title and short description.
  meta: {
    title: "For palangga",
    description: "A little keepsake box for the new year.",
  },

  // First screen. It moves on by itself.
  loading: {
    slogan: "One last look at 2026, then hello, 2027.",
    status: "Opening your keepsake box",
  },

  // First letter. Each item in "paragraphs" is one paragraph.
  letterOne: {
    envelopeTo: "For palangga",
    openHint: "Tap the seal to open",
    openLabel: "Open the first letter",
    greeting: "Palangga,",
    paragraphs: [
      "Before we welcome the new year, I want to pause and tell you how grateful I am for every memory we made in this one.",
      "So before we make new ones, let's look back. Each moment we shared is an ember, still warm and still glowing. Let's gather them all and let them light the fire we carry into the new year.",
    ],
    signOff: "Love,",
    signature: "Axl",
    next: "Take me back, palangga",
  },

  // Six photos. "src" points to a file inside the public folder.
  // "alt" describes the photo for screen readers.
  highlights: {
    title: "Our highlights",
    hint: "Swipe to see each one",
    photos: [
      { src: "/photos/highlight-1.jpg", alt: "Highlight photo 1", caption: "Caption for highlight #1" },
      { src: "/photos/highlight-2.jpg", alt: "Highlight photo 2", caption: "Caption for highlight #2" },
      { src: "/photos/highlight-3.jpg", alt: "Highlight photo 3", caption: "Caption for highlight #3" },
      { src: "/photos/highlight-4.jpg", alt: "Highlight photo 4", caption: "Caption for highlight #4" },
      { src: "/photos/highlight-5.jpg", alt: "Highlight photo 5", caption: "Caption for highlight #5" },
      { src: "/photos/highlight-6.jpg", alt: "Highlight photo 6", caption: "Caption for highlight #6" },
    ],
    next: "There's more of us",
  },

  // The five recap cards.
  wrapped: {
    title: "Our year, wrapped",
    spots: {
      title: "Favorite spots",
      items: ["Our favorite spot #1", "Our favorite spot #2", "Our favorite spot #3"],
      note: "A short note about where we kept going back to",
    },
    hobbies: {
      title: "Favorite hobbies",
      items: ["Our favorite hobby #1", "Our favorite hobby #2", "Our favorite hobby #3"],
      note: "A short note about how we spent our time",
    },
    food: {
      title: "Favorite food",
      courses: [
        { course: "To start", dish: "Our favorite food #1" },
        { course: "The main", dish: "Our favorite food #2" },
        { course: "Something sweet", dish: "Our favorite food #3" },
      ],
      note: "Served with: a short note about us",
    },
    song: {
      title: "Our song",
      note: "A short note about why this one is ours",
      nowPlaying: "Now playing",
    },
    plans: {
      title: "Plans for 2027",
      items: ["Our plan #1", "Our plan #2", "Our plan #3", "Our plan #4"],
      note: "Tap a box to tick it off",
    },
    next: "One more letter",
  },

  // The song that plays with the second letter.
  song: {
    title: "Our song title",
    artist: "Artist name",
    file: "/music/song.mp3",
    cover: "/music/album-cover.jpg",
    coverAlt: "Album cover for our song",
  },

  // Second letter.
  letterTwo: {
    title: "One more letter",
    tapToPlay: "Tap to play",
    greeting: "My love,",
    paragraphs: [
      "This year was a rollercoaster, full of emotions and memorable experiences that we will always treasure. Through every climb and every drop, I'm glad it was your hand I was holding.",
      "I know it wasn't perfect, my love. We had plans for the things we wanted to do this year. Some we accomplished, and others remained just plans. It's disappointing, I know, but it only means there are still things we haven't done and can still do next year. Those plans aren't lost. They're just waiting for us.",
      "This coming 2027 will be the culmination of all our hard work, my love. The whole of 2026 was preparation. Everything we sowed this year, we will reap in the next.",
      "I am always so grateful for you, my love. May 2027 be our year.",
    ],
    signOff: "Love,",
    signature: "Axl",
    songBlocked: "The song did not start. Tap play to try again.",
    next: "Keep this with me",
  },

  // The table of contents at the end.
  menu: {
    title: "Our keepsake box",
    subtitle: "Open anything again, whenever you like",
    letterOne: "The first letter",
    highlights: "Our highlights",
    wrapped: "Our year, wrapped",
    letterTwo: "The second letter",
    playAgain: "Play it again",
  },

  // Small buttons used around the site.
  labels: {
    backToMenu: "Menu",
    backToMenuLong: "Back to menu",
    play: "Play the song",
    pause: "Pause the song",
    previous: "Previous card",
    next: "Next card",
  },
} as const;
