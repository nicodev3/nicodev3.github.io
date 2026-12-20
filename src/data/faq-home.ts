/**
 * FAQ affichée sur l’accueil, source unique pour le HTML et le JSON-LD FAQPage.
 */
import { PRICING_FAQ } from './pricing';

export interface HomeFaqItem {
	id?: string;
	question: string;
	answer: string;
	link?: { href: string; label: string };
}

export const homeFaqItems: HomeFaqItem[] = [
	{
		id: 'faq-ia',
		question: 'Pourquoi ne pas faire mon site moi-même avec l’IA ?',
		answer:
			'C’est possible, et le résultat sera souvent correct. La suite compte autant : ce qu’il faut écrire de votre pratique, ce qu’il vaut mieux éviter de promettre, et qui s’occupe de l’hébergement, de la fiche Google et des mises à jour dans six mois. J’utilise moi aussi l’IA pour aller plus vite, puis je relis le code et les textes.',
		link: {
			href: '/blog/creer-site-avec-ia-psychologue/',
			label: 'Créer son site avec l’IA quand on est psychologue',
		},
	},
	{
		id: 'faq-diagnostic',
		question: 'Comment se passe le diagnostic gratuit ?',
		answer:
			'Vous répondez en ligne à 4 questions sur votre cabinet et votre présence actuelle. Je vous fais un retour sous 48 h : clarté de vos informations essentielles, visibilité locale (site, fiche Google, profils en ligne) et trois recommandations adaptées à votre situation, avec ou sans site. C’est gratuit et sans engagement.',
	},
	{
		id: 'faq-psychologue',
		question: 'Qu’est-ce que ça change que vous soyez psychologue ?',
		answer:
			'Je connais le métier de l’intérieur : ce qu’une personne cherche avant de prendre rendez-vous, et ce qu’un psychologue peut ou non écrire sur son site. Concrètement, j’affiche correctement votre titre et votre numéro RPPS, j’évite les promesses de résultat et je mets en place les mentions légales et la base RGPD. Vous validez chaque texte avant la mise en ligne.',
	},
	{
		id: PRICING_FAQ.id,
		question: PRICING_FAQ.question,
		answer: PRICING_FAQ.answer,
	},
	{
		id: 'faq-delai',
		question:
			'Combien de temps faut-il pour lancer le site ?',
		answer:
			'Cinq jours, que vous choisissiez un modèle ou un design entièrement personnalisé.',
	},
	{
		id: 'faq-modifications',
		question: 'Que couvrent les modifications incluses dans les offres ?',
		answer:
			"Dans les deux offres, les modifications de contenu sont à volonté : textes, photos, tarifs, horaires, lien de rendez-vous. Avec Visibilité & Confiance, elles sont traitées en priorité (support prioritaire) et le site est modernisé tous les ans. L’ajout de nouvelles pages est inclus, sans frais. Seule une refonte complète du design reste hors abonnement, sur devis.",
	},
	{
		id: 'faq-contenu',
		question:
			"Je ne suis pas à l’aise pour écrire. Comment ça se passe pour le contenu ?",
		answer:
			'Le formulaire vous pose des questions courtes et concrètes : vos spécialités, votre approche, tarifs, horaires, lieu... Vos futurs patients cherchent surtout à être rassurés et à comprendre comment vous travaillez. Pas besoin de rédiger des textes longs : vous répondez simplement, et je structure le contenu pour qu’il soit clair et rassurant.',
	},
	{
		id: 'faq-performance-mobile',
		question: 'Pourquoi dit-on que le site est rapide et léger ?',
		answer:
			'Le site est conçu sans systèmes lourds en arrière-plan. Les pages sont légères et s’affichent rapidement, même sur mobile ou avec une connexion limitée. C’est agréable pour vos visiteurs et bien vu par les moteurs de recherche.',
	},
	{
		question: 'En quoi votre approche est-elle différente d’une offre standardisée ?',
		answer:
			'Je ne fonctionne pas comme une usine à sites. Je préfère suivre peu de projets, avec un échange direct, pour adapter chaque site à la pratique, au ton et aux besoins réels du praticien. Il y a une base de travail sobre et éprouvée, mais elle est toujours retravaillée avec attention.',
	},
	{
		id: 'faq-doctolib-rdv',
		question:
			'Puis-je utiliser Doctolib, Qare ou un autre service de prise de rendez-vous ?',
		answer:
			'Oui. J’intègre le widget de prise de rendez-vous de votre plateforme (Doctolib, Qare, Maiia ou équivalent) directement sur le site. Les sites sont aussi optimisés pour le mobile.',
	},
	{
		id: 'faq-site-existant',
		question: 'Et si j’ai déjà un site ?',
		answer:
			'Nous pouvons soit repartir de zéro avec une structure plus claire, soit nous inspirer de ce qui fonctionne déjà. Le diagnostic gratuit permet d’identifier ce qui est à garder, à simplifier ou à améliorer.',
	},
	{
		id: 'faq-engagement',
		question: 'Suis-je engagé sur une longue durée ?',
		answer:
			'Non. Les offres sont sans engagement de durée : vous pouvez arrêter l’abonnement à tout moment. Vous gardez ainsi de la souplesse si votre situation évolue.',
	},
	{
		id: 'faq-propriete',
		question: 'Le site m’appartient-il vraiment ?',
		answer:
			'Oui. Le site réalisé pour votre cabinet, son nom de domaine et vos contenus vous appartiennent. L’abonnement rémunère d’abord la construction (sans facture séparée, 0 € de frais de création), puis les services continus, hébergement, maintenance, modifications et suivi, et non un droit d’accès à une plateforme. Vous pouvez demander une copie exploitable du site pour le faire héberger ailleurs.',
	},
	{
		question: 'Est-ce adapté si je débute en libéral ?',
		answer:
			'Oui. Le site est justement pensé pour vous aider à être visible dès vos débuts, avec des textes clairs pour expliquer votre pratique, vos publics accompagnés et vos modalités d’accueil.',
	},
	{
		question: 'Puis-je changer d’offre plus tard ?',
		answer:
			'Oui, vous pouvez passer d’un plan à l’autre selon l’évolution de votre activité.',
	},
	{
		id: 'faq-sortie',
		question: 'Suis-je engagé, et que se passe-t-il si j’arrête l’abonnement ?',
		answer:
			'Non, les offres sont sans engagement de durée : vous pouvez résilier à tout moment. L’hébergement, la maintenance, les modifications et le suivi assurés par Nicodev s’arrêtent à la fin de la période déjà payée. Sur simple demande, je vous transfère le nom de domaine et vous remets une copie exploitable du site, avec ses contenus et les éléments nécessaires à son réhébergement. Vous pouvez donc poursuivre avec le prestataire de votre choix sans repartir de zéro.',
	},
];

/**
 * Sélection affichée sur l’accueil : les questions qui lèvent un frein avant la prise de contact,
 * sans redire ce que la page montre déjà (déroulé du diagnostic, engagement, résiliation).
 * « Qu’est-ce que ça change que vous soyez psychologue ? » a sa propre section sur l’accueil (HomePsyChecksSection).
 * La liste complète reste sur la page Tarifs.
 */
const HOME_FAQ_SHORTLIST_IDS = [
	'faq-ia',
	'faq-cout-construction',
	'faq-site-existant',
	'faq-doctolib-rdv',
	'faq-contenu',
] as const;

export const homeFaqShortlist: HomeFaqItem[] = HOME_FAQ_SHORTLIST_IDS.map((id) => {
	const item = homeFaqItems.find((entry) => entry.id === id);
	if (!item) throw new Error(`FAQ accueil : identifiant introuvable « ${id} »`);
	return item;
});
