/**
 * Questions du formulaire de diagnostic gratuit, source unique pour le formulaire
 * et pour l’extrait montré sur l’accueil (ProcessSection).
 */
export const DIAGNOSTIC_SITUATION_PLACEHOLDER = 'Sélectionnez votre situation';

export const DIAGNOSTIC_SITUATIONS = [
	{ value: 'pas-de-site', label: "Je m'installe ou je n'ai pas encore de site" },
	{ value: 'plateformes-seules', label: "J'ai Google et/ou Doctolib, mais pas de site" },
	{ value: 'site-peu-visibilite', label: "J'ai déjà un site" },
	{ value: 'je-ne-sais-pas', label: 'Je ne sais pas encore' },
] as const;

export const DIAGNOSTIC_PLACE_PLACEHOLDER = 'Paris 15, ou https://votre-site.fr';

/**
 * Deux parcours dans le même formulaire : un avis sur le projet quand il n’y a pas de site,
 * un diagnostic quand il y en a un. `site` s’applique à DIAGNOSTIC_EXISTING_SITE, `project` au reste.
 */
export const DIAGNOSTIC_EXISTING_SITE = 'site-peu-visibilite';

export const DIAGNOSTIC_PATHS = {
	project: {
		hint: 'Je vous dis par quoi commencer, et si un site vous est déjà utile.',
		placeLabel: 'Ville de votre cabinet *',
		placePlaceholder: 'Paris 15',
		submit: "Recevoir l'avis de Nicolas",
	},
	site: {
		hint: 'Je regarde votre site et votre fiche Google, puis je vous dis quoi améliorer en premier.',
		placeLabel: 'Adresse de votre site *',
		placePlaceholder: 'https://votre-site.fr',
		submit: 'Recevoir mon diagnostic gratuit',
	},
	/** Situation pas encore choisie, ou « Je ne sais pas encore ». */
	undecided: {
		hint: '',
		placeLabel: 'Ville ou site web *',
		placePlaceholder: DIAGNOSTIC_PLACE_PLACEHOLDER,
		submit: "Recevoir l'avis de Nicolas",
	},
} as const;
