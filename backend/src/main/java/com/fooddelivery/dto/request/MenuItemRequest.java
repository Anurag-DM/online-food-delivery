package com.fooddelivery.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class MenuItemRequest {
    @NotBlank(message = "Item name is required")
    private String name;
    private String description;
    @NotNull(message = "Price is required")
    @Min(value = 0, message = "Price must be non-negative")
    private Double price;
    private String imageUrl;
    private String category;
    private boolean isVegetarian;
    @NotNull(message = "Restaurant ID is required")
    private Long restaurantId;
    private boolean available = true;
}
