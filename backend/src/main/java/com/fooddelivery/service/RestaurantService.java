package com.fooddelivery.service;

import com.fooddelivery.dto.request.RestaurantRequest;
import com.fooddelivery.dto.response.RestaurantResponse;
import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.exception.ResourceNotFoundException;
import com.fooddelivery.repository.RestaurantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RestaurantService {

    @Autowired private RestaurantRepository restaurantRepository;

    public List<RestaurantResponse> getAllRestaurants() {
        return restaurantRepository.findByActiveTrue()
            .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public List<RestaurantResponse> getOpenRestaurants() {
        return restaurantRepository.findByActiveTrueAndOpenTrue()
            .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public RestaurantResponse getRestaurantById(Long id) {
        Restaurant r = restaurantRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Restaurant", id));
        return mapToResponse(r);
    }

    public List<RestaurantResponse> searchRestaurants(String keyword) {
        return restaurantRepository.searchByKeyword(keyword)
            .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Transactional
    public RestaurantResponse createRestaurant(RestaurantRequest request) {
        Restaurant r = Restaurant.builder()
            .name(request.getName()).description(request.getDescription())
            .address(request.getAddress()).phone(request.getPhone())
            .cuisineType(request.getCuisineType()).imageUrl(request.getImageUrl())
            .deliveryTimeMinutes(request.getDeliveryTimeMinutes())
            .deliveryFee(request.getDeliveryFee())
            .minimumOrderAmount(request.getMinimumOrderAmount())
            .open(request.isOpen()).active(true)
            .build();
        return mapToResponse(restaurantRepository.save(r));
    }

    @Transactional
    public RestaurantResponse updateRestaurant(Long id, RestaurantRequest request) {
        Restaurant r = restaurantRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Restaurant", id));
        r.setName(request.getName()); r.setDescription(request.getDescription());
        r.setAddress(request.getAddress()); r.setPhone(request.getPhone());
        r.setCuisineType(request.getCuisineType()); r.setImageUrl(request.getImageUrl());
        r.setDeliveryTimeMinutes(request.getDeliveryTimeMinutes());
        r.setDeliveryFee(request.getDeliveryFee());
        r.setMinimumOrderAmount(request.getMinimumOrderAmount());
        r.setOpen(request.isOpen());
        return mapToResponse(restaurantRepository.save(r));
    }

    @Transactional
    public void deleteRestaurant(Long id) {
        Restaurant r = restaurantRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Restaurant", id));
        r.setActive(false);
        restaurantRepository.save(r);
    }

    public RestaurantResponse mapToResponse(Restaurant r) {
        return RestaurantResponse.builder()
            .id(r.getId()).name(r.getName()).description(r.getDescription())
            .address(r.getAddress()).phone(r.getPhone()).cuisineType(r.getCuisineType())
            .imageUrl(r.getImageUrl()).rating(r.getRating())
            .deliveryTimeMinutes(r.getDeliveryTimeMinutes())
            .deliveryFee(r.getDeliveryFee())
            .minimumOrderAmount(r.getMinimumOrderAmount())
            .open(r.isOpen()).createdAt(r.getCreatedAt())
            .build();
    }
}
