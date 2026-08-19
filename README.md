# Annuaire PMR

Annuaire communautaire des lieux accessibles aux personnes à mobilité réduite (PMR) :
restaurants, commerces, transports et lieux de loisirs, avec leurs équipements
d'accessibilité (rampes, ascenseurs, toilettes adaptées, etc.), recensés et proposés
par la communauté.

C'est une application **autonome** : aucune dépendance à un autre dépôt, base de
données ou service externe. Elle possède sa propre table d'utilisateurs et son propre
système d'authentification.

## Stack technique

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Prisma ORM](https://www.prisma.io) + **SQLite**
- [Tailwind CSS](https://tailwindcss.com)
- Authentification JWT maison (pas de NextAuth ni de fournisseur OAuth) : session
  stockée dans un cookie `httpOnly`, mots de passe hashés avec `bcryptjs`

### Pourquoi SQLite ?

Pour un MVP communautaire de cette taille, SQLite évite d'avoir à installer et
faire tourner un serveur MySQL/PostgreSQL juste pour développer ou faire une
démo : la base est un simple fichier (`prisma/dev.db`), créé automatiquement par
la première migration. Prisma permet de basculer vers PostgreSQL ou MySQL plus
tard sans changer le code applicatif : il suffit de changer `provider` dans
`prisma/schema.prisma` et la valeur de `DATABASE_URL`.

## Modèle de données

- **User** : `id`, `email` (unique), `passwordHash`, `name`, `createdAt`
- **AccessiblePlace** : `id`, `name`, `address`, `city`, `category`
  (`RESTAURANT` | `COMMERCE` | `TRANSPORT` | `LOISIR` | `AUTRE`),
  `accessibilityNotes`, `status` (`PENDING` | `APPROVED` | `REJECTED`, par défaut
  `PENDING`), `submittedById` (relation vers `User`, suppression en cascade),
  `createdAt`. Index sur `status` et `city`.

## Installation

```bash
npm install
cp .env.example .env
```

Renseignez dans `.env` :

- `DATABASE_URL` — connexion à la base SQLite (valeur par défaut suffisante en
  local : `file:./dev.db`)
- `JWT_SECRET` — une chaîne aléatoire longue et secrète (utilisée pour signer les
  sessions JWT)

## Base de données

Appliquer les migrations (crée `prisma/dev.db` et les tables) :

```bash
npx prisma migrate dev
```

## Lancer le serveur de développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Fonctionnalités (MVP)

1. **`/`** — page publique listant les lieux **approuvés**, avec un filtre par
   ville (`?city=`).
2. **`/signup`, `/login`** — création de compte / connexion (e-mail + mot de
   passe), pose un cookie de session JWT `httpOnly`.
3. **`/proposer`** — formulaire de proposition d'un lieu (nécessite d'être
   connecté, sinon redirection vers `/login`). Le lieu est créé avec le statut
   `PENDING`.
4. **API** (`app/api/...`) :
   - `POST /api/auth/signup`
   - `POST /api/auth/login`
   - `POST /api/auth/logout`
   - `GET /api/places` (public, lieux approuvés uniquement, filtre `?city=`)
   - `POST /api/places` (authentification requise, crée un lieu `PENDING`)

## Modération : approuver un lieu proposé

Il n'y a pas d'interface d'administration pour le MVP. Pour approuver (ou
rejeter) un lieu proposé, utilisez **Prisma Studio** :

```bash
npx prisma studio
```

Ouvrez la table `AccessiblePlace`, trouvez la ligne avec `status = PENDING`, et
changez sa valeur en `APPROVED` (ou `REJECTED`). Le lieu apparaît alors
immédiatement sur la page d'accueil.

## Build de production

```bash
npm run build
npm run start
```
