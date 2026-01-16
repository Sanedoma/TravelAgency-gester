
# 🧳 Voyages API – Gestion d’Agence de Voyages

API REST développée avec **Node.js, Express et Sequelize** pour la gestion complète d’une agence de voyages : clients, destinations, voyages, activités et réservations.

Projet réalisé dans un cadre pédagogique afin de maîtriser la **modélisation relationnelle avancée** et le développement d’une **API REST professionnelle**.

---

## 🚀 Technologies utilisées

* Node.js
* Express.js
* Sequelize ORM
* MariaDB
* Sequelize CLI
* Postman (tests API)

---

## 📁 Structure du projet

```txt
voyages-api/
├── config/
│   └── config.json
├── migrations/
├── models/
│   ├── index.js
│   ├── client.js
│   ├── destination.js
│   ├── voyage.js
│   ├── hebergement.js
│   ├── activite.js
│   ├── reservation.js
│   └── voyageactivite.js
├── seeders/
├── routes/
│   ├── clients.js
│   ├── destinations.js
│   ├── voyages.js
│   └── reservations.js
├── controllers/
├── middleware/
│   └── error.middleware.js
├── server.js
└── README.md
```

---

## ⚙️ Installation

### 1️⃣ Cloner le projet

```bash
git clone <url-du-depot>
cd voyages-api
```

---

### 2️⃣ Installer les dépendances

```bash
npm install
```

---

### 3️⃣ Configurer la base de données

Modifier le fichier :

```txt
config/config.json
```

Exemple :

```json
{
  "development": {
    "username": "root",
    "password": "",
    "database": "voyages_api_dev",
    "host": "127.0.0.1",
    "dialect": "mariadb"
  }
}
```

---

### 4️⃣ Créer la base et lancer les migrations

```bash
npx sequelize-cli db:create
npx sequelize-cli db:migrate
```

---

### 5️⃣ Insérer les données de test (seed)

```bash
npx sequelize-cli db:seed:all
```

---

### 6️⃣ Lancer le serveur

```bash
node server.js
```

Serveur accessible sur :

```
http://localhost:3000
```

---

## 📌 Endpoints API

### 👤 Clients

| Méthode | Endpoint         | Description                     |
| ------- | ---------------- | ------------------------------- |
| POST    | /api/clients     | Créer un client                 |
| GET     | /api/clients     | Lister les clients (pagination) |
| GET     | /api/clients/:id | Client par ID                   |
| PUT     | /api/clients/:id | Modifier un client              |
| DELETE  | /api/clients/:id | Supprimer un client             |

---

### 🌍 Destinations

| Méthode | Endpoint                               | Description                                         |
| ------- | -------------------------------------- | --------------------------------------------------- |
| POST    | /api/destinations                      | Créer une destination                               |
| GET     | /api/destinations                      | Liste des destinations                              |
| GET     | /api/destinations/:id                  | Destination avec voyages, hébergements et activités |
| GET     | /api/destinations/:id/voyages          | Voyages d’une destination                           |
| GET     | /api/destinations/continent/:continent | Filtrer par continent                               |

---

### ✈️ Voyages

| Méthode | Endpoint                  | Description                          |
| ------- | ------------------------- | ------------------------------------ |
| POST    | /api/voyages              | Créer un voyage                      |
| GET     | /api/voyages              | Liste avec filtres                   |
| GET     | /api/voyages/:id          | Voyage avec destination et activités |
| POST    | /api/voyages/:id/reserver | Réserver un voyage                   |
| GET     | /api/voyages/prochains    | Voyages dans les 30 prochains jours  |

---

### 🧾 Réservations

| Méthode | Endpoint                           | Description              |
| ------- | ---------------------------------- | ------------------------ |
| POST    | /api/reservations                  | Créer une réservation    |
| GET     | /api/reservations/client/:clientId | Réservations d’un client |
| GET     | /api/reservations/voyage/:voyageId | Réservations d’un voyage |
| PUT     | /api/reservations/:id/annuler      | Annuler une réservation  |

---

## 🧪 Tests

Une **collection Postman** est fournie pour tester tous les endpoints :

```
Voyages_API.postman_collection.json
```

---

## ⭐ Fonctionnalités avancées

* Relations 1:N et N:M
* Tables de jonction avec attributs métier
* Validation des données Sequelize
* Pagination
* Middleware d’erreurs centralisé
* Transactions Sequelize pour les réservations
* Gestion automatique des places disponibles

---

## 🏁 Conclusion

Cette API respecte l’intégralité du cahier des charges et implémente des bonnes pratiques professionnelles en matière de :

* structuration
* sécurité des données
* logique métier
* lisibilité du code

