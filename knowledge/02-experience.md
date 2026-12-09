---
title: Expérience
anchor: "#experience"
---

# Expérience professionnelle d'Emna

## PiQBIT — Projet de fin d'études (mars 2026 – août 2026)
Rôle : ingénieure full-stack & IA, en projet de fin d'études (PFE) de 6 mois.
Projet : PIQBIT, une plateforme de recrutement (ATS, Applicant Tracking System) augmentée par l'IA, qui numérise tout le processus de recrutement : publication d'offres, candidature, test technique chronométré, entretiens, décision, négociation salariale et signature électronique du contrat.
- Conception d'un ATS complet avec un espace candidat (offres, candidature avec CV, suivi, profil) et un back-office RH / Admin (offres, candidatures, tableau de bord, entretiens, rapports, carrière, budget par département).
- 8 agents IA intégrés : extraction d'offres, scoring sémantique et classement des CV, aide à la décision, reporting. Résultat : temps de tri des candidatures réduit de 95 %.
- Résultats chiffrés : temps de tri réduit de 95 % ; détection de CV avec F1 0,94 (exactitude 97,2 %) ; prédiction salariale avec R² 0,89 et MAE d'environ 402 TND ; 750 tests backend automatisés.
- Négociation salariale automatisée en temps réel via WebSocket, et génération automatique des contrats PDF.
- Planification des entretiens synchronisée avec Google Calendar (entretiens Google Meet).
- Sécurité : contrôle d'accès RBAC, JWT (access + refresh), bcrypt, 2FA TOTP et connexion Google OAuth.
- Industrialisation : 750 tests backend automatisés, CI GitHub Actions avec Semgrep, Gitleaks et Lighthouse, déploiement Docker avec images publiées sur GHCR.
Technologies : FastAPI (Python), Angular 19, PostgreSQL avec pgvector, SQLAlchemy, Redis, WebSocket, scikit-learn, Sentence-Transformers, Ollama, Claude, Gemini, Langfuse, Docker, GitHub Actions.

## PiQBIT — Détail du volet IA
- Détection de CV : un classifieur TF-IDF + régression logistique vérifie qu'un document déposé est bien un CV (exactitude 97,2 %, F1 0,94).
- Analyse et scoring : le CV est analysé (compétences, expérience, formation, mots-clés) puis noté de façon explicable par rapport à l'offre, avec des poids configurables par offre et un classement des candidats.
- Matching sémantique : offres et CV sont encodés en vecteurs de 384 dimensions (Sentence-Transformers, modèle multilingue paraphrase-multilingual-MiniLM-L12-v2) et comparés par similarité cosinus via pgvector (index HNSW). Un profil Vue.js peut ainsi correspondre à une offre React, ce que la recherche par mots-clés exacts ratait.
- Prédiction salariale : un modèle Gradient Boosting multi-sortie, retenu parmi 8 modèles candidats, estime une fourchette de salaire (minimum, moyen, maximum) du marché IT tunisien pour plus de 45 métiers, avec un score de confiance (MAE ≈ 402 TND, R² ≈ 0,89, contre une erreur de 1 494 TND pour une simple moyenne).
- Routage LLM respectueux des données personnelles : les données sensibles restent sur un modèle local (Ollama) ; Claude et Gemini ne sont utilisés que pour les données non sensibles. Observabilité des appels LLM avec Langfuse.
- Chaque composant IA dispose d'un repli déterministe : la plateforme fonctionne même sans service externe.
- Principe directeur : l'IA propose, l'humain décide.

## Les Rangs — Développeuse full-stack freelance (juillet 2026 – novembre 2026)
Rôle : développeuse full-stack en freelance (mission d'environ 6 mois selon le portfolio).
Projet : Les Rangs, une plateforme de recrutement dédiée aux métiers de l'hôtellerie-restauration (CHR : cafés, hôtels, restaurants), développée de bout en bout, de la conception à la mise en production. Elle est en ligne sur https://lesrangs.com.
- Plateforme multi-espaces : candidats, établissements, agence et super-admin, avec tableaux de bord et suivi des candidatures.
- Analyse automatique des CV PDF/DOCX et import Excel de candidats et d'établissements.
- Entretiens vidéo intégrés (LiveKit SFU, avec repli WebRTC pair-à-pair), messagerie et notifications en temps réel (Socket.IO), agenda synchronisé avec Google Calendar.
- Missions ponctuelles, forfaits d'abonnement premium avec accès au vivier de talents.
- Géolocalisation des établissements avec calcul des temps de trajet et arrêts de transport proches (Leaflet, Nominatim, OSRM, Overpass).
- Sécurisation de l'API : JWT, bcrypt, Helmet, rate limiting ; connexion Google OAuth.
- Déploiement continu via GitHub Actions.
Technologies : React 18, Vite, Tailwind CSS, Node.js / Express, MySQL, Socket.IO, LiveKit, WebRTC, Cloudinary, Leaflet, GitHub Actions.

## Dashy (AnalyseDashAI) — Plateforme d'analyse de données par IA (novembre 2025 – mars 2026)
Rôle : développeuse full-stack & IA. Sur son CV, Dashy figure comme projet personnel ; le portfolio le présente dans la section Expérience (environ 3 mois de développement).
Projet : une plateforme qui analyse automatiquement des fichiers CSV, Excel et JSON (profilage, nettoyage) et génère des dashboards interactifs, des KPIs, des rapports PDF et des prévisions.
- Orchestration de plus de 20 agents IA spécialisés (le portfolio en compte 23) : statistiques avancées, prévisions, détection de contexte, insights, visualisations, chatbot conversationnel sur les données et rapports PDF.
- Architecture hybride Cloud (Gemini / OpenAI) ou On-Premise avec LLM local via Ollama, pour garder les données confidentielles ; adaptateurs LLM interchangeables (Ollama, Azure OpenAI, API REST générique).
- Moteur RAG multi-fournisseurs avec bases vectorielles interchangeables (ChromaDB, Qdrant, Pinecone).
- Analyses complètes en moins de 2 minutes.
Technologies : Python, Flask, Angular 17, PostgreSQL, Pandas, NumPy, SciPy, scikit-learn, Statsmodels, Plotly, ChromaDB, Ollama, Gemini, Docker.

## Smart IT Partner — Stage de développeuse full-stack (juillet 2025 – août 2025)
Projet : une plateforme de gestion commerciale.
- Implémentation des modules de factures, bons de commande, bons de livraison et bons d'entrée (BC, BL, BE).
- Développement des services REST de gestion des achats, des ventes et des livraisons, avec notifications e-mail et in-app.
- Sécurisation de la plateforme avec Spring Security et JWT.
- Le portfolio mentionne aussi un module IA de recommandation d'achats et une architecture microservices développés dans ce cadre.
Technologies : Spring Boot, Angular, PostgreSQL, Docker, API REST.

## ESPRIT — Stage de développeuse (juillet 2024 – août 2024)
Projet : un système de détection d'anomalies assisté par l'IA.
- Conception d'un système de détection d'anomalies intégrant l'API OpenAI.
- Développement d'un pipeline de traitement de données et d'analyse statistique assistée par l'IA.
Technologies : React, Spring Boot, PostgreSQL, API OpenAI.
