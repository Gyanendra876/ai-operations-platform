AI Operations Platform
Overview

AI Operations Platform is a full-stack project that integrates multiple AI-driven tools to enhance document handling, knowledge retrieval, and workflow automation. The platform consists of:

Retrieval-Augmented Knowledge Assistant (RAG Assistant)

Build a document or knowledge assistant using embeddings/vector search.

Includes response reliability considerations like hallucination mitigation and guardrails.

Designed to process PDFs, split them into embeddings, and answer questions based on uploaded content.

AI Workflow Automation

Automate realistic workflows such as support ticket classification, document processing, or operational tasks.

Integrates with free-tier APIs such as Gemini for AI integrations and Pinecone for vector database storage.

Provides practical AI-driven solutions to operational challenges.

AI Agent System

Multi-turn AI agent that can execute tasks, provide recommendations, and use tool integrations.

Supports interactive queries with context retention.

Features

Upload and process PDFs to build a knowledge base.

Ask questions related to uploaded documents and receive context-aware answers.

Automate workflows for operational efficiency.

Run a local AI agent to interact with tasks, tools, or general queries.

Tech Stack

Frontend

React (Vite)

Tailwind CSS / inline styles

React Router for navigation

Axios for API calls

Backend

Node.js & Express

Multer for file uploads

PDF parsing using pdf-parse

Vector embeddings using @xenova/transformers

REST API architecture

Database & Services

Pinecone (free-tier) for vector database storage

Gemini (free-tier) for AI services

Folder Structure
AI-OPERATIONS-PLATFORM/
├─ backend/
│  ├─ config/                  # Configuration files
│  ├─ controllers/             # Business logic for RAG, Agent, Workflow
│  │  ├─ agentController.js
│  │  ├─ ragController.js
│  │  ├─ uploadController.js
│  │  └─ workflowController.js
│  ├─ models/                  # Database models (if any)
│  ├─ routes/                  # API routes
│  │  ├─ agentRoutes.js
│  │  ├─ ragRoutes.js
│  │  ├─ uploadRoutes.js
│  │  └─ workflowRoutes.js
│  ├─ services/                # AI & utility services
│  ├─ uploads/                 # Uploaded PDFs
│  ├─ .env                     # Environment variables (gitignored)
│  ├─ package.json
│  └─ server.js
│
├─ frontend/
│  ├─ public/                  # Static assets
│  ├─ src/
│  │  ├─ components/           # Navbar, cards, etc.
│  │  ├─ pages/                # React pages
│  │  │  ├─ AgentPage.jsx
│  │  │  ├─ ChatPage.jsx
│  │  │  ├─ HomePage.jsx
│  │  │  └─ UploadPage.jsx
│  │  └─ App.jsx
│  ├─ package.json
│  └─ vite.config.js
│
├─ .gitignore
└─ README.md

Installation
Backend
cd backend
npm install
cp .env.example .env  # Create your environment file
node server.js
# or with nodemon
npx nodemon server.js

Frontend
cd frontend
npm install
npm run dev
