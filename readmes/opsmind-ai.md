# OpsMind AI — Enterprise SOP Assistant (RAG)

> An AI-powered Standard Operating Procedure (SOP) assistant using Retrieval-Augmented Generation (RAG) architecture for intelligent document search, semantic retrieval, and contextual question answering.

---

## Project Overview

Locating specific policies or operational steps inside lengthy Standard Operating Procedure (SOP) documents is slow and error-prone. **OpsMind AI** solves this by parsing uploaded organizational PDFs, retrieving relevant document chunks, and combining semantic search with OpenAI API integration so users receive clear, grounded answers.

---

## Core Features

- **Document Library & PDF Parsing:** Upload, store, and index SOP documents using Multer and `pdf-parse`.
- **Contextual RAG Question Answering:** Retrieves relevant document sections to keep answers grounded in uploaded SOPs.
- **Secure Backend API:** Built with Express, MongoDB (Mongoose), JWT authentication, and bcrypt password hashing.
- **Modern Web Interface:** Responsive React.js + Vite frontend designed for quick document lookup.

---

## Verified Tech Stack

- **Frontend:** React.js (Vite), React Router, Axios
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, Multer, `pdf-parse`
- **AI Integration:** OpenAI API, Retrieval-Augmented Generation (RAG), Natural NLP

---

## Source Code

Explore the frontend repository on GitHub:
[https://github.com/Dhanush-kumar-m/OPSMIND-FRONTEND](https://github.com/Dhanush-kumar-m/OPSMIND-FRONTEND)
