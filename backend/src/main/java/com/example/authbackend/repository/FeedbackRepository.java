package com.example.authbackend.repository;

import com.example.authbackend.model.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByWorkerId(Long workerId);
}
