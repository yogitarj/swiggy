package com.example.swiggy.controller;

import com.example.swiggy.model.Orders;
import com.example.swiggy.service.OrderService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final OrderService orderService;
    public AdminController(OrderService orderService) { this.orderService = orderService; }

    @GetMapping("/orders")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Orders> allOrders() { return orderService.all(); }

    @PostMapping("/orders/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public Orders updateStatus(@PathVariable Long id, @RequestBody String status) {
        Orders o = orderService.all().stream().filter(x->x.getId().equals(id)).findFirst().orElse(null);
        if (o != null) { o.setStatus(status); orderService.save(o); }
        return o;
    }
}
