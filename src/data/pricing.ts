/**
 * Modèle tarifaire Nicodev, source unique pour les pages, FAQ et données structurées.
 * Message clé : 0 € de construction, puis 29 € / mois, une seule formule.
 */
export const SETUP_FEE_AMOUNT = '0 €';
export const SETUP_FEE_LABEL = 'de construction du site';

export const SERENITE_MONTHLY = '29 €';
/** Ancienne formule, fermée aux nouveaux clients depuis le 29 décembre 2026. Pages privées /ton-site/ uniquement. */
export const VISIBILITE_MONTHLY = '49 €';
export const SERENITE_MONTHLY_SPACED = '29 €';
/**
 * Offre « Essentiel », réservée aux clients dont le site a été réalisé avant les formules actuelles.
 * Non publique : utilisée uniquement par la page cachée /offre-anciens-clients/ (hors sitemap, noindex).
 */
export const ESSENTIEL_MONTHLY = '12 €';

/** Forfait pour un ancien client qui ne prend pas Essentiel et récupère son site (page cachée). */
export const RECUPERATION_SITE_PRICE = '80 €';

/** Titre de section / promesse scannable */
export const PRICING_HEADLINE = '0 € de construction, puis 29 € par mois';

export const PRICING_LEAD =
	'Aucun coût de base pour créer le site. Vous ne recevez pas de facture de construction : uniquement 29 €/mois, tout inclus et sans engagement.';

export const PRICING_FAQ = {
	id: 'faq-cout-construction',
	question: 'Y a-t-il un coût de base pour la construction du site ?',
	answer:
		'Non. 0 € de frais de création : vous ne recevez pas de facture pour construire le site. Vous payez uniquement 29 € par mois, après la livraison. Hébergement, nom de domaine et maintenance sont inclus.',
} as const;

export function compoundMonthlyPriceSpec(monthlyPrice: string) {
	return {
		'@type': 'CompoundPriceSpecification',
		priceComponent: [
			{
				'@type': 'UnitPriceSpecification',
				name: 'Construction du site',
				price: '0',
				priceCurrency: 'EUR',
			},
			{
				'@type': 'UnitPriceSpecification',
				name: 'Abonnement mensuel',
				price: monthlyPrice,
				priceCurrency: 'EUR',
				unitText: 'MONTH',
			},
		],
	};
}
