package com.example.swiggy.controller;

import com.example.swiggy.model.Restaurant;
import com.example.swiggy.service.RestaurantService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/public")
public class RestaurantController {

    private final RestaurantService service;

    public RestaurantController(RestaurantService service) { this.service = service; }

    @GetMapping("/restaurants")
    public List<Restaurant> restaurants() { return service.all(); }
}
