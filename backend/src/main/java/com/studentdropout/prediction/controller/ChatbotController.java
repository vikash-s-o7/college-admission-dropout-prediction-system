package com.studentdropout.prediction.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/chatbot")
@CrossOrigin(origins = "http://localhost:5173")
public class ChatbotController {

    @PostMapping
    public ResponseEntity<?> getChatbotReply(@RequestBody Map<String, String> payload) {
        String msg = payload.getOrDefault("message", "").toLowerCase();
        String reply = "I am your AI Counseling advisor. How can I help you today? Ask me about: Career Guidance, Stress Management, Time Management, or Exam Tips.";

        if (msg.contains("career") || msg.contains("placement")) {
            reply = "🎓 **Career Guidance:** Focus on building hands-on projects and solving data structure problems. If you are in IT/CS, practice web development or Python programming. Learn systems engineering if you like mechanical/electronics.";
        } else if (msg.contains("stress") || msg.contains("anxious") || msg.contains("pressure")) {
            reply = "🧘 **Stress Management:** Academic pressure is challenging, but remember that your health is priority #1. Break your learning down into 25-minute Pomodoro sessions. If you feel overwhelmed, talk to our campus counselor.";
        } else if (msg.contains("time") || msg.contains("schedule")) {
            reply = "📅 **Time Management:** Try mapping out your week. Dedicate 2 hours after classes to complete assignments and revise notes. Ensure you sleep 7-8 hours daily so your mind stays sharp.";
        } else if (msg.contains("exam") || msg.contains("test")) {
            reply = "📝 **Exam Tips:** Solve past 3 years' question papers first. Write summary notes for each chapter. Don't hesitate to ask teachers to clear your backlog doubts.";
        } else if (msg.contains("mental") || msg.contains("confidential")) {
            reply = "❤️ **Mental Health Support:** We offer absolute confidential support here. If you need someone to talk to, we can book an immediate counseling meeting for you.";
        }

        return ResponseEntity.ok(Map.of("reply", reply));
    }
}
