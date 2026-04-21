package com.fooddelivery.controller;

import com.fooddelivery.dto.request.RestaurantRequest;
import com.fooddelivery.dto.response.ApiResponse;
import com.fooddelivery.service.RestaurantService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/restaurants")
@Tag(name = "Restaurants", description = "Restaurant management APIs")
public class RestaurantController {

    @Autowired private RestaurantService restaurantService;

    @GetMapping
    @Operation(summary = "Get all active restaurants")
    public ResponseEntity<ApiResponse> getAllRestaurants() {
        return ResponseEntity.ok(ApiResponse.success("Restaurants fetched",
            restaurantService.getAllRestaurants()));
    }

    @GetMapping("/open")
    @Operation(summary = "Get currently open restaurants")
    public ResponseEntity<ApiResponse> getOpenRestaurants() {
        return ResponseEntity.ok(ApiResponse.success("Open restaurants fetched",
            restaurantService.getOpenRestaurants()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get restaurant by ID")
    public ResponseEntity<ApiResponse> getRestaurantById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Restaurant fetched",
            restaurantService.getRestaurantById(id)));
    }

    @GetMapping("/search")
    @Operation(summary = "Search restaurants by name or cuisine")
    public ResponseEntity<ApiResponse> search(@RequestParam String keyword) {
        return ResponseEntity.ok(ApiResponse.success("Search results",
            restaurantService.searchRestaurants(keyword)));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Add a new restaurant (Admin only)")
    public ResponseEntity<ApiResponse> createRestaurant(@Valid @RequestBody RestaurantRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Restaurant created successfully",
            restaurantService.createRestaurant(request)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update restaurant details (Admin only)")
    public ResponseEntity<ApiResponse> updateRestaurant(@PathVariable Long id,
                                                        @Valid @RequestBody RestaurantRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Restaurant updated",
            restaurantService.updateRestaurant(id, request)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete a restaurant (Admin only)")
    public ResponseEntity<ApiResponse> deleteRestaurant(@PathVariable Long id) {
        restaurantService.deleteRestaurant(id);
        return ResponseEntity.ok(ApiResponse.success("Restaurant deleted successfully"));
    }
}
