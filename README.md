# Dj Assistant

A simple Angular chat interface backed by Spring Boot, LangChain4j, and Gemini.

## Run locally

1. Copy `.env.example` to `.env` and add your Gemini API key.
2. Start the backend from the project root with `./mvnw spring-boot:run` (Windows: `mvnw.cmd spring-boot:run`).
3. Start the frontend from `frontend/langchain4j-chatbot` with `npm install` and `npm start`.
4. Open `http://localhost:4200`.

## Deploy

Deploy this repository as a Render Blueprint using `render.yaml`, then provide `GEMINI_API_KEY` when prompted. The Blueprint builds the Angular frontend into the Spring Boot service and serves the complete app from one public URL.
