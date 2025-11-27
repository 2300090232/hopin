package com.hopin.hopin_backend.repository;

import com.hopin.hopin_backend.model.Ride;
import com.hopin.hopin_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RideRepository extends JpaRepository<Ride, Long> {
    List<Ride> findByUserOrderByCreatedAtDesc(User user);
}
