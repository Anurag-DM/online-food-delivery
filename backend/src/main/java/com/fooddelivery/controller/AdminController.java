package com.fooddelivery.controller;

import com.fooddelivery.dto.response.ApiResponse;
import com.fooddelivery.service.OrderService;
import com.fooddelivery.service.RestaurantService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin", description = "Admin dashboard APIs")
public class AdminController {

    @Autowired private OrderService orderService;
    @Autowired private RestaurantService restaurantService;

    @GetMapping("/orders")
    @Operation(summary = "Get all orders (Admin)")
    public ResponseEntity<ApiResponse> getAllOrders() {
        return ResponseEntity.ok(ApiResponse.success("All orders fetched",
            orderService.getAllOrders()));
    }

    @GetMapping("/orders/restaurant/{restaurantId}")
    @Operation(summary = "Get orders for a specific restaurant (Admin)")
    public ResponseEntity<ApiResponse> getOrdersByRestaurant(@PathVariable Long restaurantId) {
        return ResponseEntity.ok(ApiResponse.success("Restaurant orders fetched",
            orderService.getOrdersByRestaurant(restaurantId)));
    }

    @PatchMapping("/orders/{id}/status")
    @Operation(summary = "Update order status (Admin)")
    public ResponseEntity<ApiResponse> updateOrderStatus(@PathVariable Long id,
                                                         @RequestParam String status) {
        return ResponseEntity.ok(ApiResponse.success("Order status updated",
            orderService.updateOrderStatus(id, status)));
    }

    @GetMapping("/restaurants")
    @Operation(summary = "Get all restaurants including inactive (Admin)")
    public ResponseEntity<ApiResponse> getAllRestaurants() {
        return ResponseEntity.ok(ApiResponse.success("All restaurants fetched",
            restaurantService.getAllRestaurants()));
    }
}
