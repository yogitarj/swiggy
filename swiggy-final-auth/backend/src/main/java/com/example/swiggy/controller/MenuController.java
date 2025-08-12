package com.example.swiggy.controller;

import com.example.swiggy.model.MenuItem;
import com.example.swiggy.service.MenuService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public/restaurants")
public class MenuController {
    private final MenuService menuService;
    public MenuController(MenuService menuService) { this.menuService = menuService; }

    @GetMapping("/{id}/menu")
    public List<MenuItem> menu(@PathVariable Long id) { return menuService.findByRestaurant(id); }
}
