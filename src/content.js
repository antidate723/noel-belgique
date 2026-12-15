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
  credits: 'Projet de français · Noël en Belgique · 2026 · Photos : Wikimedia Commons',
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
    prev: 'Ville précédente',
    back: 'Retour à la carte',
    finish: 'Fin du tour',
    finishGo: 'Continuer la visite',
    finishSub: 'Saveurs de Noël, marchés et plus encore',
    keys: 'Flèches ← → pour changer de ville',
  },
  cities: [
    {
      city: 'Bruxelles',
      tradition: 'Le sapin de la Grand-Place',
      note: 'la capitale, rien que ça',
      background: 'poze/bruxelles/fundal.jpg',
      intro:
        "En décembre, Bruxelles change de visage : la Grand-Place s'illumine, un immense sapin se dresse au milieu des maisons dorées et toute la ville sent la gaufre et le vin chaud.",
      sections: [
        {
          title: 'Les traditions',
          text: [
            "Chaque année, un grand sapin est installé au centre de la Grand-Place. Il est souvent offert par une région de Belgique ou par un pays ami, et c'est toujours un événement quand il arrive en ville.",
            "Juste à côté, on installe une crèche de Noël. Le soir, les familles viennent admirer le sapin, la crèche et les façades des anciennes maisons des corporations, inscrites au patrimoine mondial de l'UNESCO.",
          ],
        },
        {
          title: 'Les coutumes',
          text: [
            "Depuis 2002, la ville organise « Plaisirs d'Hiver » : plus de deux cents chalets en bois, une grande roue, une patinoire et des manèges, de la Bourse jusqu'au quartier Sainte-Catherine.",
            "Tous les soirs, un spectacle de sons et lumières est projeté sur les façades de la Grand-Place. Même le Manneken-Pis reçoit un costume pour les fêtes !",
          ],
          note: 'à voir le soir, évidemment',
        },
        {
          title: 'À table',
          text: "Sur le marché, on goûte une gaufre de Bruxelles, légère et rectangulaire, avec du sucre impalpable. On boit un chocolat chaud ou un vin chaud, et le 24 au soir, les familles se retrouvent pour le grand repas du Réveillon.",
        },
      ],
      quote: { text: 'La Grand-Place est un riche théâtre.', author: 'Jean Cocteau' },
      facts: [
        'La Grand-Place est inscrite au patrimoine mondial de l’UNESCO depuis 1998.',
        'Le sapin de la Grand-Place mesure souvent plus de 20 mètres de haut.',
        'Le Manneken-Pis possède plus de mille costumes, dont un costume de Saint-Nicolas.',
      ],
      photos: [
        { src: 'poze/bruxelles/fundal.jpg', caption: 'Le sapin et l’Hôtel de Ville, la nuit' },
        { src: 'poze/bruxelles/1.jpg', caption: 'Le sapin bleu de la Grand-Place' },
        { src: 'poze/bruxelles/3.jpg', caption: 'La Grand-Place en décembre' },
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
        "À Gand, le Moyen Âge s'allume pour Noël : le château des Comtes, les vieilles tours et les quais de la Lys brillent dans la nuit.",
      sections: [
        {
          title: 'Les traditions',
          text: [
            "Gand est une ville flamande : ici, on dit « Kerstmis » pour Noël et « Vrolijk Kerstfeest » pour se souhaiter de bonnes fêtes.",
            "Le marché de Noël s'installe entre la cathédrale Saint-Bavon, le Beffroi et le Korenmarkt. Il y a des chalets en bois, une grande roue et une patinoire.",
          ],
        },
        {
          title: 'Les coutumes',
          text: "Le soir, les Gantois se promènent le long de la Graslei et de la Korenlei, les deux quais de la Lys. Les façades des anciennes maisons se reflètent dans l'eau, et la ville applique un plan lumière pour mettre en valeur ses monuments.",
          note: 'les trois tours, à ne pas rater',
        },
        {
          title: 'À table',
          text: "La spécialité de Gand, c'est le « cuberdon », ou « neuzeke » (petit nez) : un bonbon violet en forme de cône, liquide à l'intérieur. On mange aussi le waterzooi, un plat chaud au poulet ou au poisson, parfait pour l'hiver.",
        },
      ],
      quote: { text: 'Je mettrais Paris dans mon Gand.', author: 'Charles Quint (légende), né à Gand en 1500' },
      facts: [
        'Le château des Comtes (Gravensteen) a été construit en 1180.',
        'La cathédrale Saint-Bavon abrite « L’Agneau mystique » des frères Van Eyck.',
        'Le cuberdon doit être mangé vite : après quelques semaines, il durcit.',
      ],
      photos: [
        { src: 'poze/gand/fundal.jpg', caption: 'Le marché de Noël du Korenmarkt' },
        { src: 'poze/gand/1.jpg', caption: 'Le château des Comtes' },
        { src: 'poze/gand/2.jpg', caption: 'La Graslei, au bord de la Lys' },
        { src: 'poze/gand/3.jpg', caption: 'Les cuberdons, bonbons de Gand' },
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
        "Bruges ressemble à un conte de fées : une patinoire au pied du Beffroi, des canaux qui reflètent les lumières et des petites maisons sous la neige.",
      sections: [
        {
          title: 'Les traditions',
          text: [
            "Le marché de Noël se tient sur le Markt, la grande place, et sur la place Simon Stevin. Au milieu des chalets, une patinoire attire les familles du matin au soir.",
            "Le carillon du Beffroi joue des airs de Noël, et ses cloches résonnent dans toute la vieille ville.",
          ],
        },
        {
          title: 'Les coutumes',
          text: "On visite Bruges à pied, en bateau sur les canaux ou en calèche. Pendant les fêtes, les rues, les ponts et les canaux sont décorés de lumières, et la ville organise parfois un festival de sculptures de glace et de neige.",
          note: 'prévoir des gants !',
        },
        {
          title: 'À table',
          text: "Bruges est la ville du chocolat : on y trouve des dizaines de chocolatiers et même un musée du chocolat. Sur le marché, on se réchauffe avec un chocolat chaud, des frites ou une gaufre.",
        },
      ],
      quote: { text: 'La Venise du Nord.', author: 'Surnom de Bruges' },
      facts: [
        'Le Beffroi de Bruges mesure 83 mètres : il faut monter 366 marches pour arriver en haut.',
        'Le centre historique de Bruges est inscrit au patrimoine mondial de l’UNESCO depuis 2000.',
        'Le carillon du Beffroi compte 47 cloches.',
      ],
      photos: [
        { src: 'poze/bruges/fundal.jpg', caption: 'Le Markt illuminé pour Noël' },
        { src: 'poze/bruges/1.jpg', caption: 'Les chalets du marché d’hiver' },
        { src: 'poze/bruges/2.jpg', caption: 'Le Beffroi, 83 mètres' },
        { src: 'poze/bruges/3.jpg', caption: 'Le Palais provincial sur le Markt' },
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
        "Liège, c'est plus de 200 chalets au cœur de la ville, une grande roue, du péket et le cougnou servi avec un bon chocolat chaud.",
      sections: [
        {
          title: 'Les traditions',
          text: [
            "Le Village de Noël de Liège existe depuis 1986. C'est le plus ancien et l'un des plus grands marchés de Noël de Belgique. Il s'installe sur la place du Marché et la place Saint-Lambert.",
            "En Wallonie, la Saint-Nicolas est très importante : le 6 décembre, les enfants reçoivent des jouets, des mandarines et des spéculoos.",
          ],
        },
        {
          title: 'Les coutumes',
          text: "On fait un tour de grande roue, on patine sur la piste de glace et on achète une marionnette de Tchantchès, le héros populaire de Liège. Les escaliers de la Montagne de Bueren sont parfois décorés de bougies pour les fêtes.",
          note: 'Tchantchès, la mascotte de la ville',
        },
        {
          title: 'À table',
          text: "La gaufre de Liège est ronde et épaisse, avec des perles de sucre caramélisées. On goûte aussi les boulets à la liégeoise, le vin chaud et le péket, l'alcool traditionnel de la région, servi aux adultes.",
        },
      ],
      quote: { text: 'La Cité ardente.', author: 'Surnom de Liège' },
      facts: [
        'Le Village de Noël de Liège accueille environ 1,5 million de visiteurs chaque année.',
        'La Montagne de Bueren est un escalier de 374 marches en plein centre-ville.',
        'La gaufre de Liège est née, selon la légende, au XVIIIe siècle.',
      ],
      photos: [
        { src: 'poze/liege/fundal.jpg', caption: 'La grande roue du Village de Noël' },
        { src: 'poze/liege/1.jpg', caption: 'Les chalets sous la neige' },
        { src: 'poze/liege/2.jpg', caption: 'La patinoire de Liège' },
        { src: 'poze/liege/3.jpg', caption: 'Les gaufres de Liège' },
        { src: 'poze/liege/4.jpg', caption: 'Les marionnettes de Tchantchès' },
      ],
      lon: 5.57,
      lat: 50.633,
      scene: 'wheel',
    },
  ],
}
