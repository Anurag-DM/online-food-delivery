package com.fooddelivery.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RestaurantRequest {
    @NotBlank(message = "Restaurant name is required")
    private String name;
    private String description;
    @NotBlank(message = "Address is required")
    private String address;
    private String phone;
    private String cuisineType;
    private String imageUrl;
    private int deliveryTimeMinutes = 30;
    private double deliveryFee = 30.0;
    private double minimumOrderAmount = 100.0;
    private boolean isOpen = true;
}
