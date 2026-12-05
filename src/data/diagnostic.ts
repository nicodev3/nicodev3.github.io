/**
 * Questions du formulaire de diagnostic gratuit, source unique pour le formulaire
 * et pour l’extrait montré sur l’accueil (ProcessSection).
 */
export const DIAGNOSTIC_SITUATION_PLACEHOLDER = 'Sélectionnez votre situation';

export const DIAGNOSTIC_SITUATIONS = [
	{ value: 'pas-de-site', label: "Je n'ai pas encore de site" },
	{ value: 'plateformes-seules', label: "J'ai surtout Google et/ou Doctolib" },
	{ value: 'site-peu-visibilite', label: "J'ai un site, trop peu de demandes" },
	{ value: 'je-ne-sais-pas', label: 'Je ne sais pas encore' },
] as const;

export const DIAGNOSTIC_PLACE_PLACEHOLDER = 'Paris 15, ou https://votre-site.fr';
