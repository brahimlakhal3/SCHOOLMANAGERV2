# SCHOOLMANAGERV2

Application web de gestion scolaire pour l'ENSA Fès, réunissant le frontend
Angular et le backend Spring Boot dans un seul dépôt.

## Structure

- `frontend/` — client Angular 22 + Tailwind CSS 4, servi sur `http://localhost:4200`
- `backend/` — API Spring Boot 4 + MariaDB, servie sur `http://localhost:8080`

## Prérequis

- Java 25
- Node.js 20+ et npm
- MariaDB sur `localhost:3306`

## Base de données

```sql
CREATE DATABASE school_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Renseigner les identifiants dans `backend/src/main/resources/application.properties`.
Hibernate crée les tables au démarrage et le seeder initialise les filières,
les modules, l'année académique et les comptes de démonstration.

## Lancement

```bash
# Terminal 1 — backend
cd backend
./gradlew bootRun

# Terminal 2 — frontend
cd frontend
npm install
npm start
```

## Comptes de démonstration

| Rôle | Email | Mot de passe |
| --- | --- | --- |
| Admin | `admin@school.ma` | `admin123` |
| Enseignant | `salma@school.ma` | `teacher123` |
| Étudiant | `youssef@school.ma` | `student123` |

## Authentification

Le backend émet un JWT stocké dans un cookie `HttpOnly`. Les routes sont
protégées côté serveur selon les rôles `ADMIN`, `TEACHER` et `STUDENT`.
