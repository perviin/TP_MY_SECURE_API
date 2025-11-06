# Mesures de sécurité implémentées

## Authentification

- JWT avec payload contenant l’ID utilisateur et le rôle (user/admin)
- Expiration du token : 2 heures
- Middleware `auth` vérifie le token dans l’en-tête Authorization
- Middleware `requireRole` contrôle l’accès aux routes sensibles

## Hachage des mots de passe

- Bcrypt avec un sel de 10
- Stockage sécurisé du hash en base
- Comparaison sécurisée lors du login

## CORS

- Origine autorisée : http://localhost:5173
- Credentials activés

## Rate Limiting

- Global : 100 requêtes par minute
- Spécifique sur /auth/login : 10 requêtes par 15 minutes

## Contrôle d’accès (RBAC)

- Rôle `admin` requis pour les opérations DELETE
- Rôle `user` par défaut à l’inscription

## Validation des entrées

- express-validator sur /auth/register, /auth/login
- Validation également sur les POST de ressources
- Réponse 422 en cas d’entrée invalide

## Journalisation

- Morgan activé pour les logs d’accès
- Masquage des messages sensibles dans les erreurs

## Tests de sécurité (Postman)

- Accès sans token → 401
- Token invalide → 401
- Token expiré (si implémenté) → 401
- Rôle insuffisant → 403
- Spam login → 429
- CORS vérifié via front
- Validation → 422
