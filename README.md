# AI Chatbot

A full-stack Gemini chat app with an Angular frontend and Spring Boot backend using LangChain4j.

## Technology

- Frontend: Angular 18, TypeScript, and SCSS
- Backend: Java 21 and Spring Boot 4
- AI framework: LangChain4j
- AI model: Google Gemini

## Run locally

1. Copy `.env.example` to `.env` and set `GEMINI_API_KEY`.
2. Start the backend from the repository root with `mvnw.cmd spring-boot:run` (Windows) or `./mvnw spring-boot:run` (macOS/Linux).
3. In `frontend/langchain4j-chatbot`, run `npm install` and `npm start`.
4. Open `http://localhost:4200`.

## Public deployment

Create a Render Blueprint from this repository using `render.yaml`. Provide `GEMINI_API_KEY` as a secret when prompted. The Docker build packages the Angular frontend into the Spring Boot service, so both are available at one public URL.
