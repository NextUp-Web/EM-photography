import type { Dictionary } from "./en";

/* ------------------------------------------------------------------
   Français — written for the page rather than word for word: the
   register a Swiss wedding photographer uses with her couples
   ("vous", first person, Emra writing as a woman), the words the
   trade uses in French (reportage, élopement, prestation), and the
   same quiet, understated voice as the English.
   ------------------------------------------------------------------ */

export const fr: Dictionary = {
  locale: "fr",
  htmlLang: "fr-CH",

  meta: {
    siteTitle: "Photographe de mariage et de portrait à Lausanne, Suisse | EM Photography",
    siteDescription:
      "Photographie de mariage documentaire et éditoriale, en Suisse et dans toute l’Europe. Des images sincères, intimes et intemporelles pour les histoires d’amour d’aujourd’hui.",
    ogLocale: "fr_CH",
    experienceTitle: "Expérience | EM Photography",
    experienceDescription:
      "Des collections pensées pour célébrer à votre manière — mariages, élopements, mariages civils, portraits et histoires d’amour.",
    portfolioTitle: "Portfolio | EM Photography",
    portfolioDescription:
      "L’amour, tel qu’il est — une sélection de mariages et d’histoires de couples en Suisse, en Italie et dans toute l’Europe.",
    aboutTitle: "À propos d’Emra | EM Photography",
    aboutDescription:
      "Emra, la photographe derrière EM Photography — une attention discrète à ce qui demeure.",
    contactTitle: "Contact | EM Photography",
    contactDescription:
      "Dites-moi ce que vous souhaitez garder en mémoire — demandes pour mariages, séances couple et célébrations intimes, en Suisse et dans toute l’Europe.",
    storyDescription: (name: string, place: string) =>
      `${name} — ${place}. Une histoire d’amour racontée avec douceur, profondeur et intention.`,
  },

  common: {
    skipToContent: "Aller au contenu",
    nav: {
      home: "Accueil",
      portfolio: "Portfolio",
      experience: "Expérience",
      about: "À propos",
      contact: "Contact",
    },
    primaryNav: "Navigation principale",
    footerNav: "Navigation du pied de page",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    homeLink: "EM Photography — accueil",
    logoAlt: "EM Photography — photographe de mariage et de portrait",
    instagram: "EM Photography sur Instagram",
    whatsapp: "EM Photography sur WhatsApp",
    placeStart: "Basée en Suisse",
    placeEnd: "Disponible dans toute l’Europe",
    menuPlace: ["Basée en Suisse", "Europe"],
    copyright: "Copyright",
    credit: "Site créé par",
    enquire: "Me contacter",
    language: "Langue",
    languageNames: { en: "English", fr: "Français" },
  },

  home: {
    heroLabel: "EM Photography",
    philosophyLabel: "Philosophie",
    /* kept in English, at the client's request */
    philosophyTitle: ["Where refined imagery", "meets genuine emotion."],
    place: "Photographe de mariage & de portrait basée à Lausanne, en Suisse",
    approachLabel: "Mon approche",
    approachTitle: ["Pour tout ce que les mots", "ne sauraient exprimer."],
    approachBody: [
      "Les regards furtifs, les mains qui se cherchent, les éclats de rire qui résonnent dans une pièce. Souvent, les plus beaux instants sont ceux que rien ne laissait prévoir.",
      "Ancrée dans le reportage documentaire et empreinte d’une subtile sensibilité éditoriale, mon approche consiste à saisir la vie telle qu’elle se déroule, avec une attention particulière à la lumière, à la composition et aux petits détails.",
      "J’aspire à créer des images intemporelles qui préservent non seulement l’essence d’un instant, mais aussi l’émotion de l’avoir vécu.",
    ],
    viewPortfolio: "Découvrir mon travail",
    panelOneLines: [
      "Pour celles et ceux qui aiment les photographies",
      "qui en révèlent davantage à mesure qu’on les regarde.",
    ],
    panelOneMeta: "La beauté de regarder de plus près.",
    storiesLabel: "Histoires choisies",
    storiesTitle: "Des histoires à garder en mémoire.",
    storiesBody:
      "Chaque histoire possède sa propre beauté. Des instants de complicité aux émotions les plus spontanées, chaque photographie s’inscrit dans un récit plus vaste : des souvenirs précieux, à retrouver et à revivre longtemps après que l’instant s’est envolé.",
    storiesCta: "Découvrir le portfolio",
    aboutLabel: "Derrière l’objectif",
    aboutTitle: ["La beauté des choses", "en apparence ordinaires."],
    aboutBody: [
      "À l’origine d’EM Photography, il y a une fascination pour les liens humains, les instants éphémères et la beauté du quotidien.",
      "Basée à Lausanne, en Suisse, je cultive un regard sensible et curieux, attiré par des images à la fois sincères et soigneusement composées.",
      "Créer des photographies dans lesquelles vous vous reconnaissez pleinement, voilà ce qui anime mon travail.",
    ],
    moreAboutMe: "En savoir plus sur moi",
    panelTwoText: "Saisir la beauté de l’amour à l’état pur.",
    panelTwoMeta: ["Un instant suspendu dans le temps,", "un souvenir pour l’éternité."],
    experienceCta: "Découvrir l’expérience",
    kindWordsLabel: "Kind words",
    kindWords: [
      { quote: "Dès le premier message, nous nous sommes sentis en confiance. Les photos racontent la journée telle que nous l’avons vécue.", names: "C. + J. (exemple)" },
      { quote: "Nous avons à peine remarqué l’appareil, et pourtant rien ne manque. Chaque image nous y ramène.", names: "L. + M. (exemple)" },
      { quote: "Une présence douce et attentive. Ce sont les photos que nous montrerons encore dans des années.", names: "S. + T. (exemple)" },
    ],
    booking: "Réservations 2027\u20132028",
    inviteTitle: ["Créons ensemble", "des souvenirs"],
    inviteTitleEm: "qui ont du sens.",
    inviteText: "Pour les célébrations, les liens et les chapitres de vie dont vous souhaitez garder une trace.",
    inviteCta: "Me contacter",
    inviteLocation: ["Lausanne", "Suisse", "Europe"],
  },

  experience: {
    heroLabel: "Des collections pensées pour célébrer à votre manière",
    title: [
      "Expérience",
      "Chaque chapitre de vie est unique, tout comme la manière dont vous choisissez de la célébrer. Où que votre histoire vous mène, chaque collection est soigneusement pensée pour immortaliser les instants les plus précieux \u2014 des souvenirs intemporels que vous chérirez toute votre vie.",
    ],
    intro: "Des collections pensées pour célébrer à votre manière.",
    collections: [
      {
        number: "01",
        title: ["Mariages"],
        from: "À partir de CHF 2’100.-",
        body: [
          "Un mariage est fait des instants que l’on attend — et de tous ceux que l’on n’aurait jamais pu imaginer. L’impatience avant de se retrouver, un regard échangé à travers la pièce, la main qui cherche l’autre, les rires qui s’emparent de la table. Je photographie la journée telle qu’elle se déroule, en préservant l’atmosphère, l’énergie et ces instants merveilleusement imparfaits qui rendent la célébration unique. Il en résulte une collection à la fois soignée et vivante — un reflet sincère de ce que vous avez ressenti.",
        ],
        note: "Pour ces instants qui passent si vite et restent en nous pour toujours.",
      },
      {
        number: "02",
        title: ["Elopements &", "mariages intimes"],
        from: "À partir de CHF 1’200.-",
        body: [
          "Les célébrations intimes donnent à chaque émotion une présence plus forte. Qu’il s’agisse de vous deux, loin de chez vous, ou de quelques proches réunis autour d’une même table, les petits mariages laissent place à la spontanéité, à la présence et à une journée entièrement façonnée autour de vous. Les émotions silencieuses semblent souvent plus proches encore — une voix qui tremble pendant les vœux, des larmes qui surgissent sans prévenir, le silence juste avant une étreinte. Je photographie tout cela avec sensibilité, pour des images profondément ancrées dans ce que cette journée vous a fait ressentir.",
        ],
        note: "Une célébration plus intime, où rien n’est petit dans ce que l’on ressent.",
      },
      {
        number: "03",
        title: ["Mariages civils"],
        from: "À partir de CHF 850.-",
        body: [
          "Les mariages civils possèdent un charme qui leur est propre : intimes, spontanés et souvent d’une élégante simplicité. L’attente nerveuse devant la mairie, les regards échangés pendant la cérémonie, les embrassades sur les marches, la promenade dans des rues familières ou le verre levé ensemble ensuite : ces quelques heures peuvent contenir toute une histoire. J’y apporte le même soin qu’à une journée de mariage complète, en mêlant observation spontanée et portraits composés pour créer une collection concise, naturelle, élégante et fidèle à ceux qui en sont le cœur.",
        ],
        note: "Quelques heures peuvent raconter toute une histoire.",
      },
      {
        number: "04",
        title: ["Portraits & histoires d’amour"],
        from: "À partir de CHF 290.-",
        body: [
          "Il n’est pas toujours nécessaire d’attendre une occasion particulière pour immortaliser un chapitre de sa vie. Une demande en mariage, des fiançailles, l’attente d’un enfant, la complicité familiale ou simplement l’envie de garder une trace du présent.",
          "Chaque séance se construit autour de vous, dans un lieu, un rythme et une atmosphère qui vous ressemblent, laissant place à la spontanéité, au mouvement et à la sincérité des émotions, tout en apportant un regard soigné à l’art du portrait.",
          "À travers un accompagnement délicat et une attention particulière à la lumière et à la composition, je crée des images à la fois raffinées et authentiques, qui révèlent votre singularité et la beauté des liens qui vous unissent.",
        ],
        note: "Pour ces chapitres de vie que l’on souhaite garder précieusement.",
      },
    ],
    reviews: [
      { quote: "Dès le premier message, nous nous sommes sentis en confiance. Les photos racontent la journée telle que nous l’avons vécue.", names: "C. + J. (exemple)" },
      { quote: "Nous avons à peine remarqué l’appareil, et pourtant rien ne manque. Chaque image nous y ramène.", names: "L. + M. (exemple)" },
      { quote: "Une présence douce et attentive. Ce sont les photos que nous montrerons encore dans des années.", names: "S. + T. (exemple)" },
    ],
    previousReview: "Avis précédent",
    nextReview: "Avis suivant",
    reviewsLabel: "Kind words",
    processLabel: "Le déroulement",
    steps: [
      {
        title: "Faisons connaissance",
        body: "Toute histoire commence par une conversation. Parlez-moi de vous, de vos projets et des souvenirs que vous souhaitez préserver. Ensemble, nous trouverons la collection qui vous correspond.",
      },
      {
        title: "Une expérience à votre image",
        body: "Du choix du lieu aux plus petits détails, nous imaginons une expérience qui vous ressemble, préparée avec soin sans jamais être trop orchestrée.",
      },
      {
        title: "Vivez pleinement l’instant",
        body: "Profitez de ces moments en toute sérénité. Je photographie ce qui se déroule, vous guide avec douceur lorsque c’est nécessaire et laisse les émotions s’exprimer librement.",
      },
      {
        title: "Des souvenirs à garder",
        body: "Votre histoire prend forme dans une collection de photographies soigneusement sélectionnées et retouchées : des souvenirs à redécouvrir, à chérir et à inscrire dans votre histoire personnelle.",
      },
    ],
    closingTitle: ["Quand le reportage documentaire", "rencontre la sensibilité éditoriale."],
    closingBody: "Préserver ce que l’on a vu, ce que l’on a ressenti et tout ce que les mots ne sauraient retenir.",
    closingCta: "Demander le guide des tarifs",
  },

  gallery: {
    previous: "Photographie précédente",
    next: "Photographie suivante",
  },

  portfolio: {
    label: "Portfolio",
    title: "L’amour, saisi sur le vif.",
    tagline: [
      "Une collection d’instants spontanés, d’émotions brutes et d’images soigneusement composées, qui saisissent l’essence, l’atmosphère et l’énergie de chaque histoire.",
      "Des photographies qui invitent à se souvenir non seulement de ce que l’on a vu, mais de ce que l’on a ressenti.",
    ],
    storiesLabel: "Les histoires",
    stories: ["Mariages", "Couples", "Portraits"],
    photographs: "Photographies",
    endTitle: ["Quand le reportage documentaire", "rencontre la sensibilité éditoriale."],
    endBody: "Préserver ce que l’on a vu, ce que l’on a ressenti et tout ce que les mots ne sauraient retenir.",
    endCta: "Me contacter",
    closingLabel: "Créons ensemble quelque chose d’intemporel",
    closingTitle: ["Pour les instants", "qui restent."],
  },

  story: {
    allStories: "Toutes les histoires",
    nextStory: "Histoire suivante",
  },

  about: {
    label: "Derrière l’objectif",
    title: ["Une attention discrète", "à ce qui demeure."],
    lead: ["Hello, moi c’est Emra."],
    body: [
      "Basée à Lausanne, en Suisse, je suis fascinée par le caractère intemporel de la photographie \u2014 sa capacité à préserver les instants éphémères et à nous faire revivre les émotions ressenties.",
      "J’ai toujours trouvé de la beauté dans les petites choses \u2014 la manière dont la lumière traverse une pièce, la familiarité d’un geste, l’atmosphère d’un lieu et les liens silencieux qui unissent les personnes.",
      "La photographie réunit ces fascinations, me permettant de préserver la beauté des émotions sincères et d’immortaliser tout ce que les mots ne sauraient exprimer.",
    ],
    traceTitle: ["L’art de rendre", "l’éphémère intemporel."],
    traceBody: [
      "La beauté cachée de nouveaux horizons, la façon dont le monde s’adoucit sous la lumière dorée du soir et l’élégance intemporelle des époques passées sont une source infinie d’inspiration \u2014 façonnant mon regard et ma manière de photographier le monde.",
      "Mon approche est avant tout documentaire, avec une légère influence éditoriale. J’observe attentivement, guide avec douceur lorsque cela s’y prête et laisse place à l’inattendu \u2014 immortalisant aussi bien les gestes les plus discrets que les expressions les plus joyeuses de l’émotion.",
      "Je considère les photographies comme un héritage intime : des fragments de vie à chérir, à redécouvrir et à transmettre de génération en génération, porteurs d’autant de sens dans plusieurs décennies qu’aujourd’hui.",
    ],
    panelText: "Un regard délicat sur l’indicible.",
    panelMeta: ["Observé avec sensibilité.", "Façonné avec intention.", "Créé pour durer."],
    verticalLabel: "Un couple marchant sous une loggia de pierre",
    inviteTitle: [
      "Si mon regard fait écho au vôtre,",
      "j’aimerais découvrir votre histoire.",
      "Partagez la date, le lieu et votre projet, et je vous informerai de mes disponibilités et des prochaines étapes.",
    ],
    cta: "Prendre contact",
  },

  contact: {
    label: "Prenons contact",
    title: ["Racontez-moi ce dont vous", "souhaitez vous souvenir."],
    lead:
      "J’aimerais découvrir ce que vous imaginez — le lieu, les personnes qui seront à vos côtés et ce qui compte véritablement pour vous. Qu’il s’agisse d’un mariage, d’une célébration intimiste ou simplement d’un chapitre de vie dont vous souhaitez garder une trace.",
    photoLabel: "Un couple sur la terrasse au-dessus du lac",
    formLabel: "Partagez votre vision",
    formTitle: "Un regard sensible sur les instants qui comptent.",
    formBody: [
      "Chaque histoire a son propre rythme. Parlez-moi de vos projets, de l’atmosphère qui vous inspire et de ce que vous imaginez pour vos photographies.",
      "À partir de là, je façonnerai avec soin et sensibilité une expérience photographique qui vous ressemble.",
    ],
  },

  form: {
    fullName: "Nom et prénom *",
    email: "E-mail *",
    phone: "Téléphone *",
    date: "Date du mariage / de la séance *",
    dateMissing: "Veuillez choisir une date",
    location: "Ville / lieu de réception *",
    interest: "Qu’avez-vous en tête ? *",
    pleaseSelect: "Choisir votre prestation",
    message: "Parlez-moi un peu de votre histoire *",
    responseTime: "Réponse sous 48 heures",
    send: "Envoyer la demande",
    sending: "Envoi en cours",
    sent: "Merci — votre message est bien parti. Je réponds personnellement à chaque demande, sous 48 heures.",
    failed: "Le message n’a pas pu être envoyé. Écrivez-moi directement à",
    interests: {
      Wedding_Elopement: "Mariage / Elopement",
      Proposal_Engagement: "Demande en mariage / Fiançailles",
      Couple: "Couple",
      Maternity: "Maternité",
      Family: "Famille",
      Other: "Autre",
    },
  },

  datePicker: {
    intl: "fr-CH",
    weekdays: ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"],
    dialog: "Choisir une date",
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
  },

  collections: {
    "i-and-e": {
      place: "Montreux, Suisse",
      date: "Septembre 2026",
      intro:
        "Une matinée commencée en douceur au-dessus du lac, sans jamais vraiment se presser. Nous avons marché, attendu la lumière, et laissé la journée venir à son rythme.",
    },
    "m-and-j": {
      place: "Vuillerens, Suisse",
      date: "Juillet 2026",
      intro:
        "Un château, une longue table à la lueur des bougies, et une journée restée intime et sereine, du premier geste à la dernière danse.",
    },
    "a-and-l": {
      place: "Lac de Côme, Italie",
      date: "Juin 2026",
      intro:
        "Deux jours au fil de l’eau, un élopement à leur image — une promenade dans la vieille ville, un bateau à l’heure dorée et un dîner sous les oliviers.",
    },
  },

  photoDoc: {},
  layoutDoc: {} as Record<string, unknown>,
  addedDoc: {},

  alts: {
    "A & L at the water's edge, the village beyond them": "A & L au bord de l’eau, le village derrière eux",
    "A & L at the water's edge, the village of Lake Como beyond": "A & L au bord de l’eau, un village du lac de Côme au loin",
    "A bouquet of white roses and ranunculus held against a knitted sleeve":
      "Un bouquet de roses blanches et de renoncules tenu contre une manche en maille",
    "A bouquet of white roses and ranunculus": "Un bouquet de roses blanches et de renoncules",
    "A bouquet of white roses on a stone ledge": "Un bouquet de roses blanches sur un muret de pierre",
    "A bride and groom held close on the terrace, the lake and the mountains behind them":
      "Les mariés enlacés sur la terrasse, le lac et les montagnes derrière eux",
    "A bride at the balustrade looking out over the lake": "Une mariée à la balustrade, le regard tourné vers le lac",
    "A bride from behind, her veil falling towards the lake": "Une mariée de dos, son voile tombant vers le lac",
    "A couple on a balustraded terrace above the lake at sunset":
      "Un couple sur une terrasse à balustrade au-dessus du lac, au coucher du soleil",
    "A couple walking away together through a stone loggia": "Un couple s’éloignant ensemble sous une loggia de pierre",
    "A flowered terrace and its balustrade above the lake, the mountains beyond":
      "Une terrasse fleurie et sa balustrade au-dessus du lac, les montagnes au loin",
    "A hand resting on the lace of a wedding dress": "Une main posée sur la dentelle d’une robe de mariée",
    "A ringed hand resting against a dark suit": "Une main baguée posée contre un costume sombre",
    "A table laid for two beneath an olive tree at sunset": "Une table dressée pour deux sous un olivier, au coucher du soleil",
    "A table laid for two on the terrace, the village and the lake beyond":
      "Une table dressée pour deux sur la terrasse, le village et le lac au loin",
    "A table laid under an olive tree above the lake at sunset":
      "Une table dressée sous un olivier au-dessus du lac, au coucher du soleil",
    "A villa among cypresses above the lake": "Une villa parmi les cyprès au-dessus du lac",
    "A villa among cypresses on the hillside above the lake": "Une villa parmi les cyprès, à flanc de colline au-dessus du lac",
    "A village among cypresses on the shore of the lake": "Un village parmi les cyprès, sur la rive du lac",
    "A wooden boat below the village on the lake": "Un bateau en bois sur le lac, en contrebas du village",
    "A wooden boat crossing beneath the village": "Un bateau en bois passant en contrebas du village",
    "At the balustrade, looking out across the water": "À la balustrade, le regard porté vers l’eau",
    "Candlelight along the dinner table, white roses and cut glass":
      "La lueur des bougies le long de la table du dîner, roses blanches et verres en cristal",
    "Candlelight, white flowers and cut glass on the dinner table":
      "Bougies, fleurs blanches et verres en cristal sur la table du dîner",
    "Candles and white roses along the dinner table": "Des bougies et des roses blanches le long de la table du dîner",
    "Emra looking out over the lake and the mountains at sunset":
      "Emra contemplant le lac et les montagnes au coucher du soleil",
    "Emra on a terrace above the lake, the mountains catching the last light":
      "Emra sur une terrasse au-dessus du lac, les montagnes dans la dernière lumière",
    "Emra seated on the terrace, the lake and the mountains beyond her":
      "Emra assise sur la terrasse, le lac et les montagnes devant elle",
    "Emra, camera in hand, on a terrace above the lake": "Emra, appareil photo à la main, sur une terrasse au-dessus du lac",
    "Emra, camera in hand, on the shore of the lake": "Emra, appareil photo à la main, au bord du lac",
    "Emra looking out over the lake and the mountains in the early light":
      "Emra contemplant le lac et les montagnes dans la lumière du matin",
    "Emra on the hillside above the lake, the mountains catching the first light":
      "Emra sur la colline au-dessus du lac, les montagnes dans la première lumière",
    "Her hand holding the bouquet against her dress": "Sa main tenant le bouquet contre sa robe",
    "His hand over hers, the wedding ring on her finger": "Sa main sur la sienne, l’alliance à son doigt",
    "M & J on the terrace of the château, the lake and mountains behind them":
      "M & J sur la terrasse du château, le lac et les montagnes derrière eux",
    "M & J on the terrace, the lake and the mountains behind them":
      "M & J sur la terrasse, le lac et les montagnes derrière eux",
    "The bride under the loggia, her veil spread across the stone":
      "La mariée sous la loggia, son voile déployé sur la pierre",
    "The couple close, her hand on his cheek": "Le couple tout proche, la main de la mariée sur la joue du marié",
    "The couple embracing, the mountains behind them": "Le couple enlacé, les montagnes derrière eux",
    "The couple forehead to forehead, the lake behind them": "Le couple front contre front, le lac derrière eux",
    "The couple from behind, her veil the length of her dress": "Le couple de dos, son voile aussi long que sa robe",
    "The couple on a balustraded terrace above the lake at sunset":
      "Le couple sur une terrasse à balustrade au-dessus du lac, au coucher du soleil",
    "The couple on the balustraded terrace, the lake and the mountains behind them":
      "Le couple sur la terrasse à balustrade, le lac et les montagnes derrière eux",
    "The couple walking away down a wet cobbled street": "Le couple s’éloignant dans une ruelle pavée, encore mouillée",
    "The couple walking away through the old town": "Le couple s’éloignant dans la vieille ville",
    "The far shore of the lake at sunrise, the mountains behind it":
      "L’autre rive du lac au lever du soleil, les montagnes derrière",
    "The lake at sunset, mountains on either shore": "Le lac au coucher du soleil, des montagnes sur chaque rive",
    "The mountains and the lake at the end of the day": "Les montagnes et le lac à la fin du jour",
    "The two of them forehead to forehead beneath the veil": "Tous deux front contre front sous le voile",
    "The veil lifted and lit from behind under a stone loggia":
      "Le voile soulevé, éclairé à contre-jour sous une loggia de pierre",
    "The villa and cypresses above the lake at sunset": "La villa et les cyprès au-dessus du lac, au coucher du soleil",
    "Two wedding rings resting on a card": "Deux alliances posées sur une carte",
  },
};
