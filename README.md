AI Chatbot Project - README
Project Overview
A full-stack AI chatbot application built with Spring Boot (Backend) and Angular (Frontend) integrated with LangChain4j for AI capabilities.

📁 Project Structure
AiChatbot/
├── backend/                    ← Separate Spring Boot backend folder
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/aadhitya/aichatbot/
│   │   │   │   ├── controller/AiSupportController.java
│   │   │   │   └── service/JavaTechieAIAgent.java
│   │   │   └── resources/application.yaml
│   └── pom.xml
│
├── frontend/                   ← Angular 18 Chat Interface
│   ├── langchain4j-chatbot/
│   │   ├── src/app/components/chat.component.*
│   │   ├── src/app/services/chat.service.ts
│   │   ├── package.json
│   │   ├── angular.json
│   └── package.json
│
├── src/main/java/              ← Original Spring Boot sources
│   └── com/aadhitya/aichatbot/
│       ├── controller/AiSupportController.java
│       └── service/JavaTechieAIAgent.java
│
└── src/main/resources/application.yaml
✅ What Was Fixed/Done
Backend Fixes
AiSupportController.java: Fixed syntax error on line 20 () → }) that caused compilation failure
JavaTechieAIAgent.java: Kept @AiService annotation minimal to avoid Spring annotation parsing failures
application.yaml: Configured server.port: 8080
Compilation: mvn compile passes successfully
Tests: mvn test passes (1 test case)
Frontend Creation
Angular 18 project created in frontend/langchain4j-chatbot/
Chat component with professional UI (sent/received message bubbles)
Chat service connecting to backend API (/api/ai-spport?message=)
FormsModule for text input handling
Build: npm run build produces 159.89 kB bundle
Serve: npm run start runs on port 4200
Integration
Frontend (port 4200) → Backend (port 8080) → AI response via LangChain4j
Angular ChatService sends GET http://localhost:8080/api/ai-spport?message=USER_MESSAGE
Backend processes via JavaTechieAIAgent.chat(message) and returns AI response
🛠️ Technologies Used
Backend
Spring Boot 3.2+ (v3.1.0-or-later based on pom.xml)
LangChain4j 1.21.0-beta31 (AI service integration)
OpenAI GPT-4o-mini (configured in application.yaml)
Maven 4.1.0 build system
REST Controller with @GetMapping and @RequestParam
Frontend
Angular 18 (standalone components)
HttpClient for REST API calls
FormsModule for reactive text input
SCSS styling with professional chat bubble design
npm package manager
🚀 How It Helps
For Developers
Learning example of Spring Boot + LangChain4j integration
Angular frontend pattern for AI chat applications
Separate backend folder structure for clearer project organization
Minimal @AiService annotation pattern to avoid common errors
Full-stack integration example (Frontend ↔ Backend ↔ AI)
