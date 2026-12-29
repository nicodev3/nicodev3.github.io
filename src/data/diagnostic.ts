/**
 * Questions du formulaire de diagnostic gratuit, source unique pour le formulaire
 * et pour l’extrait montré sur l’accueil (ProcessSection).
 */
export const DIAGNOSTIC_SITUATION_PLACEHOLDER = 'Sélectionnez votre situation';

export const DIAGNOSTIC_SITUATIONS = [
	{ value: 'pas-de-site', label: 'Je m’installe' },
	{ value: 'plateformes-seules', label: 'J’exerce déjà, sans site' },
	{ value: 'site-peu-visibilite', label: 'J’ai déjà un site' },
	{ value: 'je-ne-sais-pas', label: 'Autre situation' },
] as const;

export const DIAGNOSTIC_PLACE_PLACEHOLDER = 'Paris 15, ou mon-cabinet.fr';

export const DIAGNOSTIC_EXISTING_SITE = 'site-peu-visibilite';

const MESSAGE_LABEL = 'Un mot sur votre projet (facultatif)';

const projectPath = {
	hint: 'Mes recommandations vous disent par quoi commencer, et si un site vous est déjà utile.',
	placeLabel: 'Ville de votre cabinet',
	placePlaceholder: 'Paris 15',
	messageLabel: MESSAGE_LABEL,
	submit: 'Recevoir mes trois recommandations',
};

/**
 * Le même formulaire suit la situation choisie : libellés, indication et bouton, par valeur de DIAGNOSTIC_SITUATIONS.
 * La clé vide sert tant que rien n’est choisi. La promesse est toujours la même : trois recommandations par e-mail.
 */
export const DIAGNOSTIC_PATHS = {
	'': {
		hint: '',
		placeLabel: 'Ville ou site web',
		placePlaceholder: DIAGNOSTIC_PLACE_PLACEHOLDER,
		messageLabel: MESSAGE_LABEL,
		submit: projectPath.submit,
	},
	'pas-de-site': projectPath,
	/** Pas de site, mais souvent une fiche en ligne : le lien permet de la regarder vraiment. */
	'plateformes-seules': {
		...projectPath,
		hint: 'Avec le lien de votre fiche Google ou Doctolib, mes recommandations seront plus précises.',
		messageLabel: 'Votre fiche Google ou Doctolib, un mot sur votre projet (facultatif)',
	},
	[DIAGNOSTIC_EXISTING_SITE]: {
		hint: 'Mes recommandations commencent par ce qu’il vaut mieux améliorer en premier.',
		placeLabel: 'Adresse de votre site',
		placePlaceholder: 'mon-cabinet.fr',
		messageLabel: MESSAGE_LABEL,
		submit: 'Recevoir mon diagnostic gratuit',
	},
};

/** Demande du guide d’installation en PDF (?sujet=guide-installation) : même formulaire, autre promesse. */
export const DIAGNOSTIC_GUIDE_SUBJECT = 'guide-installation';
export const DIAGNOSTIC_GUIDE = {
	situation: 'pas-de-site',
	messageLabel: 'Votre contexte en deux lignes (facultatif)',
	submit: 'Recevoir le guide en PDF',
	emailSubject: '[nicodev.fr] Demande du guide PDF',
} as const;

/** Titre, chapô, fil d’Ariane et onglet : ils confirment ce qui a été cliqué, puis suivent la situation choisie. */
export const DIAGNOSTIC_INTROS = {
	default: {
		title: 'Parlons de votre projet',
		lead: 'Vous vous installez, ou vous avez déjà un site\u00a0? Je vous envoie par e\u2011mail trois recommandations adaptées à votre situation.',
		crumb: 'Parler de mon projet',
		tab: 'Parlons de votre site de psychologue | Nicodev',
	},
	site: {
		title: 'Votre diagnostic gratuit',
		lead: 'Je regarde votre site et votre fiche Google, puis je vous envoie par e\u2011mail trois recommandations adaptées à votre situation.',
		crumb: 'Diagnostic gratuit',
		tab: 'Votre diagnostic gratuit | Nicodev',
	},
	guide: {
		title: 'Le guide d’installation en PDF',
		lead: 'Dites-moi où vous en êtes\u00a0: je vous envoie par e\u2011mail la version adaptée à votre contexte.',
		crumb: 'Guide en PDF',
		tab: 'Le guide d’installation en PDF | Nicodev',
	},
} as const;
