package com.fooddelivery.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "menu_items")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
@Builder
public class MenuItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String name;

    private String description;

    @NotNull
    @Min(0)
    private Double price;

    private String imageUrl;

    @Enumerated(EnumType.STRING)
    private Category category;

    private boolean vegetarian = false;

    private boolean available = true;

    private boolean active = true;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "restaurant_id", nullable = false)
    private Restaurant restaurant;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public enum Category {
        APPETIZER, MAIN_COURSE, DESSERT, BEVERAGE, SNACK, COMBO, BREAKFAST, PIZZA, BURGER, BIRYANI, CHINESE, SOUTH_INDIAN, NORTH_INDIAN, CONTINENTAL
    }
}
