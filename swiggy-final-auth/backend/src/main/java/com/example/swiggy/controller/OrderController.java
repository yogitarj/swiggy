package com.example.swiggy.controller;

import com.example.swiggy.model.Orders;
import com.example.swiggy.service.OrderService;
import com.example.swiggy.security.JwtUtil;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class OrderController {
    private final OrderService orderService;
    public OrderController(OrderService orderService) { this.orderService = orderService; }

    @PostMapping("/orders")
    public Object createOrder(@RequestBody Map<String, Object> body, Authentication auth) {
        String username = (auth != null) ? auth.getName() : (String) body.getOrDefault("username", "guest");
        Object items = body.get("items");
        Double total = Double.valueOf(body.getOrDefault("total", 0).toString());
        String address = (String) body.getOrDefault("address", "not provided");
        Orders o = new Orders(username, items != null ? items.toString() : "[]", total, address);
        Orders saved = orderService.save(o);
        return Map.of("orderId", saved.getId());
    }
}
