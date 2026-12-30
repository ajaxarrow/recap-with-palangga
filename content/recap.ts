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
    openNow: "Open it now",
  },

  // First letter. Each item in "paragraphs" is one paragraph.
  letterOne: {
    envelopeTo: "For palangga",
    openHint: "Tap the seal to open",
    openLabel: "Open the first letter",
    greeting: "Palangga,",
    paragraphs: [
      "Before we welcome the new year, I want to pause and tell you how grateful I am for every memory we made in this one.",
      "Before we make new memories, I just want to share this with you, so together we can remember all of the memories we made. All the glowing moments, whether they were warm or not. Let's gather all of these colorful memories and let them light the fire we carry into the new year.",
    ],
    signOff: "Love,",
    signature: "Axl",
    next: "Next",
  },

  // Our memories, shown in this order. "width" and "height" are the photo's size
  // in pixels, so the frame keeps its shape and nothing gets cropped.
  // "look" is the card style: print, polaroid, full, wide, film, phone or special.
  // "date" is optional.
  // If you change a photo, give the file a NEW name (see the README).
  memories: {
    title: "Memories throughout the year",
    hint: "Swipe to see each one",
    yearSeal: "1 year",
    photos: [
      { src: "/photos/memory-01.600e3ad7.webp", width: 813, height: 1080, alt: "Selfie of us on our first date of the year", caption: "First date of 2026", date: "Jan 6", look: "polaroid" },
      { src: "/photos/memory-02.a3b73c5b.webp", width: 810, height: 1080, alt: "Mirror selfie of us at the mall", caption: "First mall date of the year", date: "Jan 11", look: "full", focus: "24% 60%" },
      { src: "/photos/memory-03.08be218b.webp", width: 810, height: 1080, alt: "Palangga holding her framed handprint painting", caption: "This is the first thing on our bucket list that we've accomplished, to have a painting date with you", date: "Jan 12", look: "print" },
      { src: "/photos/memory-04.bc5dcdb0.webp", width: 1006, height: 1080, alt: "Piggyback ride in front of green hills", caption: "Our Sabangan date. Even though it was with friends, I truly appreciate having moments with you here", date: "Jan 19", look: "print" },
      { src: "/photos/memory-05.be98b2e8.webp", width: 813, height: 1080, alt: "Selfie of us wearing sunglasses", caption: "My birthdaaaay. Thank you for surprising me on this day with tons of gifts, ga. Even tho I'm very hotheaded hehe", date: "Jan 26", look: "special", badge: "candle" },
      { src: "/photos/memory-06.e4a1546e.webp", width: 813, height: 1080, alt: "Selfie of us inside church", caption: "Our first church date of the year", date: "Feb 1", look: "polaroid" },
      { src: "/photos/memory-07.07046375.webp", width: 810, height: 1080, alt: "The two of us looking out from the view deck", caption: "The first time we hiked the view deck. The first and the last, lol", date: "Feb 7", look: "full", focus: "45% 100%", captionTop: true },
      { src: "/photos/day-0208-1644.d4ac08a5.webp", width: 960, height: 723, alt: "Us having Jollibee by the window", caption: "Jabi date", date: "Feb 8", look: "wide" },
      { src: "/photos/day-0216-1204.0c8beaf6.webp", width: 813, height: 1080, alt: "Us making pouty faces", caption: "Batchoy date", date: "Feb 16", look: "polaroid" },
      { src: "/photos/day-0222-1611.bee0595e.webp", width: 810, height: 1080, alt: "Us leaning on each other inside church", caption: "Simba yan sila", date: "Feb 22", look: "full", focus: "38% 100%", captionTop: true },
      { src: "/photos/day-0222-1628.12351771.webp", width: 960, height: 723, alt: "Selfie of us after church", caption: "Jabi after simba", date: "Feb 22", look: "wide" },
      { src: "/photos/memory-lego.8ee1cf4e.webp", width: 810, height: 1080, alt: "A lego flower set we built", caption: "Building pretty and cutesy lego tulips", date: "Mar 7", look: "print" },
      { src: "/photos/day-0309-1101.3916149b.webp", width: 607, height: 1080, alt: "Four funny selfies of us", caption: "First Mang Inasal date of the year", date: "Mar 9", look: "film" },
      { src: "/photos/day-0321-0000.3599c506.webp", width: 720, height: 1080, alt: "Us sitting under a bamboo hut at night", caption: "Kaamulan date", date: "Mar 21", look: "full", focus: "50% 100%", captionTop: true },
      { src: "/photos/memory-08.c516b7b9.webp", width: 960, height: 723, alt: "Selfie of us under the trees at Palaro", caption: "Palaro dateeee", date: "Mar 23", look: "wide" },
      { src: "/photos/day-0326-1828.ba156378.webp", width: 960, height: 720, alt: "A bucket of chicken and spaghetti", caption: "Jabi celebration after Palaro (arnis player man ang palangga)", date: "Mar 26", look: "print" },
      { src: "/photos/day-0424-1327.220cf770.webp", width: 813, height: 1080, alt: "Selfie of us, Axl wearing a cap", caption: "First date after my Luzon escapade (uban na unta sa sunod 🤞)", date: "Apr 24", look: "polaroid" },
      { src: "/photos/day-0512-1200.5fe39ab8.webp", width: 597, height: 1080, alt: "Us with a funny crying face filter", caption: "Fullbright date", date: "May 12", look: "print" },
      { src: "/photos/memory-09.7746f5b1.webp", width: 813, height: 1080, alt: "Night selfie after jogging", caption: "Our first jog together", date: "Jun 14", look: "full", focus: "42% 50%" },
      { src: "/photos/day-0624-1237.8365bcd6.webp", width: 813, height: 1080, alt: "Selfie of us at the bus stop", caption: "Random pic at Lumbo bus stop", date: "Jun 24", look: "print" },
      { src: "/photos/day-0702-0037.47fff233.webp", width: 486, height: 1080, alt: "A silly late night video call", caption: "HAHAHAHHAHA", date: "Jul 2", look: "phone" },
      { src: "/photos/day-0704-0843.dd187298.webp", width: 813, height: 1080, alt: "Selfie of us both in white", caption: "Nakawhite yan sila", date: "Jul 4", look: "polaroid" },
      { src: "/photos/memory-10.48485efb.webp", width: 810, height: 1080, alt: "Bouquet, cake and food for our anniversary", caption: "Our first anniversary. (Away pa iyan sila HAHAHAHA)", date: "Jul 12", look: "special", badge: "year" },
      { src: "/photos/memory-11.580c7860.webp", width: 607, height: 1080, alt: "Four photos of us posing at the cinema", caption: "Our first movie date this year", date: "Aug 2", look: "film" },
      { src: "/photos/day-0806-0000.2aa1887f.webp", width: 810, height: 1080, alt: "Us looking serious under a tree", caption: "Pak sino ka diyan", date: "Aug 6", look: "full", focus: "45% 50%" },
      { src: "/photos/day-0809-2018.a7a1d832.webp", width: 960, height: 960, alt: "Palangga giving a grumpy side eye", caption: "Suko iyan siya HHHSHSHSHSH", date: "Aug 9", look: "polaroid" },
      { src: "/photos/memory-12.ed58efac.webp", width: 810, height: 1080, alt: "Palangga holding up burgers", caption: "Angel's Burger date yan sila", date: "Aug 23", look: "print" },
      { src: "/photos/day-0904-1602.8f0f0cef.webp", width: 607, height: 1080, alt: "Four copies of our cafe selfie", caption: "Pizza cafe date (best pizza)", date: "Sep 4", look: "film" },
      { src: "/photos/day-0906-1048.84e9881e.webp", width: 960, height: 960, alt: "Us being silly on the bus", caption: "Random bus pic", date: "Sep 6", look: "print" },
      { src: "/photos/memory-13.101fb821.webp", width: 810, height: 1080, alt: "Our reflection in a window by the pool", caption: "You finally agreed to join me at a family event to meet my family. (I'm so happyyyy)", date: "Sep 6", look: "polaroid" },
      { src: "/photos/day-0925-1155.0c4b1e85.webp", width: 960, height: 720, alt: "Palangga making a face over chicken", caption: "Jabi again HAHAHHAHAA", date: "Sep 25", look: "wide" },
      { src: "/photos/memory-14.eb2ff255.webp", width: 720, height: 1080, alt: "Palangga holding flowers and a birthday cake", caption: "Your birthday. You look so stunning here, my loveee", date: "Oct 2", look: "special", badge: "candle" },
      { src: "/photos/day-1009-2046.127f162c.webp", width: 486, height: 1080, alt: "Video call with matching inhalers", caption: "Mga masakiton yarn HAHAHHAA", date: "Oct 9", look: "phone" },
      { src: "/photos/day-1011-1650.d3f5eaf8.webp", width: 607, height: 1080, alt: "Palangga taking photos of the food", caption: "Another date", date: "Oct 11", look: "full", focus: "50% 45%" },
      { src: "/photos/day-1122-1745.c8985a6a.webp", width: 960, height: 723, alt: "Us at Mang Inasal with halo-halo", caption: "Last Mang Inasal date of the year", date: "Nov 22", look: "wide" },
      { src: "/photos/day-1211-1101.91d558eb.webp", width: 813, height: 1080, alt: "Selfie of us at McDonald's", caption: "Last McDo date of the year", date: "Dec 11", look: "print" },
      { src: "/photos/memory-15.92c57ced.webp", width: 960, height: 723, alt: "Us on our last date of the year", caption: "Our last date this year", date: "Dec 20", look: "special", badge: "heart" },
    ],
    next: "Next",
  },

  // The "wrapped" cards.
  wrapped: {
    title: "Our year, wrapped",
    hint: "Swipe to see each one",
    spot: {
      title: "Favorite spot",
      photo: { src: "/photos/extra-01.9c5cc19d.webp", width: 960, height: 723, alt: "The two of us sharing bowls of batchoy", caption: "The best batchoy in the city" },
    },
    thing: {
      title: "Favorite thing to do",
      photos: [
        { src: "/photos/extra-06.0ae5c7fa.webp", width: 960, height: 723, alt: "Selfie of us eating chicken together", caption: "Our favorite thing to do is eating" },
        { src: "/photos/extra-07.95c0eaff.webp", width: 960, height: 723, alt: "Selfie of us at a table by the window", caption: "Our favorite thing to do is eating" },
      ],
      caption: "Our favorite thing to do is eating",
    },
    movie: {
      title: "Movie night",
      ticket: "Admit two",
      photo: { src: "/photos/extra-02.7f3f4ae1.webp", width: 960, height: 723, alt: "The two of us outside the cinema at the mall", caption: "After watching Sunrise on the Reaping" },
    },
    portrait: {
      title: "My favorite picture of you",
      photo: { src: "/photos/extra-03.95cd2ea6.webp", width: 810, height: 1080, alt: "Palangga in her uniform, smiling on a tree-lined path", caption: "This is my favorite picture of you that I captured this year. You look very professional, and I can really imagine you teaching in front of your students." },
    },
    blooper: {
      title: "Blooper",
      doodle: "zzz",
      photo: { src: "/photos/extra-04.5863e577.webp", width: 810, height: 1080, alt: "Palangga asleep over her notes", caption: "Mastudy daw iyan siya" },
    },
    business: {
      title: "Our small business",
      photo: { src: "/photos/extra-05.1e40ab5a.webp", width: 960, height: 723, alt: "The two of us at our thrift selling spot", caption: "Us while selling thrifted clothes. We really earn a lot of money from our small thrifting business" },
    },
    next: "Next",
  },

  // The song that plays with the second letter.
  song: {
    title: "Bawat Daan",
    artist: "Ebe Dancel",
    file: "/music/bawat-daan.ac81d1b7.mp3",
    cover: "/music/sleeve.28e6ccba.webp",
    coverAlt: "Record sleeve with tulips for Bawat Daan by Ebe Dancel",
    // The photo shown under the record.
    photo: { src: "/photos/extra-08.0a0597e7.webp", width: 813, height: 1080, alt: "Selfie of us on a field, palangga holding flowers", caption: "" },
  },

  // Second letter.
  letterTwo: {
    title: "One more letter",
    tapToPlay: "Tap to play",
    greeting: "My love,",
    // Set large, right after the first paragraph.
    highlight: "You are always the answer.",
    paragraphs: [
      "This is the song I want to describe our year. There were tons of obstacles along the way, but I am very happy that I have you. Even in my darkest days, you are always a ray of light for me. I will always love you, palangga.",
      "This year was a rollercoaster, full of emotions and memorable experiences that we will always treasure. Through every climb and every drop, I'm glad it was your hand I was holding.",
      "I know it wasn't perfect, my love. We had plans for the things we wanted to do this year. Some we accomplished, and others remained just plans. It's disappointing, I know, but it only means there are still things we haven't done and can still do next year. Those plans aren't lost. They're just waiting for us.",
      "This coming 2027 will be the culmination of all our hard work, my love. The whole of 2026 was preparation. Everything we sowed this year, we will reap in the next.",
      "I am always so grateful for you, my love. May 2027 be our year.",
    ],
    signOff: "Love,",
    signature: "Axl",
    songBlocked: "The song did not start. Tap play to try again.",
    next: "Next",
  },

  // The tulips at the end, drawn with letters.
  tulips: {
    title: "For you, palangga",
    message: "To a prosperous year, full of blessings ahead of us.",
    hint: "Drag to turn, tap a bloom",
    // The bouquet is written with this word, over and over.
    word: "palangga",
    still: "/photos/tulips-still.a363d995.webp",
    bouquetLabel: "A bouquet of tulips drawn with letters. Arrow keys turn it, Enter sends hearts.",
    next: "Next",
  },

  // The table of contents at the end.
  menu: {
    title: "Happy New Year,\npalangga",
    newYear: "2027-01-01T00:00:00+08:00", // midnight in the Philippines
    countdown: "2027 begins in",
    arrived: "2027 is here, and it is ours.",
    photo: { src: "/photos/memory-04.bc5dcdb0.webp", width: 1006, height: 1080, alt: "Piggyback ride in front of green hills" },
    letterOne: "The first letter",
    memories: "Memories throughout the year",
    wrapped: "Our year, wrapped",
    letterTwo: "The second letter",
    tulips: "Your tulips",
    playAgain: "Play it again",
  },

  // Small buttons used around the site.
  labels: {
    backToMenu: "Menu",
    backToMenuLong: "Back to menu",
    play: "Play the song",
    pause: "Pause the song",
    previous: "Previous card",
  },
} as const;
