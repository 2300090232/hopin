package com.hopin.hopin_backend.dto;

public class RideRequest {

    private Long userId;
    private String from;
    private String to;
    private Double estFare;
    private Integer eta;

    // getters & setters
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getFrom() { return from; }
    public void setFrom(String from) { this.from = from; }

    public String getTo() { return to; }
    public void setTo(String to) { this.to = to; }

    public Double getEstFare() { return estFare; }
    public void setEstFare(Double estFare) { this.estFare = estFare; }

    public Integer getEta() { return eta; }
    public void setEta(Integer eta) { this.eta = eta; }
}
