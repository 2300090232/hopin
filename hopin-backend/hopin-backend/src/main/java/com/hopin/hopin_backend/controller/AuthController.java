package com.hopin.hopin_backend.controller;

import com.hopin.hopin_backend.dto.UserResponse;
import com.hopin.hopin_backend.model.User;
import com.hopin.hopin_backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;        // 👈 IMPORTANT
import java.util.Optional;   // 👈 IMPORTANT

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody Map<String, Object> body) {

        String name = (String) body.get("name");
        String email = (String) body.get("email");
        String password = (String) body.get("password");

        if (name == null || name.isBlank()
                || email == null || email.isBlank()
                || password == null || password.isBlank()) {
            return ResponseEntity
                    .badRequest()
                    .body("Name, email and password are required");
        }

        Optional<User> existing = userRepository.findByEmail(email);
        if (existing.isPresent()) {
            return ResponseEntity.status(409).body("Email already registered");
        }

        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPasswordHash(password);  // plain text for now

        User saved = userRepository.save(user);

        return ResponseEntity.status(201).body(new UserResponse(saved));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, Object> body) {

        String email = (String) body.get("email");
        String password = (String) body.get("password");

        if (email == null || email.isBlank()
                || password == null || password.isBlank()) {
            return ResponseEntity
                    .badRequest()
                    .body("Email and password are required");
        }

        Optional<User> existing = userRepository.findByEmail(email);
        if (existing.isEmpty()) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        User user = existing.get();

        if (!user.getPasswordHash().equals(password)) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        return ResponseEntity.ok(new UserResponse(user));
    }
}
