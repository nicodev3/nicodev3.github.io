import GithubSlugger from 'github-slugger';

/**
 * Typographie française des intertitres Markdown : espace insécable avant « : » et
 * fine insécable avant « ; ! ? », comme Hero.astro pour les H1. Ainsi la ponctuation
 * ne se retrouve jamais seule en début de ligne.
 *
 * Les ancres (#id) sont calculées ici sur le texte d'origine : le plugin d'Astro qui
 * pose les ancres passe après, et des espaces insécables changeraient sinon les slugs
 * (« a--b » deviendrait « a-b »), cassant les sommaires et les liens existants.
 *
 * Le titre est renvoyé reconstruit (comme accessible-tables.mjs) : avec Sätteri, modifier
 * un nœud texte en place ne se retrouve pas dans le HTML final.
 */
const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

const toFrench = (value) => value.replace(/ :/g, '\u00a0:').replace(/ ([;!?])/g, '\u202f$1');

const rebuild = (node) => {
	if (node.type === 'text') return { type: 'text', value: toFrench(node.value) };
	if (node.type === 'element') {
		return {
			type: 'element',
			tagName: node.tagName,
			properties: { ...node.properties },
			children: (node.children ?? []).map(rebuild),
		};
	}
	return node;
};

export default function frenchHeadingTypography() {
	let slugger = new GithubSlugger();
	return {
		name: 'french-heading-typography',
		before() {
			slugger = new GithubSlugger();
		},
		element: {
			filter: HEADINGS,
			visit(node, ctx) {
				const text = ctx.textContent(node);
				// Même logique que le plugin d'Astro : un id déjà posé est gardé et n'entre pas dans le compteur.
				const id = typeof node.properties?.id === 'string' ? node.properties.id : slugger.slug(text);
				if (toFrench(text) === text) {
					if (node.properties?.id !== id) ctx.setProperty(node, 'id', id);
					return;
				}
				const heading = rebuild(node);
				heading.properties.id = id;
				return heading;
			},
		},
	};
}
