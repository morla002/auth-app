package com.example.authbackend.controller;

import com.example.authbackend.model.Feedback;
import com.example.authbackend.service.FeedbackService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/workers")
@CrossOrigin(origins = "http://localhost:3000")
public class FeedbackController {
    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    // ➤ Add feedback for a worker
    @PostMapping("/{id}/feedback")
    public Feedback addFeedback(@PathVariable Long id, @RequestBody Map<String, String> request) {
        return feedbackService.addFeedback(id, request.get("feedback"));
    }

    // ➤ Get all feedbacks for a worker
    @GetMapping("/{id}/feedbacks")
    public List<Feedback> getFeedbacksByWorker(@PathVariable Long id) {
        return feedbackService.getFeedbacksByWorker(id);
    }
}
