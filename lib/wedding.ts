import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The couple's lettering reads "Daniel and Rhose", so the site shows the groom first: "Daniel & Rhose"
  groom: "Daniel",
  bride: "Rhose",
  groomFull: "Daniel",
  brideFull: "Rhose",
  monogram: ["D", "R"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // transparent PNG, dark shapes (made from monogram.png)
  // the couple's names as lettering (envelope card, dashboard); "" = typed names instead (dusty rose, made from images/details/coupleName.png)
  nameImage: "/monogram/couple-name.webp",
  // white lettering for the sky on the opening screen and the hero photo (made from images/details/coupleName.png); "" = nameImage
  nameImageLight: "/monogram/couple-name-light.webp",
  hashtag: "#DANextChapterwithRHOSE", // the couple's wedding hashtag ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — ceremony at 4:00 PM, reception at 6:00 PM
  dateISO: "2027-02-14T16:00:00+08:00",
  dateLabel: "February 14, 2027",
  endISO: "2027-02-14T22:00:00+08:00", // end of the reception (for search engines' event listing)

  meta: {
    title: "Daniel & Rhose · February 14, 2027 · Wedding Invitation",
    description: "Together with their families, Daniel & Rhose joyfully invite you to celebrate their spring wedding on Sunday, February 14, 2027 — ceremony at 4:00 PM at The Atrium and reception at the Main Hall, Don Jose Heights Clubhouse, Quezon City. Open your invitation and kindly RSVP by January 14, 2027.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (1200 × 630 JPEG made from og/LinkPreview.png)
    image: "/og/daniel-rhose-preview.jpg",
    imageWidth: 1200, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 630,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/Tahanan%20-%20Wedding%20Version%20(c)%20El%20Manu%20%26%20Jessy%20Kang%20%5BOfficial%20Audio%5D.mp3", // "Tahanan" (Wedding Version)

  // Both at Don Jose Heights Clubhouse: the ceremony in The Atrium, the reception in the Main Hall.
  ceremony: {
    label: "Ceremony",
    name: "The Atrium, Don Jose Heights Clubhouse",
    address: "Don Jose Heights, Quezon City",
    time: "4:00 PM",
    image: "ceremony",
    images: ["/images/details/ceremony-venue.webp"] as string[], // empty = the "ceremony" photo slot
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Don+Jose+Heights+Clubhouse+Quezon+City",
  },
  reception: {
    label: "Reception",
    name: "Main Hall, Don Jose Heights Clubhouse",
    address: "Don Jose Heights, Quezon City",
    time: "6:00 PM",
    image: "reception",
    images: ["/images/details/reception-venue.webp"] as string[], // empty = the "reception" photo slot
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Don+Jose+Heights+Clubhouse+Quezon+City",
  },


  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "", // the section hides itself until a YouTube link is added
    thumbnail: "/images/landscape/couples%20(4).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // "Our Story": a photo-booth strip of the chapters' photos beside their paragraphs, signed by the couple.
  // Each chapter is one paragraph; its photo (if any) goes in the strip. Edit in the dashboard (Love Story).
  loveStory: {
    eyebrow: "With love",
    title: "Our Story",
    intro: "",
    chapters: [
      { when: "2019", title: "A Chance Encounter", image: "/images/story/story-1.webp",
        text: "Every love story has its own beautiful beginning, and theirs started with a chance encounter in 2019." },
      { when: "", title: "A Happy Crush", image: "/images/story/story-2.webp",
        text: "Their paths first crossed when Rhose was beginning her On-the-Job Training and Daniel was just a week into his very first job after graduation. What started as a simple “happy crush” soon blossomed into something neither of them expected. As they got to know each other, a simple admiration gradually turned into a love that grew deeper with every passing day." },
      { when: "", title: "Forever, Beneath the Lights", image: "/images/story/story-3.webp",
        text: "Through six beautiful years, they shared laughter, created countless memories, overcame challenges, and built a love that stood strong through every season. Then, beneath the dazzling lights of the Petronas Twin Towers in Malaysia, Daniel asked Rhose to spend forever with him—making their six-year journey only the beginning of a lifetime together." },
      { when: "", title: "Their Forever Begins", image: "",
        text: "Today, they celebrate not just the love that brought them together, but the beautiful journey that awaits them as they begin their forever." },
    ] as StoryChapter[],
  },

  // Wedding Day Timeline (edit times in the dashboard). note: shown under the moment; new lines are kept.
  scheduleTitle: "Wedding Day Timeline",
  scheduleIntro: "We can't wait to celebrate this special day with you! Here's a little guide to help you plan your day with us. Kindly take note of the schedule so you won't miss any of the special moments.",
  schedule: [
    { time: "3:30 PM", label: "Guest Arrival & Assembly" },
    { time: "4:00 PM", label: "Wedding Ceremony", place: "The Atrium, Don Jose Heights Clubhouse" },
    { time: "5:00 PM", label: "Post-Ceremony Photos" },
    { time: "5:30 PM", label: "Cocktail Hour & Guest Activities",
      note: "While we prepare for the reception, feel free to explore and enjoy the little treats we've prepared for you!",
      activities: [
        { name: "Photobooth", text: "Capture fun moments and take home a little memory of our special day." },
        { name: "Perfume Bar", text: "Create your own personalized scent as a wedding keepsake." },
        { name: "Coffee & Donut Corner", text: "Enjoy a cup of coffee and a sweet treat." },
        { name: "Grazing Table", text: "Help yourself to some light bites while waiting for the reception." },
      ] },
    { time: "6:00–6:30 PM", label: "Wedding Reception", place: "Main Hall, Don Jose Heights Clubhouse" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string; activities?: { name: string; text?: string }[] }[], // place = location; activities = little cards under a moment

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well.",
    note: "Rooms may fill up around the wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    hotels: [] as Hotel[],
  },

  // "Explore Ilocos Norte": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Quezon City",
    intro: "Staying a little longer? Here are a few places we love near the clubhouse.",
    spots: [] as Spot[],
  },

  // Spring motif: the colours guests are asked to wear (the Guest Attire palette)
  motif: [
    { name: "Powder Blue", hex: "#A9C6EE" },
    { name: "Butter Yellow", hex: "#F6E38C" },
    { name: "Ruby Red", hex: "#C93441" },
    { name: "Rose Pink", hex: "#F39DB8" },
    { name: "Lavender", hex: "#B99BE0" },
    { name: "Peach", hex: "#F8AF7C" },
  ],

  dressCode: {
    subtitle: "A Spring Garden", // under the title (the motif's name); "" = none
    guideImage: "", // attire illustration under the banner; "" = none
    showGuide: false,
    kind: "Formal / Semi-Formal Attire", // heading above the groups; "" = none
    showMotif: false, // the colour circles (each group below shows its own palette)
    intro: "", // "" = none
    showGroups: true, // the attire cards
    // Each group is a card: intro, picture(s), what gentlemen and ladies wear, its palette (painted swatches), a note and
    // a closing line. image / image2 with imageLabel / image2Label show side by side (e.g. Ladies and Gentlemen).
    groups: [
      {
        title: "Principal Sponsors",
        intro: "We would like to see you in Formal Attire/Semi-Formal that matches our wedding motif.",
        gentlemen: "Wear classic/modern barongs and black slacks",
        ladies: "Wear long gowns or elegant dresses in any shades of green.",
        colors: ["#A9C3A6", "#D3E3CF"],
        colorNames: ["Sage Green", "Mint Green"],
        image: "/images/details/sponsors-attire.webp",
        hidden: false,
      },
      {
        title: "Guest Attire",
        gentlemen: "",
        ladies: "",
        colors: ["#A9C6EE", "#F6E38C", "#C93441", "#F39DB8", "#B99BE0", "#F8AF7C"],
        colorNames: ["Powder Blue", "Butter Yellow", "Ruby Red", "Rose Pink", "Lavender", "Peach"],
        image: "/images/details/guest-ladies.webp",
        imageLabel: "Ladies",
        image2: "/images/details/guest-men.webp",
        image2Label: "Gentlemen",
        note: "To keep our wedding colors harmonious, we kindly ask that you avoid white and beige, as these are reserved for the bride and groom and shades of green as this is reserved for our dear principal sponsors.",
        closing: "Most importantly, come as your most beautiful, comfortable self—we can't wait to celebrate with you in full bloom!",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [
    { label: "Officiating Minister", ask: "our officiating minister" },
    { label: "Family Representatives of the Groom", ask: "our family representative" },
  ] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, Ninong (gentlemen, left) and Ninang (ladies, right); a Ninong followed
  // by a Ninang share a row as a couple, anyone else sits alone on their own side. Order = the printed entourage.
  invites: [
    { name: "Ptr. Michael Francis Benjamin", nickname: "", role: "our officiating minister", status: "approved" },
    { name: "Mr. Gualberto Delos Santos (†)", nickname: "", role: "Parents of the Groom", status: "approved" },
    { name: "Mrs. Yolanda Delos Santos (†)", nickname: "", role: "Parents of the Groom", status: "approved" },
    { name: "Mr. Roberto Gerodias", nickname: "", role: "Parents of the Bride", status: "approved" },
    { name: "Mrs. Marjuri Gerodias", nickname: "", role: "Parents of the Bride", status: "approved" },
    { name: "Mr. Roy Buenaventura", nickname: "", role: "our family representative", status: "approved" },
    { name: "Mrs. Elena Faelga", nickname: "", role: "our family representative", status: "approved" },
    { name: "Ptr. Michael Francis Benjamin", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Kimberly Benjamin", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Berlindo Tarampi", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Lilian Tarampi", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Ryan Benjamin", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Rhodalene Benjamin", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Jener Gonzales", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Katrina Gonzales", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Nathaniel Estrañero", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Arianne Estrañero", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Jorge Rasdas", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Trelly Joy Rasdas", nickname: "", role: "Ninang", status: "approved" },
    { name: "James Dulin", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Mikhaella Ysla", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Emmanuel Delos Santos", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Faye Faelga", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "John Marc Dacanay", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Mariane Rhyzel Gerodias", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Nathaniel Delos Santos", nickname: "", role: "Coin Bearer", status: "approved" },
    { name: "Prince Joseph Aboganda", nickname: "", role: "Bible Bearer", status: "approved" },
    { name: "Daniel Johnford Gerodias", nickname: "", role: "Ring Bearer", status: "approved" },
    { name: "Nathalia Zoey Grace Delos Santos", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Victoria Ellaine Gaguis", nickname: "", role: "Flower Girl", status: "approved" },
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  crew: [] as CrewGroup[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    deadline: "January 14, 2027",
    // "A note on guests"
    message:
      "As much as we would love to celebrate with everyone, our venue and guest list are limited. Our wedding is strictly by invitation, and only the names reserved for you on the guest list can be accommodated. Thank you for understanding!",
    maxGuests: 1,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "search" as RsvpMode,
    // groom's side, then bride's side (one seat each)
    guestList: [] as GuestEntry[], // add the names in the dashboard (RSVP → Guest list)
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "FAQs" (the reminders section): a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  // Answers keep their line breaks. outro: closing note under the questions.
  reminders: {
    title: "Frequently Asked Questions",
    intro: "We've gathered a few helpful details to make your experience with us as smooth and enjoyable as possible. If you have any other questions, feel free to reach out to us!",
    photos: [
      "/images/portrait/couples%20(2).webp", "/images/portrait/couples%20(5).webp",
      "/images/portrait/couples%20(8).webp", "/images/portrait/couples%20(11).webp",
    ] as string[],
    items: [
      { title: "Parking — Is parking available at the venue?", text: "Yes! Parking is available at the venue. Our parking attendants and wedding coordinators will be there to assist you upon arrival." },
      { title: "RSVP & Guest Confirmation — How do I RSVP?", text: "Kindly use the RSVP link provided on this invitation. Simply search for your name and confirm your attendance. Please make sure to submit your response no later than January 14, 2027.\n\nIf you have any questions or concerns, feel free to reach out to Daniel or Rhose through our social media accounts." },
      { title: "Is it really necessary to RSVP?", text: "Yes, absolutely! Your RSVP is very important to us. It helps us finalize our guest list, seating arrangements, and catering requirements to ensure everyone is comfortably accommodated. We kindly ask that only guests with confirmed RSVPs attend." },
      { title: "I initially declined, but my plans have changed. Can I still attend?", text: "We'd love to have you celebrate with us! However, since we have a limited number of seats and a finalized guest list, please reach out to us first. If a seat becomes available, we'll gladly let you know. Kindly avoid attending without prior confirmation, as we may no longer have an available seat." },
      { title: "I confirmed my attendance, but something came up and I can no longer make it. What should I do?", text: "While we would be delighted to celebrate with you, we completely understand that unexpected circumstances may arise. If your plans change, please let us know as soon as possible so we can make the necessary adjustments to our seating arrangements." },
      { title: "Seating Arrangements — Can I choose where to sit during the reception?", text: "We will have assigned seating arrangements prepared for everyone. Kindly follow the seating plan and our coordinators' assistance upon arrival so we can ensure a comfortable experience for all our guests." },
      { title: "Unplugged Ceremony — Eyes up, phones down, hearts open.", text: "The greatest gift you can give us during our ceremony is your presence. As we exchange our vows and begin this beautiful new chapter, we kindly request that everyone refrain from taking photos or videos during the ceremony.\n\nWe would love for you to be fully present in the moment while our official photographers and videographers capture every special detail. Don't worry, we'll be happy to share the beautiful photos with you afterward!" },
      { title: "Can I take photos and videos during the reception?", text: "Absolutely! While our ceremony will be unplugged, our reception is open for photos and videos. We love capturing memories, and we'd be delighted to see the special moments you get to capture throughout the celebration. So feel free to snap, record, and share the fun!" },
      { title: "When is the appropriate time to leave?", text: "We've poured our hearts into planning this celebration, and it would mean so much to have you with us until the end of the program. We kindly encourage everyone to stay and enjoy the entire celebration with us. Let's share laughter, create beautiful memories, take lots of photos, and make this day even more special together!" },
      { title: "What if I have dietary restrictions or food allergies?", text: "Your comfort and well-being matter to us! If you have any dietary restrictions or food allergies, kindly indicate them when submitting your RSVP so we can coordinate the necessary arrangements." },
      { title: "A little help from our dearest guests", text: "How can you help make our wedding day even more special? Here are a few little things we'd truly appreciate:\n\n• Pray with us. Please keep us in your prayers for favorable weather and for the continued blessings and guidance of our Lord as we begin this new chapter of our lives as husband and wife.\n• RSVP promptly. Kindly confirm your attendance as soon as your schedule allows, but no later than January 14, 2027.\n• Dress to celebrate. Please observe our dress code and come dressed for this special occasion.\n• Be on time. Arriving early will help you settle in comfortably and ensure you don't miss the beginning of the ceremony.\n• Follow the seating arrangement. Kindly follow your assigned seats during the reception.\n• Celebrate with us until the end. Your presence throughout the program would mean so much to us.\n• Join the fun! Participate in the activities, enjoy the food and booths, take pictures, and most importantly, have a wonderful time!" },
    ] as { title: string; text: string }[],
    outro: "Above all, thank you for being part of our story. Your presence, prayers, and love mean the world to us. We can't wait to celebrate this beautiful day with you!",
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    title: "Gift Guide",
    intro:
      "With all that we have, we are truly blessed! Your presence and prayers are that we request. But if you desire to give, nonetheless, monetary gift is the one we suggest!",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [
    ] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // with no account the section shows just the guide text
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "We'd love to see our special day through your eyes! Share your favorite photos and videos from our wedding on your social media platforms using our official wedding hashtag:",
    // the shared event album (Dots app): its own card with the QR, the album code and a link ("" url and qr hide it)
    album: {
      title: "Our Event Album",
      text: "See and share all special moments of the event in this album ✨",
      qr: "/QR/snap-and-share-web.png",
      code: "dKW4dotn5mKl",
      url: "https://web.dotstheapp.com/a?group=2591037&dlBy=danmary2027&code=dKW4dotn5mKl&utm_source=guest&utm_medium=share&utm_campaign=guest_event_album",
      button: "Open the Album",
    },
    // closing lines under the card (one paragraph per line)
    outro: ["Don't forget to tag us to relive these special moments through your posts!", "We can’t wait to celebrate this moment with you!"] as string[],
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: true, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: ["stay", "explore"] as string[], // Where to Stay / Explore: no hotels or places listed for this wedding
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow at", // the ceremony venue is named above it on the card; the reception hall below
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "02 · 14 · 27"] as string[],
    bouquet: "/decoration/flowerdecoration.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    dust: true, // floating petals of light
    // blush envelope with a rose-pink liner and the rose wax seal (see lib/opening.ts)
    colors: { envelope: "#f3c9d3", stripe1: "#f8dde4", stripe2: "#fff7f9", petal: "#f6d3dc", ink: "#c98597", seal: "#d6909f" } as Record<string, string>,
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/dresscode-m.webp", d: "/images/dresscode-d.webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/landscape/couples%20(1).webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(10).webp" },
      envRight: { m: "/images/landscape/couples%20(5).webp" },
      envCenter: { m: "/images/portrait/couples%20(6).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(1).webp",
      "/images/portrait/couples%20(5).webp",
      "/images/portrait/couples%20(7).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/g1-m.webp", d: "/images/g2-d.webp" },
      { m: "/images/g3-m.webp", d: "/images/g4-d.webp" },
      { m: "/images/portrait/couples%20(4).webp", d: "/images/g6-d.webp" },
      { m: "/images/g7-m.webp", d: "/images/g8-d.webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = {
  title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean;
  intro?: string; closing?: string; imageLabel?: string; image2?: string; image2Label?: string; colorNames?: string[];
};
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
/** People listed under the Entourage with their part (singers, musicians, coordinators). */
export type CrewGroup = { title: string; people: { name: string; part?: string }[] };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}
