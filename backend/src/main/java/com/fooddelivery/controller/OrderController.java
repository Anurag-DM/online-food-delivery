package com.fooddelivery.controller;

import com.fooddelivery.dto.request.OrderRequest;
import com.fooddelivery.dto.response.ApiResponse;
import com.fooddelivery.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@Tag(name = "Orders", description = "Order placement and tracking APIs")
public class OrderController {

    @Autowired private OrderService orderService;

    @PostMapping
    @Operation(summary = "Place a new order")
    public ResponseEntity<ApiResponse> placeOrder(@Valid @RequestBody OrderRequest request,
                                                  Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.success("Order placed successfully!",
            orderService.placeOrder(request, authentication.getName())));
    }

    @GetMapping("/my-orders")
    @Operation(summary = "Get all orders of logged-in customer")
    public ResponseEntity<ApiResponse> getMyOrders(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.success("Orders fetched",
            orderService.getMyOrders(authentication.getName())));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get order details by ID")
    public ResponseEntity<ApiResponse> getOrderById(@PathVariable Long id,
                                                    Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.success("Order fetched",
            orderService.getOrderById(id, authentication.getName())));
    }

    @GetMapping("/track/{orderNumber}")
    @Operation(summary = "Track order by order number")
    public ResponseEntity<ApiResponse> trackOrder(@PathVariable String orderNumber) {
        return ResponseEntity.ok(ApiResponse.success("Order tracked",
            orderService.getOrderByNumber(orderNumber)));
    }

    @PatchMapping("/{id}/cancel")
    @Operation(summary = "Cancel an order")
    public ResponseEntity<ApiResponse> cancelOrder(@PathVariable Long id,
                                                   Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.success("Order cancelled",
            orderService.cancelOrder(id, authentication.getName())));
    }
}
