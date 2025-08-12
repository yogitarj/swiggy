package com.example.swiggy.service;

import com.example.swiggy.model.Restaurant;
import com.example.swiggy.model.MenuItem;
import com.example.swiggy.repository.RestaurantRepository;
import com.example.swiggy.repository.RestaurantRepository;
import com.example.swiggy.repository.MenuItemRepository;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.List;

@Service
public class RestaurantService {
    private final RestaurantRepository repo;
    private final MenuItemRepository menuRepo;

    public RestaurantService(RestaurantRepository repo, MenuItemRepository menuRepo) { this.repo = repo; this.menuRepo = menuRepo; }

    @PostConstruct
    public void init() {
        if (repo.count() == 0) {
            Restaurant r1 = repo.save(new Restaurant("Spice Hub", "Indian", 4.3));
            Restaurant r2 = repo.save(new Restaurant("Pasta Palace", "Italian", 4.6));
            Restaurant r3 = repo.save(new Restaurant("Sushi Express", "Japanese", 4.4));

            menuRepo.save(new MenuItem("Paneer Butter Masala", "Creamy paneer curry", 249.0, r1));
            menuRepo.save(new MenuItem("Tandoori Roti", "Whole wheat roti", 30.0, r1));
            menuRepo.save(new MenuItem("Margherita Pizza", "Classic cheese pizza", 399.0, r2));
            menuRepo.save(new MenuItem("Spaghetti Aglio e Olio", "Garlic pasta", 299.0, r2));
            menuRepo.save(new MenuItem("California Roll", "Crab & avocado", 299.0, r3));
            menuRepo.save(new MenuItem("Salmon Nigiri", "Fresh salmon", 399.0, r3));
        }
    }

    public List<Restaurant> all() { return repo.findAll(); }
}
