/* ------------------------------------------------------------------
   English — the site's words as they read in English. Titles set on
   several lines are arrays, one entry per line, so each language can
   break its own sentences where they read best.
   ------------------------------------------------------------------ */

export const en = {
  locale: "en",
  htmlLang: "en",

  meta: {
    siteTitle: "Wedding & Portrait Photographer in Lausanne, Switzerland | EM Photography",
    siteDescription:
      "Editorial documentary wedding photography in Switzerland and across Europe. Honest, intimate and timeless imagery for modern love stories.",
    ogLocale: "en_GB",
    experienceTitle: "Experience | EM Photography",
    experienceDescription:
      "Collections designed around the way you celebrate — weddings, elopements, civil ceremonies, portraits and love stories.",
    portfolioTitle: "Portfolio | EM Photography",
    portfolioDescription:
      "Documenting love in the softest way — selected wedding and couple stories in Switzerland, Italy and across Europe.",
    aboutTitle: "About Emra | EM Photography",
    aboutDescription:
      "Emra, the photographer behind EM Photography — a quiet attention to what remains.",
    contactTitle: "Contact | EM Photography",
    contactDescription:
      "Tell me what you want to remember — enquiries for weddings, couples and intimate celebrations in Switzerland and across Europe.",
    storyDescription: (name: string, place: string) =>
      `${name}, photographed in ${place} — a love story documented with softness, depth and intention.`,
  },

  common: {
    skipToContent: "Skip to content",
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      experience: "Experience",
      about: "About",
      contact: "Contact",
    },
    primaryNav: "Primary",
    footerNav: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeLink: "EM Photography — home",
    logoAlt: "EM Photography — Wedding & Portrait Photographer",
    instagram: "EM Photography on Instagram",
    whatsapp: "EM Photography on WhatsApp",
    placeStart: "Switzerland based",
    placeEnd: "Available across Europe",
    menuPlace: ["Switzerland based", "Europe"],
    copyright: "Copyright",
    credit: "Website by",
    enquire: "Enquire",
    language: "Language",
    languageNames: { en: "English", fr: "Français" },
  },

  home: {
    heroLabel: "EM Photography",
    philosophyLabel: "Philosophy",
    philosophyTitle: ["Where refined imagery", "meets genuine emotion."],
    place: "Wedding & Portrait Photographer based in Lausanne, Switzerland",
    approachLabel: "Approach",
    approachTitle: ["For all that words", "cannot hold."],
    approachBody: [
      "The fleeting glances, the hands that reach for one another, the laughter that fills a room. Often, the most beautiful moments are the ones we could never have planned.",
      "Rooted in documentary storytelling and guided by a subtle editorial sensibility, my approach is to capture life as it naturally unfolds, with a thoughtful eye for light, composition and the finer details.",
      "I believe in creating timeless imagery that preserves not only the essence of a moment, but the feeling of having lived it.",
    ],
    viewPortfolio: "Discover my work",
    panelOneLines: ["For those drawn to photographs that", "reveal more the longer you look."],
    panelOneMeta: "The beauty of looking closer.",
    storiesLabel: "Selected stories",
    storiesTitle: "Stories worth remembering.",
    storiesBody:
      "Every story carries a beauty of its own. From moments of quiet intimacy to expressions of raw emotion, each photograph becomes part of something greater \u2014 a collection of memories to revisit, relive and cherish long after the moment has passed.",
    storiesCta: "Explore the portfolio",
    aboutLabel: "Behind the lens",
    aboutTitle: ["Finding beauty in the", "seemingly ordinary."],
    aboutBody: [
      "Behind EM Photography lies a fascination with human connection, fleeting moments and the beauty found in everyday life.",
      "Based in Lausanne, Switzerland, my work is guided by sensitivity, curiosity and an appreciation for imagery that feels both honest and artfully composed.",
      "To create photographs that feel unmistakably like you \u2014 this is at the heart of everything I do.",
    ],
    moreAboutMe: "More about me",
    panelTwoText: "Documenting the raw beauty of love.",
    panelTwoMeta: ["A moment in time,", "a memory for eternity."],
    experienceCta: "Discover the experience",
    kindWordsLabel: "Kind words",
    kindWords: [
      { quote: "From the first message, we felt at ease. Our photographs hold the day exactly as it felt, quiet moments included.", names: "C. + J. (example)" },
      { quote: "We barely noticed the camera, and yet nothing was missed. Every image brings us straight back.", names: "L. + M. (example)" },
      { quote: "Thoughtful, gentle and attentive. These are the pictures we will be showing for years to come.", names: "S. + T. (example)" },
    ],
    booking: "Booking 2027\u20132028",
    inviteTitle: ["Let\u2019s create", "something"],
    inviteTitleEm: "meaningful.",
    inviteText: "For the celebrations, connections and chapters of life you wish to hold onto.",
    inviteCta: "Get in touch",
    inviteLocation: ["Lausanne", "Switzerland", "Europe"],
  },

  experience: {
    heroLabel: "Collections designed around the way you celebrate",
    /* the page's title, then the paragraph under the opening line */
    title: [
      "Experience",
      "Every chapter of life is unique, and so is the way you choose to celebrate it. Wherever your story may take you, each collection is thoughtfully designed to capture the moments that matter most \u2014 creating timeless memories you will cherish forever.",
    ],
    intro: "Collections designed around the way you celebrate.",
    collections: [
      {
        number: "01",
        title: ["Weddings"],
        from: "From CHF 2\u2019100.-",
        body: [
          "A wedding is made of the moments you expect \u2014 and all the ones you never could. The anticipation before seeing each other, a glance held across the room, the way a hand reaches for another, the laughter that takes over the table. I photograph the day as it naturally unfolds, preserving the atmosphere, the energy and the beautifully imperfect moments that make the celebration unmistakably yours. The result is a collection that feels both considered and alive \u2014 an honest reflection of how it all felt.",
        ],
        note: "For the moments that pass quickly and stay with you forever.",
      },
      {
        number: "02",
        title: ["Elopements &", "Intimate Weddings"],
        from: "From CHF 1\u2019200.-",
        body: [
          "Intimate celebrations have a way of making every feeling more present. Whether it is the two of you somewhere far from home or a handful of people gathered around one table, smaller weddings leave space for spontaneity, presence and a day shaped entirely around you. The quiet emotions often feel even closer \u2014 a voice that trembles during your vows, tears that arrive without warning, the stillness just before an embrace. I photograph it all with sensitivity, creating imagery deeply rooted in how the day felt.",
        ],
        note: "A quieter celebration, with nothing small about the way it feels.",
      },
      {
        number: "03",
        title: ["Civil Ceremonies"],
        from: "From CHF 850.-",
        body: [
          "Civil weddings carry a charm entirely of their own \u2014 intimate, spontaneous and often beautifully understated. The nervous minutes outside city hall, exchanged glances during the ceremony, embraces on the steps, wandering through familiar streets or raising a glass together afterwards: these few hours can hold an entire story. I approach them with the same care as a full wedding day, blending candid observation with intentional portraiture to create a concise collection that feels effortless, elegant and true to the people at the heart of it.",
        ],
        note: "A few hours can hold an entire story.",
      },
      {
        number: "04",
        title: ["Portraits & Love Stories"],
        from: "From CHF 290.-",
        body: [
          "Not every meaningful chapter needs an occasion. A proposal, an engagement, the anticipation of motherhood, the warmth of family or simply a season of life you wish to remember.",
          "These sessions are shaped around you \u2014 choosing a place, rhythm and atmosphere that feel natural, allowing space for spontaneity, movement and genuine expression alongside a considered approach to portraiture.",
          "With gentle guidance and a thoughtful eye for light and composition, I create imagery that feels both refined and authentic, reflecting the essence of who you are and the connections you cherish.",
        ],
        note: "For the chapters worth holding onto.",
      },
    ],
    reviews: [
      { quote: "From the first message, we felt at ease. Our photographs hold the day exactly as it felt, quiet moments included.", names: "C. + J. (example)" },
      { quote: "We barely noticed the camera, and yet nothing was missed. Every image brings us straight back.", names: "L. + M. (example)" },
      { quote: "Thoughtful, gentle and attentive. These are the pictures we will be showing for years to come.", names: "S. + T. (example)" },
    ],
    previousReview: "Previous review",
    nextReview: "Next review",
    reviewsLabel: "Kind words",
    processLabel: "The process",
    steps: [
      {
        title: "Let\u2019s connect",
        body: "Every story begins with a conversation. Tell me a little about yourself, your plans and what you wish to remember. Together, we\u2019ll find the collection that feels right for you.",
      },
      {
        title: "Making it yours",
        body: "From the location to the finer details, we\u2019ll shape an experience that reflects your personality and feels thoughtfully prepared without becoming overly orchestrated.",
      },
      {
        title: "Be in the moment",
        body: "Enjoy the experience knowing that you can be fully present. I\u2019ll document what unfolds, offering gentle guidance whenever needed and leaving space for genuine moments to emerge.",
      },
      {
        title: "Memories to keep",
        body: "Your story is brought together in a carefully curated and edited collection of photographs \u2014 memories to return to, cherish and make part of your personal history.",
      },
    ],
    closingTitle: ["Where documentary storytelling", "meets editorial sensibility."],
    closingBody: "Preserving what was seen, what was felt, and everything words could never quite hold.",
    closingCta: "Request the pricing guide",
  },

  gallery: {
    previous: "Previous photograph",
    next: "Next photograph",
  },

  portfolio: {
    label: "Portfolio",
    title: "Love, documented.",
    tagline: [
      "A collection of unscripted moments, raw emotions and thoughtfully composed imagery, capturing the essence, atmosphere and energy of each story.",
      "Photographs that invite you to remember not only how it looked, but how it felt.",
    ],
    storiesLabel: "The stories",
    stories: ["Weddings", "Couples", "Portraits"],
    photographs: "Photographs",
    /* the ivory band under the gallery */
    endTitle: ["Where documentary storytelling", "meets editorial sensibility."],
    endBody: "Preserving what was seen, what was felt, and everything words could never quite hold.",
    endCta: "Enquire",
    closingLabel: "Let\u2019s create something timeless",
    closingTitle: ["For the moments", "that remain."],
  },

  story: {
    allStories: "All stories",
    nextStory: "Next story",
  },

  about: {
    label: "Behind the lens",
    title: ["A quiet attention to", "what remains."],
    lead: ["Hello, I am Emra."],
    body: [
      "Based in Lausanne, Switzerland, I am drawn to the timeless nature of photography \u2014 its ability to preserve fleeting moments and allow us to revisit the emotions we once felt.",
      "I\u2019ve always found beauty in the little things \u2014 the way light falls across a room, the familiarity of a gesture, the atmosphere of a place and the unspoken connection between people.",
      "Photography brings these fascinations together, allowing me to preserve the beauty of genuine emotions and capture everything words cannot say.",
    ],
    traceTitle: ["The art of making", "the fleeting timeless."],
    traceBody: [
      "The hidden beauty of new horizons, the way the world softens in the golden evening light and the timeless elegance of bygone eras are an endless source of inspiration \u2014 shaping the way I see and photograph the world.",
      "My approach is primarily documentary, with a subtle editorial influence. I observe closely, guide gently when needed and leave room for the unexpected \u2014 capturing everything from the quietest gestures to the most joyful expressions of emotion.",
      "I see photographs as personal heirlooms \u2014 fragments of life to be cherished, revisited and passed down through generations, carrying as much meaning decades from now as they do today.",
    ],
    panelText: "A refined eye for the unspoken.",
    panelMeta: ["Observed with care.", "Shaped with intention.", "Made to remain."],
    verticalLabel: "A couple walking through a stone loggia",
    /* the title on two lines, then the note under it */
    inviteTitle: [
      "If my way of seeing resonates with yours,",
      "I would love to hear your story.",
      "Share your date, location and plans, and I\u2019ll be in touch with availability and next steps.",
    ],
    cta: "Enquire",
  },

  contact: {
    label: "Get in touch",
    title: ["Tell me what you", "want to remember."],
    lead:
      "I\u2019d love to hear what you\u2019re envisioning \u2014 where it will unfold, who will be there and what matters most to you. Whether it\u2019s a wedding, an intimate celebration or simply a chapter of life you wish to preserve.",
    photoLabel: "A couple on the terrace above the lake",
    formLabel: "Share your vision",
    formTitle: "Thoughtful photography for meaningful moments.",
    formBody: [
      "Every story has its own rhythm. Tell me a little about your plans, the atmosphere you\u2019re drawn to and what you envision for your photographs.",
      "From there, I\u2019ll shape your photographic experience with care and intention, allowing it to feel entirely your own.",
    ],
  },

  form: {
    fullName: "Full name *",
    email: "Email *",
    phone: "Phone *",
    date: "Wedding / session date *",
    dateMissing: "Please choose a date",
    location: "Location / venue *",
    interest: "What are you envisioning? *",
    pleaseSelect: "Select your experience",
    message: "Tell me a little about your story *",
    responseTime: "Response within 48 hours",
    send: "Send inquiry",
    sending: "Sending",
    sent: "Thank you — your message is on its way. I answer every enquiry personally, within 48 hours.",
    failed: "The message could not be sent. Please write to me directly at",
    interests: {
      Wedding_Elopement: "Wedding / Elopement",
      Proposal_Engagement: "Proposal / Engagement",
      Couple: "Couple",
      Maternity: "Maternity",
      Family: "Family",
      Other: "Other",
    } as Record<string, string>,
  },

  datePicker: {
    intl: "en-GB",
    weekdays: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    dialog: "Choose a date",
    previousMonth: "Previous month",
    nextMonth: "Next month",
  },

  /** the collections' places, dates and openings, by slug */
  collections: {} as Record<string, { name?: string; place?: string; date?: string; intro?: string }>,

  /** what the editor changed in Sanity: the photographs and the added text sections (set by getDictionary) */
  photoDoc: {} as Record<string, unknown>,
  layoutDoc: {} as Record<string, unknown>,
  addedDoc: {} as Record<string, unknown>,

  /** photograph descriptions, keyed by their English text */
  alts: {} as Record<string, string>,
};

export type Dictionary = typeof en;
