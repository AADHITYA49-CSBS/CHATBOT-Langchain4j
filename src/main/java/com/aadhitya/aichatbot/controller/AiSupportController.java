package com.aadhitya.aichatbot.controller;

import com.aadhitya.aichatbot.service.JavaTechieAIAgent;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/ai-spport")
@CrossOrigin(origins = "*")
public class AiSupportController {

    private final JavaTechieAIAgent agent;

    public AiSupportController(JavaTechieAIAgent agent) {
        this.agent = agent;
    }

    @GetMapping
    public ResponseEntity<String> chat(@RequestParam String message) {
        if (message == null || message.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Message must not be empty");
        }
        try {
            return ResponseEntity.ok(agent.chat(message));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body("AI service error: " + ex.getMessage());
        }
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> chatPost(@RequestParam String message) {
        if (message == null || message.trim().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Message must not be empty"));
        }
        try {
            String reply = agent.chat(message);
            return ResponseEntity.ok(Map.of("response", reply));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of("error", "AI service error: " + ex.getMessage()));
        }
    }
}
