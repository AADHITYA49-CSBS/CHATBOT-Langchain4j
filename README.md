# AI Chatbot Project

A full-stack AI chatbot application built with **Spring Boot** (Backend) and **Angular** (Frontend), integrated with **LangChain4j** for AI capabilities.

---

## 📁 Project Structure

```text
AiChatbot/
├── backend/                     # Separate Spring Boot backend folder
│   ├── src/
│   │   └── main/
│   │       ├── java/com/aadhitya/aichatbot/
│   │       │   ├── controller/
│   │       │   │   └── AiSupportController.java
│   │       │   └── service/
│   │       │       └── JavaTechieAIAgent.java
│   │       └── resources/
│   │           └── application.yaml
│   └── pom.xml
├── frontend/                    # Angular 18 Chat Interface
│   └── langchain4j-chatbot/
│       ├── src/
│       │   └── app/
│       │       ├── components/
│       │       │   └── chat.component.*
│       │       └── services/
│       │           └── chat.service.ts
│       ├── package.json
│       └── angular.json
└── src/main/java/               # Original Spring Boot sources
    └── com/aadhitya/aichatbot/
        ├── controller/
        │   └── AiSupportController.java
        └── service/
            └── JavaTechieAIAgent.java
```

---

## ✅ What Was Fixed / Done

### Backend Fixes
* **`AiSupportController.java`:** Fixed syntax error on line 20 (`() -> {}`) that caused a compilation failure.
* **`JavaTechieAIAgent.java`:** Kept the `@AiService` annotation minimal to avoid Spring annotation parsing failures.
* **`application.yaml`:** Configured `server.port: 8080`.
* **Compilation & Tests:** Verified `mvn compile` passes successfully and `mvn test` passes (1 test case).

### Frontend Creation
* Created an **Angular 18** project in `frontend/langchain4j-chatbot/`.
* Built a **Chat component** with a professional UI (sent/received message bubbles).
* Created a **Chat service** connecting to the backend API (`/api/ai-support?message=`).
* Configured `FormsModule` for text input handling.
* **Build & Serve:** `npm run build` produces a 159.89 kB bundle, and `npm run start` runs on port `4200`.

### Integration
* **Flow:** Frontend (port `4200`) → Backend (port `8080`) → AI response via LangChain4j.
* Angular `ChatService` sends `GET` requests to `http://localhost:8080/api/ai-support?message=USER_MESSAGE`.
* Backend processes the request via `JavaTechieAIAgent.chat(message)` and returns the AI response.

---

## 🛠️ Technologies Used

### Backend
* **Spring Boot 3.2+** (`v3.1.0`-or-later based on `pom.xml`)
* **LangChain4j `1.21.0-beta31`** (AI service integration)
* **OpenAI GPT-4o-mini** (configured in `application.yaml`)
* **Maven 4.1.0** build system
* **REST Controller** with `@GetMapping` and `@RequestParam`

### Frontend
* **Angular 18** (standalone components)
* **HttpClient** for REST API calls
* **FormsModule** for reactive text input
* **SCSS** styling with professional chat bubble design
* **npm** package manager

---

## 🚀 How It Helps Developers

* Provides a practical learning example of **Spring Boot + LangChain4j** integration.
* Demonstrates an **Angular** frontend pattern for AI chat applications.
* Uses a separated backend folder structure for clearer project organization.
* Implements a minimal `@AiService` annotation pattern to avoid common errors.
* Showcases a complete full-stack integration example (`Frontend ↔ Backend ↔ AI`).

