# BiblioApp — Gestion de Bibliothèque

Yasmine Habbak — M1 MIAGE — MAI 2026

## Description

BiblioApp est une application Angular permettant de gérer une bibliothèque.

L’utilisateur peut :
- afficher les livres
- rechercher un livre
- filtrer les livres
- trier les livres
- ajouter un livre
- modifier un livre
- supprimer un livre
- consulter les détails d’un livre

Les données sont gérées avec json-server.

---

## Prérequis

Installer :

- Node.js
- Angular CLI
- json-server

Commandes :

bash
npm install -g @angular/cli
npm install -g json-server
Installation
npm install
Lancer le projet
Terminal 1
json-server --watch db.json --port 3000
Terminal 2
ng serve 

Ouvrir :
http://localhost:4200

## Fonctionnalités réalisées
Liste des livres
Détail d’un livre
Ajout d’un livre
Modification d’un livre
Suppression d’un livre
Recherche par titre ou auteur
Validation des formulaires
Navbar dynamique


## Bonus réalisés
Pagination
Tri A → Z / Z → A
Tri par année
Filtre de disponibilité : boutons radio "Tous / Disponibles / Indisponibles
Messages de confirmation
Bannière de succès
Authentification simulée
Pipe personnalisé
Auth Guard
Sécurisation des routes avec un Guard
Communication entre composants (@Input / @Output) 
