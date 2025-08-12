package com.example.swiggy.service;

import com.example.swiggy.model.MenuItem;
import com.example.swiggy.repository.MenuItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuService {
    private final MenuItemRepository repo;
    public MenuService(MenuItemRepository repo) { this.repo = repo; }
    public List<MenuItem> findByRestaurant(Long restaurantId) { return repo.findByRestaurantId(restaurantId); }
}
