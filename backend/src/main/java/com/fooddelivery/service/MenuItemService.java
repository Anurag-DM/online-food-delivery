package com.fooddelivery.service;

import com.fooddelivery.dto.request.MenuItemRequest;
import com.fooddelivery.dto.response.MenuItemResponse;
import com.fooddelivery.entity.MenuItem;
import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.exception.ResourceNotFoundException;
import com.fooddelivery.repository.MenuItemRepository;
import com.fooddelivery.repository.RestaurantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MenuItemService {

    @Autowired private MenuItemRepository menuItemRepository;
    @Autowired private RestaurantRepository restaurantRepository;

    public List<MenuItemResponse> getMenuByRestaurant(Long restaurantId) {
        return menuItemRepository.findByRestaurantIdAndActiveTrueAndAvailableTrue(restaurantId)
            .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public List<MenuItemResponse> getAllMenuByRestaurant(Long restaurantId) {
        return menuItemRepository.findByRestaurantIdAndActiveTrue(restaurantId)
            .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public MenuItemResponse getMenuItemById(Long id) {
        MenuItem item = menuItemRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("MenuItem", id));
        return mapToResponse(item);
    }

    public List<MenuItemResponse> searchMenuItems(String keyword) {
        return menuItemRepository.searchByName(keyword)
            .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Transactional
    public MenuItemResponse createMenuItem(MenuItemRequest request) {
        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
            .orElseThrow(() -> new ResourceNotFoundException("Restaurant", request.getRestaurantId()));

        MenuItem.Category category = null;
        try {
            if (request.getCategory() != null)
                category = MenuItem.Category.valueOf(request.getCategory().toUpperCase());
        } catch (IllegalArgumentException ignored) {}

        MenuItem item = MenuItem.builder()
            .name(request.getName()).description(request.getDescription())
            .price(request.getPrice()).imageUrl(request.getImageUrl())
            .category(category).vegetarian(request.isVegetarian())
            .available(request.isAvailable()).active(true)
            .restaurant(restaurant)
            .build();
        return mapToResponse(menuItemRepository.save(item));
    }

    @Transactional
    public MenuItemResponse updateMenuItem(Long id, MenuItemRequest request) {
        MenuItem item = menuItemRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("MenuItem", id));

        MenuItem.Category category = null;
        try {
            if (request.getCategory() != null)
                category = MenuItem.Category.valueOf(request.getCategory().toUpperCase());
        } catch (IllegalArgumentException ignored) {}

        item.setName(request.getName());
        item.setDescription(request.getDescription());
        item.setPrice(request.getPrice());
        item.setImageUrl(request.getImageUrl());
        item.setCategory(category);
        item.setVegetarian(request.isVegetarian());
        item.setAvailable(request.isAvailable());
        return mapToResponse(menuItemRepository.save(item));
    }

    @Transactional
    public void deleteMenuItem(Long id) {
        MenuItem item = menuItemRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("MenuItem", id));
        item.setActive(false);
        menuItemRepository.save(item);
    }

    @Transactional
    public MenuItemResponse toggleAvailability(Long id) {
        MenuItem item = menuItemRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("MenuItem", id));
        item.setAvailable(!item.isAvailable());
        return mapToResponse(menuItemRepository.save(item));
    }

    public MenuItemResponse mapToResponse(MenuItem item) {
        return MenuItemResponse.builder()
            .id(item.getId()).name(item.getName()).description(item.getDescription())
            .price(item.getPrice()).imageUrl(item.getImageUrl())
            .category(item.getCategory() != null ? item.getCategory().name() : null)
            .vegetarian(item.isVegetarian()).available(item.isAvailable())
            .restaurantId(item.getRestaurant().getId())
            .restaurantName(item.getRestaurant().getName())
            .build();
    }
}
