package com.example.authbackend.service;

import com.example.authbackend.model.Worker;
import com.example.authbackend.repository.WorkerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WorkerService {
    private final WorkerRepository workerRepository;

    public WorkerService(WorkerRepository workerRepository) {
        this.workerRepository = workerRepository;
    }

    // ✅ Get all workers
    public List<Worker> getAllWorkers() {
        return workerRepository.findAll();
    }

    // ✅ Get worker by ID (throws exception if not found)
    public Worker getWorkerById(Long id) {
        return workerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Worker not found with id: " + id));
    }

    // ✅ Add new worker
    public Worker addWorker(Worker worker) {
        return workerRepository.save(worker);
    }

    // ✅ Update existing worker
    public Worker updateWorker(Long id, Worker worker) {
        // Ensure the worker exists before updating
        Worker existingWorker = getWorkerById(id);
        existingWorker.setName(worker.getName());
        existingWorker.setSkill(worker.getSkill());
        existingWorker.setPhone(worker.getPhone());
        return workerRepository.save(existingWorker);
    }

    // ✅ Delete worker
    public void deleteWorker(Long id) {
        if (!workerRepository.existsById(id)) {
            throw new RuntimeException("Worker not found with id: " + id);
        }
        workerRepository.deleteById(id);
    }
}
