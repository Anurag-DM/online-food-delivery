package com.fooddelivery;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class FoodDeliveryApplication {
    public static void main(String[] args) {
        SpringApplication.run(FoodDeliveryApplication.class, args);
        System.out.println("===========================================");
        System.out.println("  Online Food Delivery App is running!    ");
        System.out.println("  Backend : http://localhost:8080          ");
        System.out.println("  Swagger : http://localhost:8080/swagger-ui.html");
        System.out.println("===========================================");
    }
}
