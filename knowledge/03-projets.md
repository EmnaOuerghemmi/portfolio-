---
title: Projets
anchor: "#projects"
---

# Projets d'Emna

## Vue d'ensemble des projets
Le portfolio met en avant trois réalisations principales : PIQBIT (projet de fin d'études, plateforme de recrutement augmentée par l'IA), Les Rangs (plateforme de recrutement CHR en production, réalisée en freelance) et Dashy / AnalyseDashAI (analyse de données par plus de 20 agents IA). Ces trois projets sont détaillés dans la partie Expérience. Les autres projets : Smart Notes AI, un assistant intelligent (chatbot RAG multimodal), un système de triage hospitalier intelligent, une plateforme e-commerce / de gestion commerciale, une plateforme Smart City en microservices et une application web Laravel. Plus de 7 projets intègrent de l'IA.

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
