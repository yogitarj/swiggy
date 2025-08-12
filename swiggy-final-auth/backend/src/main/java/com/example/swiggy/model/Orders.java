package com.example.swiggy.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
""""Simplified Order entity storing items as JSON-like string for scaffold purposes.""""
public class Orders {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;
    @Lob
    private String itemsJson;
    private double total;
    private String address;
    private String status = "PLACED";
    private LocalDateTime createdAt = LocalDateTime.now();

    public Orders() {}
    public Orders(String username, String itemsJson, double total, String address) {
        this.username = username; this.itemsJson = itemsJson; this.total = total; this.address = address;
    }

    // getters/setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getItemsJson() { return itemsJson; }
    public void setItemsJson(String itemsJson) { this.itemsJson = itemsJson; }
    public double getTotal() { return total; }
    public void setTotal(double total) { this.total = total; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
