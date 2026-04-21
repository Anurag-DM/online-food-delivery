package com.fooddelivery.service;

import com.fooddelivery.dto.request.OrderItemRequest;
import com.fooddelivery.dto.request.OrderRequest;
import com.fooddelivery.dto.response.OrderItemResponse;
import com.fooddelivery.dto.response.OrderResponse;
import com.fooddelivery.entity.*;
import com.fooddelivery.exception.BadRequestException;
import com.fooddelivery.exception.ResourceNotFoundException;
import com.fooddelivery.repository.MenuItemRepository;
import com.fooddelivery.repository.OrderRepository;
import com.fooddelivery.repository.RestaurantRepository;
import com.fooddelivery.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    @Autowired private OrderRepository orderRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private RestaurantRepository restaurantRepository;
    @Autowired private MenuItemRepository menuItemRepository;

    @Transactional
    public OrderResponse placeOrder(OrderRequest request, String customerEmail) {
        User customer = userRepository.findByEmail(customerEmail)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
            .orElseThrow(() -> new ResourceNotFoundException("Restaurant", request.getRestaurantId()));

        if (!restaurant.isOpen())
            throw new BadRequestException("Restaurant is currently closed.");

        List<OrderItem> orderItems = new ArrayList<>();
        double totalAmount = 0.0;

        for (OrderItemRequest itemReq : request.getItems()) {
            MenuItem menuItem = menuItemRepository.findById(itemReq.getMenuItemId())
                .orElseThrow(() -> new ResourceNotFoundException("MenuItem", itemReq.getMenuItemId()));

            if (!menuItem.isAvailable())
                throw new BadRequestException("Item '" + menuItem.getName() + "' is currently unavailable.");

            double subtotal = menuItem.getPrice() * itemReq.getQuantity();
            totalAmount += subtotal;

            orderItems.add(OrderItem.builder()
                .itemName(menuItem.getName())
                .itemPrice(menuItem.getPrice())
                .quantity(itemReq.getQuantity())
                .subtotal(subtotal)
                .menuItem(menuItem)
                .build());
        }

        if (totalAmount < restaurant.getMinimumOrderAmount())
            throw new BadRequestException("Minimum order amount is ₹" + restaurant.getMinimumOrderAmount());

        double deliveryFee = restaurant.getDeliveryFee();
        double grandTotal = totalAmount + deliveryFee;

        Order.PaymentMethod paymentMethod = Order.PaymentMethod.CASH_ON_DELIVERY;
        try {
            if (request.getPaymentMethod() != null)
                paymentMethod = Order.PaymentMethod.valueOf(request.getPaymentMethod().toUpperCase());
        } catch (IllegalArgumentException ignored) {}

        Order order = Order.builder()
            .customer(customer).restaurant(restaurant)
            .totalAmount(totalAmount).deliveryFee(deliveryFee).grandTotal(grandTotal)
            .paymentMethod(paymentMethod).paymentStatus(Order.PaymentStatus.PENDING)
            .status(Order.OrderStatus.PENDING)
            .deliveryAddress(request.getDeliveryAddress())
            .specialInstructions(request.getSpecialInstructions())
            .estimatedDeliveryTime(LocalDateTime.now().plusMinutes(restaurant.getDeliveryTimeMinutes()))
            .build();

        Order savedOrder = orderRepository.save(order);
        orderItems.forEach(item -> item.setOrder(savedOrder));
        savedOrder.setOrderItems(orderItems);
        return mapToResponse(orderRepository.save(savedOrder));
    }

    public List<OrderResponse> getMyOrders(String customerEmail) {
        User customer = userRepository.findByEmail(customerEmail)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return orderRepository.findByCustomerIdOrderByCreatedAtDesc(customer.getId())
            .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public OrderResponse getOrderById(Long id, String customerEmail) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order", id));
        if (!order.getCustomer().getEmail().equals(customerEmail))
            throw new BadRequestException("You are not authorized to view this order.");
        return mapToResponse(order);
    }

    public OrderResponse getOrderByNumber(String orderNumber) {
        Order order = orderRepository.findByOrderNumber(orderNumber)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found with number: " + orderNumber));
        return mapToResponse(order);
    }

    @Transactional
    public OrderResponse updateOrderStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order", id));
        try {
            order.setStatus(Order.OrderStatus.valueOf(status.toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid order status: " + status);
        }
        return mapToResponse(orderRepository.save(order));
    }

    @Transactional
    public OrderResponse cancelOrder(Long id, String customerEmail) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order", id));
        if (!order.getCustomer().getEmail().equals(customerEmail))
            throw new BadRequestException("You are not authorized to cancel this order.");
        if (order.getStatus() == Order.OrderStatus.OUT_FOR_DELIVERY
            || order.getStatus() == Order.OrderStatus.DELIVERED)
            throw new BadRequestException("Cannot cancel order that is already out for delivery or delivered.");
        order.setStatus(Order.OrderStatus.CANCELLED);
        return mapToResponse(orderRepository.save(order));
    }

    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAll().stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public List<OrderResponse> getOrdersByRestaurant(Long restaurantId) {
        return orderRepository.findByRestaurantIdOrderByCreatedAtDesc(restaurantId)
            .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    private OrderResponse mapToResponse(Order order) {
        List<OrderItemResponse> itemResponses = order.getOrderItems().stream()
            .map(i -> OrderItemResponse.builder()
                .id(i.getId()).itemName(i.getItemName())
                .itemPrice(i.getItemPrice()).quantity(i.getQuantity())
                .subtotal(i.getSubtotal()).build())
            .collect(Collectors.toList());

        return OrderResponse.builder()
            .id(order.getId()).orderNumber(order.getOrderNumber())
            .status(order.getStatus().name())
            .totalAmount(order.getTotalAmount()).deliveryFee(order.getDeliveryFee())
            .grandTotal(order.getGrandTotal())
            .paymentMethod(order.getPaymentMethod().name())
            .paymentStatus(order.getPaymentStatus().name())
            .deliveryAddress(order.getDeliveryAddress())
            .specialInstructions(order.getSpecialInstructions())
            .createdAt(order.getCreatedAt())
            .estimatedDeliveryTime(order.getEstimatedDeliveryTime())
            .customerId(order.getCustomer().getId())
            .customerName(order.getCustomer().getName())
            .restaurantId(order.getRestaurant().getId())
            .restaurantName(order.getRestaurant().getName())
            .orderItems(itemResponses)
            .build();
    }
}
