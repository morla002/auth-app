package com.example.authbackend.service;

import com.example.authbackend.model.Feedback;
import com.example.authbackend.model.Worker;
import com.example.authbackend.repository.FeedbackRepository;
import com.example.authbackend.repository.WorkerRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FeedbackService {
    private final FeedbackRepository feedbackRepository;
    private final WorkerRepository workerRepository;

    public FeedbackService(FeedbackRepository feedbackRepository, WorkerRepository workerRepository) {
        this.feedbackRepository = feedbackRepository;
        this.workerRepository = workerRepository;
    }

    public Feedback addFeedback(Long workerId, String feedbackText) {
        Worker worker = workerRepository.findById(workerId)
                .orElseThrow(() -> new RuntimeException("Worker not found"));

        Feedback feedback = new Feedback();
        feedback.setFeedback(feedbackText);
        feedback.setWorker(worker);

        return feedbackRepository.save(feedback);
    }

    public List<Feedback> getFeedbacksByWorker(Long workerId) {
        return feedbackRepository.findByWorkerId(workerId);
    }
}
