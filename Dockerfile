FROM node:22-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/langchain4j-chatbot/package*.json ./
RUN npm ci
COPY frontend/langchain4j-chatbot/ ./
RUN npm run build -- --configuration production

FROM maven:3.9.9-eclipse-temurin-21 AS backend-build
WORKDIR /app
COPY pom.xml .
COPY .mvn/ .mvn/
COPY mvnw .
RUN chmod +x mvnw
COPY src/ src/
COPY --from=frontend-build /app/frontend/dist/langchain4j-frontend/browser/ src/main/resources/static/
RUN ./mvnw -B -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=backend-build /app/target/AiChatbot-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 10000
ENTRYPOINT ["java", "-jar", "app.jar"]
