# 🚀 AI-Based Legacy Code Modernization & Documentation System

An end-to-end **AI-powered system** designed to analyze, understand, and document legacy **COBOL/JCL code** using modern techniques like **RAG (Retrieval-Augmented Generation)** and **Large Language Models (LLMs)**.

---

## 📌 Project Overview

Legacy systems written in COBOL are still widely used in industries like banking and insurance, but they suffer from:
- Lack of documentation
- High dependency on domain experts
- Difficult maintenance and modernization

This project solves these challenges by:
- Automatically parsing legacy code
- Generating semantic embeddings
- Enabling natural language queries
- Producing comprehensive documentation

---

## 🎯 Objectives

- Extract **code structure, logic, and dependencies**
- Generate **AI-based documentation**
- Enable **semantic search over code**
- Reduce reliance on **mainframe experts**
- Support **legacy system modernization**

---

## 🧠 Key Features

- 📂 **File Upload** – Supports COBOL (.cbl, .cob), JCL, and text files  
- 🧩 **Code Parsing** – Extract divisions, sections, paragraphs  
- 🤖 **AI Summarization** – LLM-based code explanation  
- 🔍 **Semantic Search** – Query code using natural language  
- 💬 **Interactive Chat** – Ask questions about codebase  
- 🌐 **Dependency Visualization** – Graph-based relationships  
- 📄 **PDF Export** – Generate structured documentation  

---

## 🔄 RAG Pipeline Flow

1. **File Upload**
2. **Code Parsing**
3. **Chunking**
4. **Embedding Generation**
5. **Vector Storage (FAISS)**
6. **Query-based Retrieval**
7. **LLM Processing**
8. **Output Generation**

---

## 🛠️ Tech Stack

### 🔙 Backend
- **Framework:** FastAPI, Uvicorn  
- **LLM:** Groq API (openai/gpt-oss-120b)  
- **Embeddings:** Sentence-Transformers  
- **Vector DB:** FAISS  
- **NLP Frameworks:** LangChain, HuggingFace Transformers  
- **Deep Learning:** PyTorch  
- **Parsing:** Custom Regex-based COBOL Parser  
- **PDF Generation:** ReportLab  
- **Graph Analysis:** NetworkX  

### 🎨 Frontend
- **Framework:** React 19  
- **Build Tool:** Vite  
- **Styling:** Tailwind CSS  
- **Graph Visualization:** ReactFlow + Dagre  
- **Language:** JavaScript / TypeScript  

---

## 🚀 API Endpoints

| Endpoint | Method | Description |
|----------|--------|------------|
| `/api/upload` | POST | Upload COBOL file |
| `/api/ComprehensiveSummary` | POST | Generate summary & PDF |
| `/api/dependency/*` | GET/POST | Dependency analysis |
| `/healthz` | GET | Health check |

---

## ⚙️ Installation & Setup

### 🔹 Backend Setup

``bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt

uvicorn app.main:app --reload

### 🎨 Frontend
cd frontend
npm install
npm run dev
