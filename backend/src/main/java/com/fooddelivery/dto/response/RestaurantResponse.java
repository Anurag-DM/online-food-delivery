package com.fooddelivery.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class RestaurantResponse {
    private Long id;
    private String name;
    private String description;
    private String address;
    private String phone;
    private String cuisineType;
    private String imageUrl;
    private double rating;
    private int deliveryTimeMinutes;
    private double deliveryFee;
    private double minimumOrderAmount;
    private boolean open;
    private LocalDateTime createdAt;
}
