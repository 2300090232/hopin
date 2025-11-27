package com.hopin.hopin_backend.controller;

import com.hopin.hopin_backend.dto.RideRequest;
import com.hopin.hopin_backend.dto.RideResponse;
import com.hopin.hopin_backend.model.Ride;
import com.hopin.hopin_backend.model.User;
import com.hopin.hopin_backend.repository.RideRepository;
import com.hopin.hopin_backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/rides")
@CrossOrigin(origins = "http://localhost:5173")
public class RideController {

    private final RideRepository rideRepository;
    private final UserRepository userRepository;

    public RideController(RideRepository rideRepository, UserRepository userRepository) {
        this.rideRepository = rideRepository;
        this.userRepository = userRepository;
    }

    @PostMapping("/book")
    public ResponseEntity<?> book(@RequestBody RideRequest request) {

        if (request.getUserId() == null) {
            return ResponseEntity.badRequest().body("userId is required");
        }

        Optional<User> user = userRepository.findById(request.getUserId());
        if (user.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        Ride ride = new Ride();
        ride.setUser(user.get());
        ride.setOrigin(request.getFrom());
        ride.setDestination(request.getTo());
        ride.setPickupTime(Instant.now());
        ride.setEstFare(request.getEstFare());
        ride.setEtaMinutes(request.getEta());

        Ride saved = rideRepository.save(ride);

        return ResponseEntity.status(201).body(new RideResponse(saved));
    }

    @GetMapping("/mine/{userId}")
    public ResponseEntity<?> myRides(@PathVariable Long userId) {

        Optional<User> user = userRepository.findById(userId);
        if (user.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        List<Ride> rides = rideRepository.findByUserOrderByCreatedAtDesc(user.get());
        List<RideResponse> response = rides.stream()
                .map(RideResponse::new)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }
}
