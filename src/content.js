// ============================================================
//  TOT TEXTUL SITE-ULUI ESTE AICI.
//  Echipa ta modifică doar acest fișier. Nu trebuie atins
//  niciun alt fișier ca să schimbi textele.
//  Poți adăuga / șterge elemente din liste (timeline, traditions etc.)
// ============================================================

// Bara de sus (navbar)
export const nav = {
  brand: 'Noël en Belgique',
  links: [
    { label: 'Calendrier', href: '#calendrier' },
    { label: 'Traditions', href: '#traditions' },
    { label: 'La carte', href: '#carte' },
    { label: 'Saveurs', href: '#saveurs' },
    { label: 'Marchés', href: '#marches' },
  ],
}

export const hero = {
  titleLine1: 'Noël',
  titleLine2: 'en Belgique',
  tagline: "Dates, traditions, gastronomie et marchés des fêtes de fin d'année en Belgique",
  scroll: 'Découvrir',
}

export const marquee = [
  'Saint-Nicolas',
  'Gaufres',
  'Chocolat',
  'Cougnou',
  'Marchés de Noël',
  'Spéculoos',
  'Grand-Place',
  'Réveillon',
]

// Textul mare care se luminează cuvânt cu cuvânt la scroll
export const intro =
  "En Belgique, Noël ne commence pas le 24 décembre. Il commence dès le 6, avec Saint-Nicolas, et se prolonge jusqu'aux Rois mages. Entre le français, le néerlandais et l'allemand, chaque région a sa façon de célébrer, mais partout la même chaleur : des lumières dans les rues, du chocolat dans les mains et la famille autour de la table."

export const countdown = {
  title: 'Avant la nuit de Noël',
  subtitle: "Compte à rebours jusqu'au 25 décembre",
  labels: { days: 'jours', hours: 'heures', minutes: 'minutes', seconds: 'secondes' },
  itsToday: 'Joyeux Noël',
}

export const timelineSection = {
  title: 'Le calendrier belge',
  subtitle: 'De décembre à janvier, quatre dates à retenir',
}

export const timeline = [
  {
    date: '6 décembre',
    title: 'La Saint-Nicolas',
    text: "Les enfants belges reçoivent leurs cadeaux de Saint-Nicolas, pas du Père Noël. La veille, ils laissent une carotte pour son âne et un verre de lait.",
  },
  {
    date: '24 décembre',
    title: 'Le Réveillon',
    text: "Les familles se retrouvent pour un grand repas. Beaucoup vont ensuite à la messe de minuit, et les rues brillent de mille lumières.",
  },
  {
    date: '25 décembre',
    title: 'Le jour de Noël',
    text: "Les cadeaux du Père Noël sont ouverts au matin. On mange le cougnou, un pain sucré en forme de bébé Jésus, avec du chocolat chaud.",
  },
  {
    date: '6 janvier',
    title: "L'Épiphanie",
    text: "On partage la galette des Rois. Celui qui trouve la fève devient roi ou reine pour la journée.",
  },
]

export const traditionsSection = {
  title: 'Traditions',
  subtitle: 'Sept traditions belges · cliquer sur une carte pour la retourner',
  hint: 'Retourner',
}

// title = titlul de pe card, short = rândul mic din față, text = textul de pe spate
export const traditions = [
  {
    title: 'Les marchés de Noël',
    short: '« Plaisirs d’Hiver » à Bruxelles',
    text: "En Belgique, les marchés de Noël sont très populaires. Celui de Bruxelles s'appelle « Plaisirs d'Hiver » et propose des décorations, des lumières, des cadeaux et des spécialités traditionnelles.",
  },
  {
    title: 'Les spéculoos',
    short: 'Cannelle et épices',
    text: "Les Belges mangent souvent des spéculoos pendant les fêtes. Ce sont des biscuits croustillants à la cannelle et aux épices, parfois en forme de personnages.",
  },
  {
    title: 'Les cougnous',
    short: 'La brioche de Noël',
    text: "Dans certaines régions de Belgique, on prépare des cougnous, des brioches en forme de petit enfant Jésus. Elles sont souvent consommées pendant la période de Noël.",
  },
  {
    title: 'Les bières de Noël',
    short: 'Des saveurs épicées',
    text: "La Belgique est connue pour ses bières spéciales de Noël. Certaines brasseries créent des bières saisonnières avec des saveurs épicées.",
  },
  {
    title: 'Le Père Noël et Saint-Nicolas',
    short: 'Des cadeaux dès le 6 décembre',
    text: "En Belgique, les enfants reçoivent aussi des cadeaux le 6 décembre, pour la Saint-Nicolas. Cette fête est très importante, parfois même plus attendue que Noël par les petits enfants.",
  },
  {
    title: 'Les crèches de Noël',
    short: 'Parfois grandeur nature',
    text: "Dans plusieurs villes et villages, on installe des crèches représentant la naissance de Jésus. Certaines sont accompagnées de personnages grandeur nature.",
  },
  {
    title: 'Les illuminations de Bruxelles',
    short: 'La Grand-Place en lumière',
    text: "Pendant Noël, les rues et les grandes places de Bruxelles sont décorées avec des illuminations spectaculaires. La Grand-Place devient particulièrement impressionnante.",
  },
]

export const foodSection = {
  title: 'Saveurs de Noël',
  subtitle: 'Quatre spécialités de la table de fête',
}

export const food = [
  { name: 'Gaufres', text: 'Chaudes, sucrées, vendues sur tous les marchés de Noël' },
  { name: 'Chocolat', text: "Pralines et chocolat chaud : la fierté belge par excellence" },
  { name: 'Spéculoos', text: "Le biscuit épicé de la Saint-Nicolas, croquant et parfumé à la cannelle" },
  { name: 'Bûche', text: 'Le dessert du Réveillon, crème au beurre et chocolat' },
]

export const marketsSection = {
  title: 'Les marchés de Noël',
  subtitle: 'Quatre villes à ne pas manquer',
}

export const markets = [
  {
    city: 'Bruxelles',
    name: "Plaisirs d'Hiver",
    text: "Chalets en bois, grande roue, patinoire et spectacle de lumières sur la Grand-Place. Le plus grand marché du pays.",
  },
  {
    city: 'Bruges',
    name: 'Marché de Bruges',
    text: "Une patinoire sur la place du Markt, des canaux illuminés et des maisons de contes de fées sous la neige.",
  },
  {
    city: 'Liège',
    name: 'Village de Noël',
    text: "Plus de 200 chalets au cœur de la ville et le célèbre cougnou à chaque coin de rue.",
  },
  {
    city: 'Gand',
    name: 'Marché de Gand',
    text: "Les bâtiments médiévaux sont mis en lumière et le marché s'étend le long de la Lys.",
  },
]

export const giftSection = {
  title: 'Le saviez-vous ?',
  button: 'Afficher',
  buttonOpen: 'Masquer',
  revealed:
    "En Belgique, les traditions de Noël changent selon les régions et les communautés linguistiques. On retrouve donc des différences entre la Wallonie, la Flandre et Bruxelles.",
}

export const footer = {
  greetings: ['Joyeux Noël', 'Vrolijk Kerstfeest', 'Frohe Weihnachten'],
  credits: 'Projet de français · Classe de … · Équipe : …',
}

// ============================================================
//  ORAȘELE  (harta + „capitolul” fiecărui oraș)
//  ------------------------------------------------------------
//  Pe hartă dai click pe un oraș → camera intră în el și se deschide
//  o pagină întreagă cu tot textul de mai jos. Puteți scrie CÂT VREȚI.
//
//  Pentru fiecare oraș:
//   city      → numele (titlul uriaș)
//   tradition → eticheta aurie de sub titlu (scurt!)
//   note      → notița „scrisă de mână” de lângă titlu (scurt, relaxat)
//   background → POZA DE FUNDAL a orașului (pe tot ecranul, în locul desenului)
//               ex: public/poze/bruxelles/fundal.jpg → background: 'poze/bruxelles/fundal.jpg'
//               dacă poza nu există încă, rămâne desenul (nu se strică nimic)
//   intro     → paragraful mare de început
//   sections  → secțiunile cu text: { title: '...', text: "..." }
//               - adăugați câte secțiuni vreți (tradiții, obiceiuri, mâncare...)
//               - pentru mai multe paragrafe într-o secțiune, puneți o listă:
//                   text: ["Paragraful 1", "Paragraful 2", "Paragraful 3"]
//               - note: '...'  (opțional) = o mică notiță de mână sub secțiune
//   quote     → un citat mare  { text: "...", author: '...' }  (sau ștergeți-l)
//   facts     → „Le saviez-vous ?”: bilețele lipite pe pagină (câte vreți)
//   photos    → pozele polaroid care se schimbă singure
//               poza public/poze/bruxelles/1.jpg  →  src: 'poze/bruxelles/1.jpg'
//               caption = textul scris de mână sub poză
//
//   lon / lat → poziția pe hartă (NU le schimbați dacă nu adăugați un oraș nou)
//   scene     → desenul din fundal: 'tree', 'castle', 'belfry' sau 'wheel'
//
//  ATENȚIE la ghilimele: dacă textul conține apostrof ( l'hiver ),
//  puneți textul între ghilimele duble: "l'hiver"
//  Nu uitați virgula după fiecare rând / după fiecare } din listă.
// ============================================================
export const mapSection = {
  note: 'on fait un tour ?',
  title: 'La Belgique, ville par ville',
  subtitle: "Choisis une ville sur la carte et entre dedans. Chaque ville a son histoire, ses traditions et ses coutumes de Noël.",
  labels: {
    close: 'Fermer',
    scroll: 'Défiler',
    facts: 'Le saviez-vous ?',
    next: 'Ville suivante',
    back: 'Retour à la carte',
  },
  cities: [
    {
      city: 'Bruxelles',
      tradition: 'Le sapin de la Grand-Place',
      note: 'la capitale, rien que ça',
      background: 'poze/bruxelles/fundal.jpg',
      intro:
        "Texte à compléter. En décembre, Bruxelles change de visage : la Grand-Place s'illumine, un immense sapin se dresse au milieu des maisons dorées et toute la ville sent la gaufre et le vin chaud.",
      sections: [
        {
          title: 'Les traditions',
          text: [
            "Texte à compléter. Chaque année, un grand sapin venu des Ardennes est installé sur la Grand-Place, à côté d'une crèche grandeur nature.",
            "Deuxième paragraphe à compléter. On peut écrire autant de paragraphes qu'on veut.",
          ],
        },
        {
          title: 'Les coutumes',
          text: "Texte à compléter. Plaisirs d'Hiver : chalets en bois, grande roue, patinoire et spectacle de sons et lumières sur la Grand-Place.",
          note: 'à voir le soir, évidemment',
        },
        {
          title: 'À table',
          text: "Texte à compléter. Gaufres, chocolat chaud, spéculoos et, le 24 au soir, le grand repas du Réveillon en famille.",
        },
      ],
      quote: { text: 'Une citation à compléter par l’équipe.', author: 'Auteur' },
      facts: [
        'Le saviez-vous n° 1 : à compléter',
        'Le saviez-vous n° 2 : à compléter',
        'Le saviez-vous n° 3 : à compléter',
      ],
      photos: [
        { src: 'poze/bruxelles/1.jpg', caption: 'Légende de la photo 1' },
        { src: 'poze/bruxelles/2.jpg', caption: 'Légende de la photo 2' },
        { src: 'poze/bruxelles/3.jpg', caption: 'Légende de la photo 3' },
      ],
      lon: 4.352,
      lat: 50.847,
      scene: 'tree',
    },
    {
      city: 'Gand',
      tradition: 'Les bâtiments médiévaux en lumière',
      note: 'un château en plein centre',
      background: 'poze/gand/fundal.jpg',
      intro:
        "Texte à compléter. À Gand, le Moyen Âge s'allume pour Noël : le château des Comtes, les vieilles tours et les quais de la Lys brillent dans la nuit.",
      sections: [
        { title: 'Les traditions', text: 'Texte à compléter.' },
        { title: 'Les coutumes', text: 'Texte à compléter.' },
        { title: 'À table', text: 'Texte à compléter.' },
      ],
      quote: { text: 'Une citation à compléter par l’équipe.', author: 'Auteur' },
      facts: ['Le saviez-vous n° 1 : à compléter', 'Le saviez-vous n° 2 : à compléter'],
      photos: [
        { src: 'poze/gand/1.jpg', caption: 'Légende de la photo 1' },
        { src: 'poze/gand/2.jpg', caption: 'Légende de la photo 2' },
        { src: 'poze/gand/3.jpg', caption: 'Légende de la photo 3' },
      ],
      lon: 3.725,
      lat: 51.054,
      scene: 'castle',
    },
    {
      city: 'Bruges',
      tradition: 'Patinoire et canaux illuminés',
      note: 'la carte postale',
      background: 'poze/bruges/fundal.jpg',
      intro:
        "Texte à compléter. Bruges ressemble à un conte de fées : une patinoire au pied du Beffroi, des canaux qui reflètent les lumières et des petites maisons sous la neige.",
      sections: [
        { title: 'Les traditions', text: 'Texte à compléter.' },
        { title: 'Les coutumes', text: 'Texte à compléter.' },
        { title: 'À table', text: 'Texte à compléter.' },
      ],
      quote: { text: 'Une citation à compléter par l’équipe.', author: 'Auteur' },
      facts: ['Le saviez-vous n° 1 : à compléter', 'Le saviez-vous n° 2 : à compléter'],
      photos: [
        { src: 'poze/bruges/1.jpg', caption: 'Légende de la photo 1' },
        { src: 'poze/bruges/2.jpg', caption: 'Légende de la photo 2' },
        { src: 'poze/bruges/3.jpg', caption: 'Légende de la photo 3' },
      ],
      lon: 3.224,
      lat: 51.209,
      scene: 'belfry',
    },
    {
      city: 'Liège',
      tradition: 'Le Village de Noël',
      note: 'le plus vieux marché du pays',
      background: 'poze/liege/fundal.jpg',
      intro:
        "Texte à compléter. Liège, c'est plus de 200 chalets au cœur de la ville, une grande roue, du péket et le cougnou servi avec un bon chocolat chaud.",
      sections: [
        { title: 'Les traditions', text: 'Texte à compléter.' },
        { title: 'Les coutumes', text: 'Texte à compléter.' },
        { title: 'À table', text: 'Texte à compléter.' },
      ],
      quote: { text: 'Une citation à compléter par l’équipe.', author: 'Auteur' },
      facts: ['Le saviez-vous n° 1 : à compléter', 'Le saviez-vous n° 2 : à compléter'],
      photos: [
        { src: 'poze/liege/1.jpg', caption: 'Légende de la photo 1' },
        { src: 'poze/liege/2.jpg', caption: 'Légende de la photo 2' },
        { src: 'poze/liege/3.jpg', caption: 'Légende de la photo 3' },
      ],
      lon: 5.57,
      lat: 50.633,
      scene: 'wheel',
    },
  ],
}
