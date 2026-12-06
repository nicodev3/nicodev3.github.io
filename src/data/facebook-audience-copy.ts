/**
 * Textes des encarts diagnostic pour les visiteurs arrivés depuis Facebook.
 *
 * Ce public lit surtout les articles d’installation, de revenu et les outils :
 * des psychologues qui s’installent, rarement prêts à commander un site.
 * Le script de `Layout.astro` remplace le texte par défaut par ces versions
 * (attributs `data-fb-text`) et passe `data-analytics-variant` à `facebook`,
 * pour comparer les deux versions dans Umami (propriété `cta_variant`).
 */
export const FACEBOOK_DIAGNOSTIC_COPY = {
  eyebrow: 'Vous vous installez ou venez de le faire ?',
  title: 'Faites le point sur votre visibilité, même sans site.',
  description:
    'Fiche Google, annuaires, Doctolib : en quatre questions, je vous dis quoi traiter en premier. Je suis psychologue moi aussi, c’est moi qui vous réponds.',
} as const;
