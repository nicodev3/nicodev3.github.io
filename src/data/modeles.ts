import type { ImageMetadata } from 'astro';
import terracottaImage from '../assets/images/screenshots/modele-terracotta.webp';
import saugeImage from '../assets/images/screenshots/modele-sauge.webp';
import ardoiseImage from '../assets/images/screenshots/modele-ardoise.webp';
import opaleImage from '../assets/images/screenshots/modele-opale.webp';
import vermillonImage from '../assets/images/screenshots/modele-vermillon.webp';
import lavandeImage from '../assets/images/screenshots/modele-lavande.webp';

/**
 * Modèles de site proposés aux psychologues : chacun est une démo publique (non indexée)
 * construite depuis le dépôt `nicodev-base-template` avec le même contenu fictif.
 * Ajouter un modèle = ajouter une entrée ici, une capture dans
 * `src/assets/images/screenshots/` et un projet Pages `demo-<slug>` (domaine `<slug>.nicodev.fr`).
 */
export type Modele = {
  slug: string;
  nom: string;
  /** Ambiance en quelques mots, affichée sous le nom. */
  ambiance: string;
  /** Une à deux phrases décrivant le style. */
  description: string;
  /** Ce qui caractérise le modèle, en trois points courts. */
  points: readonly string[];
  /** Adresse publique de la démo. */
  demoUrl: string;
  image: ImageMetadata;
  imageAlt: string;
};

export const modeles: readonly Modele[] = [
  {
    slug: 'terracotta',
    nom: 'Terracotta',
    ambiance: 'Chaleureux & rassurant',
    description:
      'Un site accueillant à la présentation centrée : la photo du cabinet en bandeau, le portrait du praticien en médaillon, puis le titre et la prise de rendez-vous.',
    points: [
      'Terracotta, crème et vert sauge sur fond blanc, titres en serif',
      'Portrait rond et badge « titre + numéro d’inscription » dès le premier écran',
      'Pratiques en vignettes rondes à l’aquarelle, motifs sur une bande crème, adresse du cabinet sur un panneau terracotta',
    ],
    demoUrl: 'https://terracotta.nicodev.fr/',
    image: terracottaImage,
    imageAlt:
      'Démonstration du modèle Terracotta : photo d’un cabinet en bandeau, portrait rond d’une psychologue au centre, titre en serif et boutons de rendez-vous',
  },
  {
    slug: 'sauge',
    nom: 'Sauge',
    ambiance: 'Doux & végétal',
    description:
      'Un site doux aux teintes végétales : la photo du cabinet et le portrait du praticien s’affichent côte à côte dans deux arches, sur un fond vert pâle.',
    points: [
      'Vert forêt et vert pâle, titres en serif, filets fins',
      'Cabinet et portrait en arches, badge « titre + numéro d’inscription » dès le premier écran',
      'Pratiques illustrées au trait sous des arches, motifs sur une bande vert forêt, encart Mon soutien psy sur un panneau vert pâle',
    ],
    demoUrl: 'https://sauge.nicodev.fr/',
    image: saugeImage,
    imageAlt:
      'Démonstration du modèle Sauge : sur fond vert pâle, photo d’un cabinet végétal et portrait d’une psychologue dans deux arches, titre en serif et boutons de rendez-vous',
  },
  {
    slug: 'ardoise',
    nom: 'Ardoise',
    ambiance: 'Classique & chaleureux',
    description:
      'Un site classique et posé, en bleu ardoise sur blanc cassé, qui s’ouvre sur une grande photo du cabinet avec le portrait du praticien.',
    points: [
      'Bleu ardoise, blanc cassé et sable, titres en serif',
      'Photo du cabinet, portrait et badge « titre + numéro d’inscription » dès le premier écran',
      'Pratiques en cartes illustrées à l’aquarelle, motifs en grille sur fond bleu clair, adresse du cabinet sur une plaque ardoise',
    ],
    demoUrl: 'https://ardoise.nicodev.fr/',
    image: ardoiseImage,
    imageAlt:
      'Démonstration du modèle Ardoise : grande photo d’un cabinet avec un fauteuil, portrait d’une psychologue posé dessus, titre en serif et boutons de rendez-vous',
  },
  {
    slug: 'opale',
    nom: 'Opale',
    ambiance: 'Lumineux & épuré',
    description:
      'Un site clair sur fond blanc, avec un grand panneau bleu ciel, un portrait généreux et des illustrations au trait, pour un premier contact léger et rassurant.',
    points: [
      'Blanc, bleu ciel, lilas et pêche très pâles, bleu indigo pour les actions, une seule police sans empattement',
      'Grand portrait et badge « titre + numéro d’inscription » dès le premier écran',
      'Pratiques en cartes colorées illustrées au trait, boutons et navigation en pastille, motifs sur deux colonnes',
    ],
    demoUrl: 'https://opale.nicodev.fr/',
    image: opaleImage,
    imageAlt:
      'Démonstration du modèle Opale : grand panneau bleu ciel arrondi, portrait d’une psychologue sur toute la hauteur, titre et boutons de rendez-vous en pastille',
  },
  {
    slug: 'vermillon',
    nom: 'Vermillon',
    ambiance: 'Éditorial & sobre',
    description:
      'Un site sobre, composé comme une belle page de livre, qui se passe de photo : idéal si vous n’avez pas encore de portrait ou de vue de votre cabinet.',
    points: [
      'Papier crème, encre noire et un seul rouge vermillon, titres en serif',
      'Aucune photo nécessaire ; un portrait ou une vue du cabinet peuvent s’ajouter plus tard',
      'Menu numéroté dans la marge sur ordinateur, pratiques en cartes encadrées, motifs repérés par des lettres',
    ],
    demoUrl: 'https://vermillon.nicodev.fr/',
    image: vermillonImage,
    imageAlt:
      'Démonstration du modèle Vermillon : sur fond crème, menu numéroté dans la marge, grand titre en serif, colonne de lettres rouges et boutons de rendez-vous encadrés, sans photo',
  },
  {
    slug: 'lavande',
    nom: 'Lavande',
    ambiance: 'Doux & élégant',
    description:
      'Un site doux et lumineux, dont l’accueil est illustré par deux fauteuils de consultation : une présentation soignée, même sans photo de vous ou de votre cabinet.',
    points: [
      'Papier crème, lavande et bleu marine, une touche d’abricot, titres en serif fins',
      'Dessin original à l’accueil ; un portrait ou une vue du cabinet peuvent le remplacer plus tard',
      'Grands panneaux arrondis, boutons en pastille, nom et numéro d’inscription dans un médaillon',
    ],
    demoUrl: 'https://lavande.nicodev.fr/',
    image: lavandeImage,
    imageAlt:
      'Démonstration du modèle Lavande : sur fond crème, grand titre en serif et boutons de rendez-vous arrondis, dessin de deux fauteuils et d’un bouquet de lavande sur une forme violette',
  },
];

export function getModele(slug: string): Modele | undefined {
  return modeles.find((modele) => modele.slug === slug);
}
