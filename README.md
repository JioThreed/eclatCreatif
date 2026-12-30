# Éclat Créatif

Site vitrine et back-office de la marque Éclat Créatif (Next.js 16, Prisma, PostgreSQL).

## Démarrer

1. Copier `.env.example` en `.env` et compléter les valeurs.
2. `npm install`, puis `npm run db:deploy` (tables) et `npm run db:seed` (rôles et contenu d'exemple).
3. `npm run dev`, puis ouvrir http://localhost:3000.
4. Créer un compte sur `/register`, puis `npm run admin:promote -- adresse@exemple.fr`.
   Se connecter ensuite : le lien « Administration » apparaît.

En développement, le site public affiche le contenu d'exemple si la base est absente.
`npm run build` a besoin d'une base accessible.

## Où modifier quoi

| Contenu | Endroit |
| --- | --- |
| Univers, collections, créations, FAQ | `/admin/univers`, `/admin/collections`, `/admin/creations`, `/admin/faq` |
| Lien Etsy, réseaux, informations légales, photos des pages | `/admin/site` |
| Contenu d'exemple | `lib/default-content.ts`, `public/images/demo` |
| Champs de l'administration | `components/admin`, `lib/settings-definition.ts` |
| Champs et textes des formulaires | `lib/forms.ts` |
| Couleurs et polices | `app/globals.css`, `app/layout.tsx` |
| Pages publiques | `app/(site)` |
| Compte et administration | `app/(app)` |

## Organisation du code

| Dossier | Contenu |
| --- | --- |
| `app/(app)/admin/<sujet>` | Écrans du back-office : liste, `create` pour ajouter, `[id]` pour modifier |
| `components/admin/<sujet>` | Tableau et formulaire de chaque sujet |
| `components/admin/shared` | Éléments communs aux écrans du back-office |
| `app/api/admin/<sujet>` | Une route par action : `create`, `[id]/update`, `[id]/delete` |
| `components/site` | Composants du site public (`home`, `creations` et `infos` pour une seule page) |
| `components/forms` | Fenêtre, champs et envoi des formulaires |
| `lib/content-validation.ts` | Vérification des formulaires du back-office |
| `lib/content.ts` | Adresses des pages, ménage des photos, mise à jour du site |

## Formulaires

Contact, sur-mesure et rétractation arrivent par e-mail dans la boîte `CONTACT_EMAIL`.
Pour écrire aux clients (synthèse de rétractation), `EMAIL_FROM` doit utiliser un domaine vérifié dans Resend.

## Photos

Les photos envoyées depuis l'administration sont réduites, converties en WebP et stockées dans la table `Media`.
Celles qui ne servent plus sont supprimées après un jour, au prochain enregistrement.
Les photos d'exemple sont des extraits des maquettes : à remplacer avant l'ouverture.
