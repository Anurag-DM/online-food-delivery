package com.fooddelivery.controller;

import com.fooddelivery.dto.request.MenuItemRequest;
import com.fooddelivery.dto.response.ApiResponse;
import com.fooddelivery.service.MenuItemService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/menu-items")
@Tag(name = "Menu Items", description = "Menu item management APIs")
public class MenuItemController {

    @Autowired private MenuItemService menuItemService;

    @GetMapping("/restaurant/{restaurantId}")
    @Operation(summary = "Get available menu items for a restaurant")
    public ResponseEntity<ApiResponse> getMenuByRestaurant(@PathVariable Long restaurantId) {
        return ResponseEntity.ok(ApiResponse.success("Menu fetched",
            menuItemService.getMenuByRestaurant(restaurantId)));
    }

    @GetMapping("/restaurant/{restaurantId}/all")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get ALL menu items including unavailable (Admin)")
    public ResponseEntity<ApiResponse> getAllMenuByRestaurant(@PathVariable Long restaurantId) {
        return ResponseEntity.ok(ApiResponse.success("All menu items fetched",
            menuItemService.getAllMenuByRestaurant(restaurantId)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get menu item by ID")
    public ResponseEntity<ApiResponse> getMenuItemById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Menu item fetched",
            menuItemService.getMenuItemById(id)));
    }

    @GetMapping("/search")
    @Operation(summary = "Search menu items by name")
    public ResponseEntity<ApiResponse> searchMenuItems(@RequestParam String keyword) {
        return ResponseEntity.ok(ApiResponse.success("Search results",
            menuItemService.searchMenuItems(keyword)));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Add a new menu item (Admin only)")
    public ResponseEntity<ApiResponse> createMenuItem(@Valid @RequestBody MenuItemRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Menu item created",
            menuItemService.createMenuItem(request)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update a menu item (Admin only)")
    public ResponseEntity<ApiResponse> updateMenuItem(@PathVariable Long id,
                                                      @Valid @RequestBody MenuItemRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Menu item updated",
            menuItemService.updateMenuItem(id, request)));
    }

    @PatchMapping("/{id}/toggle-availability")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Toggle item availability (Admin only)")
    public ResponseEntity<ApiResponse> toggleAvailability(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Availability updated",
            menuItemService.toggleAvailability(id)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete a menu item (Admin only)")
    public ResponseEntity<ApiResponse> deleteMenuItem(@PathVariable Long id) {
        menuItemService.deleteMenuItem(id);
        return ResponseEntity.ok(ApiResponse.success("Menu item deleted"));
    }
}
