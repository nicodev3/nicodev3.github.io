/** Recommandations publiées sur malt.fr (profil création de sites pour psychologues). */
export const MALT_PROFILE_URL = 'https://www.malt.fr/profile/nicolasdevaux1';

/** Fiche d’établissement Google (lecture des avis ; ajouter /review pour en demander un). */
export const GOOGLE_REVIEWS_URL = 'https://g.page/r/CUpeZarxtINyEBM';

/** Ouvre directement le formulaire « Écrire un avis » de la fiche Google. */
export const GOOGLE_WRITE_REVIEW_URL = `${GOOGLE_REVIEWS_URL}/review`;

/**
 * Tous les avis de la fiche Google sont à 5 étoiles (vérifié le 20 décembre 2026 : 13 avis, tous à 5/5).
 * Le site n’en reprend qu’une partie : ne pas déduire le nombre d’avis de googleTestimonials.
 * À repasser à false si un avis plus bas arrive.
 */
export const GOOGLE_ALL_FIVE_STARS = true;

/** Nombre d’avis de la fiche Google au dernier relevé (20 décembre 2026). À mettre à jour avec GOOGLE_ALL_FIVE_STARS. */
export const GOOGLE_REVIEW_COUNT = 13;

export const maltTestimonials = [
	{
		quote:
			"Nicolas m'a fait un super site pour mon activité professionnelle de psychologue en libéral, avec un design à mon goût et qui me ressemble. Le + : des explications super accessibles sur les démarches à faire pour qu'il puisse réaliser le site, écoute et disponibilité… un vrai travail de partenariat, moi qui suis terrorisée par tout ce qui ressemble à de l'informatique ! Franchement merci encore.",
		author: 'Delphine, Psychologue en libéral',
		short: 'Delphine',
	},
	{
		quote:
			"Site internet avec un beau visuel, créatif. J'ai fait appel à Nicolas pour mon site internet, j'ai eu plusieurs retours positifs de mes patients. Très bon contact relationnel.",
		author: 'Psychologue en libéral',
		short: 'Psychologue',
	},
	{
		quote:
			"J'ai eu la chance de travailler avec Nicolas Devaux pour la réalisation de mon site internet. J'ai beaucoup apprécié son professionnalisme, sa disponibilité et sa réactivité. Le fait que Nicolas soit également psychologue a sans doute facilité les choses puisqu'il connaît parfaitement mon métier et qu'il a d'emblée saisi mes attentes. J'ai régulièrement des retours très positifs de personnes ayant consulté mon site : clair, attrayant… Si vous hésitez à travailler avec Nicolas Devaux, n'hésitez plus ! Vous ne serez pas déçu !",
		author: 'Psychologue en libéral',
		short: 'Psychologue',
	},
	{
		quote:
			"Création d'un site pour activité de psychologue libérale. La collaboration avec Nicolas a été vraiment agréable. Un site performant et responsive, un référencement au top, le respect de mes exigences (Nicolas est très patient et flexible !). Le tout aux normes WAI-ARIA niveau AA (accessible aux personnes en situation de handicap). Et quelques mois après, Nicolas est toujours disponible quand j'ai besoin de petites modifications ou de conseils. Je n'hésite pas à le recommander autour de moi. Vous ne serez pas déçus.",
		author: 'Psychologue en libéral',
		short: 'Psychologue',
	},
	{
		quote:
			"Je recommande Nicolas Devaux pour ses qualités professionnelles, son écoute du projet et le soin apporté à l'esthétique et à la fonctionnalité du site. De nombreux compliments m'ont été adressés. Collaboration appréciée malgré mon ignorance en informatique, et excellent rapport qualité-prix, un vrai « artisan » du web.",
		author: 'Anne-Françoise Lof, Psychologue et auteure',
		short: 'Anne-Françoise L.',
	},
	{
		quote:
			"Nicolas Devaux a conçu mon site internet lors de mon installation en libéral, afin de donner de la visibilité à mon activité. Je suis ravie de notre collaboration et du résultat. Il a su prendre en compte mes exigences, mes souhaits lors de la conception de mon site. Nicolas s'est montré également très disponible. Tout cela pour un rapport qualité/prix imbattable !",
		author: 'Psychologue libérale',
		short: 'Psychologue',
	},
	{
		quote:
			"Nicolas a réalisé mon site web, j'en suis ravie ! Il est à l'écoute, perfectionniste et plein de ressources !",
		author: 'Psychologue en libéral',
		short: 'Psychologue',
	},
	{
		quote:
			"Je suis très satisfaite de mon site. Nicolas a su allier tout son savoir-faire avec mes désirs pour réaliser ce projet. Bien évidemment sa « double casquette » psychologue et webdesigner a été un atout important. Il a fait preuve d'écoute et d'une grande disponibilité. Vous pouvez lui faire confiance !",
		author: 'Psychologue en libéral',
		short: 'Psychologue',
	},
] as const;

export interface GoogleTestimonial {
	quote: string;
	/** « Prénom Nom, Métier » ; sans métier connu, le nom seul. */
	author: string;
	short: string;
	rating: number;
	websiteUrl?: string;
	websiteLabel?: string;
}

export const googleTestimonials: readonly GoogleTestimonial[] = [
	{
		quote: 'Merci à Nicolas pour son aide pour mon site 🙂',
		author: 'Isabelle Leboeuf, Psychologue',
		short: 'Isabelle Leboeuf',
		rating: 5,
		websiteUrl: 'https://joiecompassion.com/',
		websiteLabel: 'Joie & Compassion',
	},
	{
		quote:
			"J'ai confié la création de mes sites à Nicolas en 2019 et j'ai toujours été très satisfaite de notre collaboration depuis. Au delà de la partie technique, il a su me conseiller judicieusement autant sur le fond que sur la forme et au fil des ans Nicolas m'a régulièrement recontacté afin de savoir si j'avais besoin de faire évoluer mes sites web ou de mettre à jour des informations. Je le recommande donc nicodev chaudement sans la moindre hésitation !",
		author: 'Séverine Reisser, Psychologue',
		short: 'Séverine Reisser',
		rating: 5,
		websiteUrl: 'https://psychologue-leslilas.fr/',
		websiteLabel: 'Psychologue aux Lilas',
	},
	{
		quote:
			'Nicolas est professionnel, réactif et à l\'écoute. Très beau travail pour mon site internet, qui correspond parfaitement à mes attentes. Je recommande !',
		author: 'Audrey Larcebau, Psychologue',
		short: 'Audrey Larcebau',
		rating: 5,
		websiteUrl: 'https://psy-emdr-cotebasque.fr/',
		websiteLabel: 'Psychologue EMDR Côte Basque',
	},
	{
		quote: 'Travail de très bonne qualité ! Très bon relationnel. Vous pouvez foncer en toute confiance !',
		author: 'Laure Meslé-Yaakoubi',
		short: 'Laure Meslé-Yaakoubi',
		rating: 5,
		websiteUrl: 'https://montpellier-psychologue.pro/',
		websiteLabel: 'Psychologue à Montpellier',
	},
	{
		quote:
			'Très contente de la réalisation de mon site par Nicolas. Pour moi c’est un vrai plus qu’il connaisse le métier de psychologue de l’intérieur (fluidité des échanges, langage commun…). Travail de qualité à la hauteur de mes attentes',
		author: 'Stéphanie Requet-Catinean, Psychologue',
		short: 'Stéphanie Requet-Catinean',
		rating: 5,
		websiteUrl: 'https://psychologue-andrezieux-boutheon.fr/',
		websiteLabel: 'Psychologue à Andrézieux-Bouthéon',
	},
	/*
	 * Avis repris de la fiche Google le 5 décembre 2026 (Lauren Just : le 20 décembre 2026), texte tel que publié.
	 * L’avis de Carole Millot (9 juin 2026) est une note 5/5 sans texte : rien à citer.
	 * Nicolas Théron et Marie Juncy n’ont pas de site dans le portfolio : leurs avis restent sans carte associée.
	 * Sans métier connu, l’auteur n’a pas de « , Métier » : ne pas le mettre en avant
	 * dans TestimonialsSection tant que ce n’est pas complété (roleOf y affiche « Psychologue » par défaut).
	 */
	{
		quote:
			"Super réalisation tant sur le fond que sur la forme ! Nicolas est disponible, réactif et à l'écoute. Psychologue en recherche d'un créateur de site internet, allez-y les yeux fermés !",
		author: 'Marina Martin, Psychologue',
		short: 'Marina Martin',
		rating: 5,
		websiteUrl: 'https://marina-martin-psychologue.fr/',
		websiteLabel: 'Psychologue à Templeuve-en-Pévèle',
	},
	{
		quote:
			"Très professionnel, humain et à l'écoute, Nicolas est de très bon conseil pour la réalisation et la maintenance d'un site pour psychologue, je recommande !",
		author: 'Nicolas Théron',
		short: 'Nicolas Théron',
		rating: 5,
	},
	{
		quote:
			"Très satisfaite de la réalisation de mon site par Nicolas! La double casquette de psychologue et développeur est un vrai plus, cela permet une compréhension réelle des besoins en tant que professionnel de santé mentale. De plus, Nicolas est très réactif et force de proposition, il est à l'écoute et livre un travail de qualité. Je recommande!",
		author: 'Camille Perrin, Psychologue',
		short: 'Camille Perrin',
		rating: 5,
		websiteUrl: 'https://camille-perrin-psychologue.fr/',
		websiteLabel: 'Psychologue au Chesnay',
	},
	{
		quote:
			"J'ai enfin trouvé le bon interlocuteur pour mon site internet, qui combine la connaissance de mon métier et l'expertise technique de la création d'un site, sa maintenance et son référencement. Merci Nicolas",
		author: 'Pierre Dalarun, Psychothérapeute',
		short: 'Pierre Dalarun',
		rating: 5,
		websiteUrl: 'https://pierredalarun.com/',
		websiteLabel: 'Psychothérapeute à Soudan',
	},
	{
		quote:
			'Travail très professionnel et sérieux, Nicolas est très réactif et a à cœur de fournir un travail bien fait. Ne pas hésiter à passer par lui pour la création de votre site.',
		author: 'Stéphanie Franquelin, Psychologue',
		short: 'Stéphanie Franquelin',
		rating: 5,
		websiteUrl: 'https://stephanie-moyniez-psychologue.fr/',
		websiteLabel: 'Psychologue à Longuenesse',
	},
	{
		quote:
			"J'ai confié en toute tranquillité à Nicolas les retouches techniques et design de mon site web de psychologue. Je suis ravie du résultat qui valorise mon humble travail de dilettante 😃 Je vous recommande l'expérience, la gentillesse et le serieux de ce collègue psy et développeur. Un vrai plus pour notre profession quand on se lance en libéral! Merci pour tes conseils🙏 Gratitude",
		author: 'Marie Juncy, Psychologue',
		short: 'Marie Juncy',
		rating: 5,
	},
	{
		quote:
			'À l’heure de la triste déshumanisation avec le tout IA, je trouve très précieux de pouvoir œuvrer avec une personne comme Nicolas. Il a une forte expertise du travail des psychologues, des psychomotriciens et il connaît parfaitement son travail de Web Designer. C’est totalement différent d’un service uniquement tourné vers la communication. Son travail est précis, rigoureux, à l’écoute et avec un sens de l’adaptation. Nicolas prend soin de mon site mais il fait aussi en sorte que ma légitimité de thérapeute s’exprime le mieux du monde au travers de ce qui constitue « ma vitrine web ». Je recommande à 100%. Et merci Nicolas pour tes conseils!',
		author: 'Lauren Just, Psychomotricienne',
		short: 'Lauren Just',
		rating: 5,
		websiteUrl: 'https://lauren-just.fr/',
		websiteLabel: 'Psychomotricienne, en visio',
	},
];

/** Compare deux noms sans accents, tirets, espaces ni casse (« REQUET-CATINEAN » = « Requet-Catinean »). */
const normalizeName = (name: string) =>
	name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z]/g, '');

/** L’avis Google laissé par la personne dont le site porte ce nom, s’il existe. */
export const googleTestimonialFor = (name: string) =>
	googleTestimonials.find((t) => normalizeName(t.short) === normalizeName(name));
