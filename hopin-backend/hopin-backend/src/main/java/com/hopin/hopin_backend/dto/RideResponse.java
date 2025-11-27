package com.hopin.hopin_backend.dto;

import com.hopin.hopin_backend.model.Ride;

import java.time.Instant;

public class RideResponse {

    private Long id;
    private String origin;
    private String destination;
    private Instant pickupTime;
    private Double estFare;
    private Integer etaMinutes;
    private Instant createdAt;

    public RideResponse() {}

    public RideResponse(Ride ride) {
        this.id = ride.getId();
        this.origin = ride.getOrigin();
        this.destination = ride.getDestination();
        this.pickupTime = ride.getPickupTime();
        this.estFare = ride.getEstFare();
        this.etaMinutes = ride.getEtaMinutes();
        this.createdAt = ride.getCreatedAt();
    }

    // getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getOrigin() { return origin; }
    public void setOrigin(String origin) { this.origin = origin; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public Instant getPickupTime() { return pickupTime; }
    public void setPickupTime(Instant pickupTime) { this.pickupTime = pickupTime; }

    public Double getEstFare() { return estFare; }
    public void setEstFare(Double estFare) { this.estFare = estFare; }

    public Integer getEtaMinutes() { return etaMinutes; }
    public void setEtaMinutes(Integer etaMinutes) { this.etaMinutes = etaMinutes; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
