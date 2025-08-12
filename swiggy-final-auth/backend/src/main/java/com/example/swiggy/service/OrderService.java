package com.example.swiggy.service;

import com.example.swiggy.model.Orders;
import com.example.swiggy.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {
    private final OrderRepository repo;
    public OrderService(OrderRepository repo) { this.repo = repo; }
    public Orders save(Orders o) { return repo.save(o); }
    public List<Orders> byUser(String username) { return repo.findByUsername(username); }
    public List<Orders> all() { return repo.findAll(); }
}
