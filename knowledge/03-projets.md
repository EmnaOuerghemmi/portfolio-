---
title: Projets
anchor: "#projects"
---

# Projets d'Emna

## Vue d'ensemble des projets
Le portfolio met en avant cinq réalisations principales : PIQBIT (projet de fin d'études, plateforme de recrutement augmentée par l'IA), Les Rangs (plateforme de recrutement CHR en production, réalisée en freelance), Velox (application mobile de livraison et de taxi en production à Bizerte, avec le service Velox Taxi créé par Emna), DaliStore (site e-commerce de montres et accessoires) et Dashy / AnalyseDashAI (analyse de données par plus de 20 agents IA). PIQBIT, Les Rangs et Dashy sont détaillés dans la partie Expérience. Les autres projets : Smart Notes AI, un assistant intelligent (chatbot RAG multimodal), un système de triage hospitalier intelligent, une plateforme e-commerce / de gestion commerciale, une plateforme Smart City en microservices et une application web Laravel. Plus de 7 projets intègrent de l'IA.

## Velox — Super-app de livraison et module Velox Taxi (depuis novembre 2026)
Projet d'équipe, en production. Velox est une application mobile Flutter (Android et iOS, avec une version web) à Bizerte : restaurants, courses, factures, pressing, colis et marché frais. Emna a travaillé avec l'équipe Velox, qui a développé la partie livraison, et y a ajouté son propre service : Velox Taxi, le transport de personnes, de l'application client et chauffeur jusqu'au dashboard. Elle a aussi ajouté la mise à jour obligatoire de l'application et les messages hors connexion.
- Velox Taxi côté client : commande immédiate ou programmée, prix fixe calculé par le serveur, suivi du chauffeur sur la carte, historique, notation et bouton SOS.
- Velox Taxi côté chauffeur : inscription, validation des documents, propositions automatiques de courses, courses enchaînées, gains et portefeuille.
- Attribution automatique au chauffeur libre le plus proche, avec élargissement du rayon de recherche.
- Dashboard d'administration (back-office) de Velox Taxi, utilisable sur le web et sur mobile : courses, carte en temps réel, chauffeurs, clients, paiements, tarification, promotions et réclamations, avec quatre rôles d'administration.
- Sécurité : règles métier côté serveur, Row Level Security PostgreSQL et fonctions Edge.
État : Velox et le service Velox Taxi sont en production. Site : https://veloxlivraison.com ; application Velox Livraison sur Google Play (https://play.google.com/store/apps/details?id=com.velox.livraison) et sur l'App Store (https://apps.apple.com/tn/app/velox-livraison/id6796027152).
Technologies : Flutter, Dart, Supabase, PostgreSQL, Google Maps, Firebase Cloud Messaging. Le code n'est pas public.

## DaliStore — Site e-commerce de montres et accessoires (décembre 2026)
Boutique en ligne pour la Tunisie, aussi appelée CousinStore ou DaliMontre, réalisée seule par Emna de bout en bout : cahier des charges, architecture, développement, tests et mise en ligne. Elle vend des montres, bijoux, lunettes et accessoires de maroquinerie pour femme et homme.
- Boutique : catalogue avec filtres et variantes, recherche, panier, commande avec ou sans compte, paiement à la livraison, suivi de commande, favoris, avis et espace communauté.
- Back-office : tableau de bord, produits, stock, commandes, clients, avis, modération et paramètres.
- Fiabilité : prix recalculés par l'API, stock retiré dans une transaction, pas de double commande en cas de double clic.
- Sécurité : Argon2id, JWT avec renouvellement dans des cookies HttpOnly, limitation de débit.
- Tests unitaires et d'intégration (Jest) et parcours de bout en bout (Playwright).
État : en ligne en version de démonstration sur https://dali-montre.vercel.app
Technologies : Next.js, React, TypeScript, Tailwind CSS, Zustand, NestJS, Prisma, PostgreSQL (Neon), Cloudinary, Docker.
Code : github.com/EmnaOuerghemmi/DaliMontre

## Smart Notes AI — Reconnaissance multimodale de notes (mai 2026)
Projet personnel.
- Pipeline multi-agents en 5 étapes avec Pydantic AI : détection du type de note, extraction, enrichissement, catégorisation et export Markdown / Obsidian.
- OCR avec AWS Textract (formulaires, tableaux), repli sur Tesseract et prétraitement OpenCV ; modèle vision-langage (VLM) pour les images.
- Enrichissement des notes par RAG (Wikipedia multilingue, MCP) et exposition du système via une API FastAPI.
Technologies : Python, Pydantic AI, AWS Textract, Tesseract, OpenCV, FastAPI, MCP (Model Context Protocol).

## Assistant intelligent — Chatbot RAG multimodal (octobre 2025)
Projet académique.
- Chatbot multimodal fondé sur une architecture RAG (Retrieval-Augmented Generation) : embedding, recherche, re-ranking, génération.
- Transcription audio en texte en temps réel avec Whisper.
- Analyse des émotions et détection de la tonalité par NLP.
Technologies : Python, Django, PostgreSQL, FAISS / ChromaDB, Whisper, LLM.
Code : github.com/walaammar/journal-personnel-ai

## Triage hospitalier intelligent (février 2025 – mai 2025)
Projet académique full-stack.
- Modèle scikit-learn de prédiction admission / sortie avec score de confiance, entraîné sur plus de 50 critères cliniques et robuste aux données manquantes.
- Triage automatisé sur 4 niveaux et synchronisation en temps réel des alertes, files d'attente et affectations (Socket.IO). Résultat : temps d'attente réduit de 40 %.
- Dashboard médical : dossiers patients, authentification JWT / OAuth, géolocalisation des ambulances (Leaflet), envoi de SMS (Twilio), OCR de documents médicaux (Tesseract).
Technologies : Express.js, React / Vite, MongoDB, Socket.IO, Flask, scikit-learn, Pandas / NumPy, Twilio, Docker.
Code : github.com/oumaimagaidi/PIFullStack-EmergencyDepartment

## Plateforme e-commerce / gestion commerciale
Réalisée pendant le stage chez Smart IT Partner (été 2025) : modules métier (factures, commandes, livraisons), backend en services REST, notifications automatisées et module IA de recommandation d'achats.
Technologies : Spring Boot, Angular, PostgreSQL, Docker, API REST.
Code : github.com/EmnaOuerghemmi/magasin_pi-ce_echange

## Smart City — Gestion urbaine
Plateforme de gestion urbaine intelligente (infrastructures, services publics, données citoyennes) avec une architecture microservices Spring Boot et une interface Angular.
Technologies : Spring Boot, Angular, microservices, Docker, PostgreSQL.
Code : github.com/MicrroServiceProject/MicroProject

## Application web Laravel
Application web complète en architecture MVC avec authentification, gestion des rôles et permissions et interface Blade.
Technologies : Laravel, PHP, MySQL, Blade, Bootstrap.
Code : github.com/EmnaOuerghemmi/LaravelProject

## Ce portfolio et son assistant IA
Le portfolio est développé avec React, TypeScript, Vite et Tailwind CSS, avec un design « carnet d'ingénieure » dessiné à la main. L'assistant qui répond aux questions des visiteurs est lui-même un système RAG : les informations du CV et du portfolio sont découpées en passages, indexées par embeddings Gemini et par recherche lexicale (BM25), puis les passages les plus pertinents sont fournis au modèle Gemini qui rédige la réponse. Il est servi par une fonction serverless Vercel qui garde la clé API secrète.
