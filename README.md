# Éclat Créatif

Site vitrine et back-office de la marque Éclat Créatif (Next.js 16, Prisma, PostgreSQL).

## Démarrer

1. Copier `.env.example` en `.env` et compléter les valeurs.
2. `npm install`, puis `npx prisma migrate dev` et `npx prisma db seed`.
3. `npm run dev`, puis ouvrir http://localhost:3000.

Le site public fonctionne sans base de données. La connexion et `/admin` en ont besoin.

## Où modifier quoi

| Contenu | Fichier |
| --- | --- |
| Liens boutique et réseaux, informations légales | `lib/site.ts` |
| Univers, collections, nouveautés (avant le back-office) | `lib/catalog.ts` |
| Champs et textes des formulaires | `lib/forms.ts` |
| Couleurs et polices | `app/globals.css`, `app/layout.tsx` |
| Pages publiques | `app/(site)` |
| Compte et administration | `app/(app)` |

## Formulaires

Contact, sur-mesure et rétractation arrivent par e-mail dans la boîte `CONTACT_EMAIL`.
Pour écrire aux clients (synthèse de rétractation), `EMAIL_FROM` doit utiliser un domaine vérifié dans Resend.
