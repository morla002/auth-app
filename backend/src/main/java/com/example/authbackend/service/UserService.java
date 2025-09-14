package com.example.authbackend.service;

import com.example.authbackend.dto.LoginRequest;
import com.example.authbackend.dto.RegisterRequest;
import com.example.authbackend.dto.AuthResponse;
import com.example.authbackend.model.User;
import com.example.authbackend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Register method
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return new AuthResponse("User already exists");
        }

        User user = new User(request.getName(), request.getEmail(), request.getPassword());
        userRepository.save(user);

        return new AuthResponse("Registration successful");
    }

    // Login method
    public AuthResponse login(LoginRequest request) {
        Optional<User> user = userRepository.findByEmail(request.getEmail());

        if (user.isPresent()) {
            if (user.get().getPassword().equals(request.getPassword())) {
                return new AuthResponse("Login successful");
            } else {
                return new AuthResponse("Invalid password");
            }
        } else {
            return new AuthResponse("User not found");
        }
    }
}
