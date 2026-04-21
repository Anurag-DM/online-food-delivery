package com.fooddelivery.config;

import com.fooddelivery.entity.MenuItem;
import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.entity.User;
import com.fooddelivery.repository.MenuItemRepository;
import com.fooddelivery.repository.RestaurantRepository;
import com.fooddelivery.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private RestaurantRepository restaurantRepository;
    @Autowired
    private MenuItemRepository menuItemRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (restaurantRepository.count() > 0) {
            log.info("Database already seeded. Skipping...");
            return;
        }
        log.info("Seeding database with initial data...");
        seedUsers();
        seedRestaurantsAndMenus();
        log.info("Database seeding complete!");
    }

    private void seedUsers() {
        // Admin user
        userRepository.save(User.builder()
                .name("Admin User").email("admin@fooddelivery.com")
                .password(passwordEncoder.encode("admin123"))
                .phone("9000000001").address("Admin HQ, Kolkata")
                .role(User.Role.ADMIN).active(true).build());

        // Sample customer
        userRepository.save(User.builder()
                .name("Rahul Sharma").email("rahul@example.com")
                .password(passwordEncoder.encode("password123"))
                .phone("9000000002").address("Salt Lake, Kolkata")
                .role(User.Role.CUSTOMER).active(true).build());

        log.info("Users seeded: admin@fooddelivery.com / admin123");
    }

    private void seedRestaurantsAndMenus() {
        // --- Restaurant 1: Biryani House ---
        Restaurant biryani = restaurantRepository.save(Restaurant.builder()
                .name("Biryani House").description("Authentic Hyderabadi Biryani & Mughlai Cuisine")
                .address("Park Street, Kolkata").phone("9111111111")
                .cuisineType("Biryani, Mughlai")
                .imageUrl(
                        "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&w=400&h=300&fit=crop")
                .rating(4.5).deliveryTimeMinutes(35).deliveryFee(30.0)
                .minimumOrderAmount(150.0).open(true).active(true).build());

        menuItemRepository.save(MenuItem.builder().name("Chicken Biryani")
                .description("Fragrant basmati rice with tender chicken").price(220.0)
                .category(MenuItem.Category.BIRYANI).vegetarian(false).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop")
                .restaurant(biryani).build());
        menuItemRepository.save(MenuItem.builder().name("Mutton Biryani")
                .description("Slow-cooked mutton with aromatic spices").price(280.0)
                .category(MenuItem.Category.BIRYANI).vegetarian(false).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&h=300&fit=crop")
                .restaurant(biryani).build());
        menuItemRepository.save(MenuItem.builder().name("Veg Biryani")
                .description("Mixed vegetable biryani with saffron").price(160.0)
                .category(MenuItem.Category.BIRYANI).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&h=300&fit=crop")
                .restaurant(biryani).build());
        menuItemRepository.save(MenuItem.builder().name("Raita")
                .description("Chilled yoghurt with cucumber and mint").price(40.0)
                .category(MenuItem.Category.APPETIZER).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop")
                .restaurant(biryani).build());
        menuItemRepository.save(MenuItem.builder().name("Shahi Tukra")
                .description("Rich bread dessert with rabri").price(80.0)
                .category(MenuItem.Category.DESSERT).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop")
                .restaurant(biryani).build());

        // --- Restaurant 2: Pizza Planet ---
        Restaurant pizza = restaurantRepository.save(Restaurant.builder()
                .name("Pizza Planet").description("Wood-fired pizzas & Italian favourites")
                .address("New Town, Kolkata").phone("9222222222")
                .cuisineType("Pizza, Italian")
                .imageUrl(
                        "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&w=400&h=300&fit=crop")
                .rating(4.3).deliveryTimeMinutes(40).deliveryFee(40.0)
                .minimumOrderAmount(200.0).open(true).active(true).build());

        menuItemRepository.save(MenuItem.builder().name("Margherita Pizza")
                .description("Classic tomato, mozzarella & basil").price(249.0)
                .category(MenuItem.Category.PIZZA).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop")
                .restaurant(pizza).build());
        menuItemRepository.save(MenuItem.builder().name("Pepperoni Pizza")
                .description("Loaded with pepperoni and cheddar").price(299.0)
                .category(MenuItem.Category.PIZZA).vegetarian(false).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop")
                .restaurant(pizza).build());
        menuItemRepository.save(MenuItem.builder().name("BBQ Chicken Pizza")
                .description("BBQ sauce, grilled chicken & onions").price(319.0)
                .category(MenuItem.Category.PIZZA).vegetarian(false).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop")
                .restaurant(pizza).build());
        menuItemRepository.save(MenuItem.builder().name("Garlic Bread")
                .description("Toasted garlic bread with herb butter").price(99.0)
                .category(MenuItem.Category.APPETIZER).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1619531040576-f9416740661f?w=400&h=300&fit=crop")
                .restaurant(pizza).build());
        menuItemRepository.save(MenuItem.builder().name("Pasta Arrabiata")
                .description("Penne in spicy tomato sauce").price(189.0)
                .category(MenuItem.Category.MAIN_COURSE).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop")
                .restaurant(pizza).build());

        // --- Restaurant 3: Burger Barn ---
        Restaurant burger = restaurantRepository.save(Restaurant.builder()
                .name("Burger Barn").description("Juicy gourmet burgers & crispy fries")
                .address("Rajarhat, Kolkata").phone("9333333333")
                .cuisineType("Burgers, Fast Food")
                .imageUrl(
                        "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&w=400&h=300&fit=crop")
                .rating(4.1).deliveryTimeMinutes(25).deliveryFee(25.0)
                .minimumOrderAmount(100.0).open(true).active(true).build());

        menuItemRepository.save(MenuItem.builder().name("Classic Beef Burger")
                .description("Juicy beef patty with lettuce & cheese").price(199.0)
                .category(MenuItem.Category.BURGER).vegetarian(false).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop")
                .restaurant(burger).build());
        menuItemRepository.save(MenuItem.builder().name("Crispy Chicken Burger")
                .description("Fried chicken fillet with coleslaw").price(179.0)
                .category(MenuItem.Category.BURGER).vegetarian(false).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop")
                .restaurant(burger).build());
        menuItemRepository.save(MenuItem.builder().name("Veggie Burger")
                .description("Black bean patty with avocado sauce").price(149.0)
                .category(MenuItem.Category.BURGER).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop")
                .restaurant(burger).build());
        menuItemRepository.save(MenuItem.builder().name("Loaded Fries")
                .description("Fries topped with cheese sauce & jalapeños").price(99.0)
                .category(MenuItem.Category.SNACK).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop")
                .restaurant(burger).build());
        menuItemRepository.save(MenuItem.builder().name("Chocolate Milkshake")
                .description("Thick creamy chocolate milkshake").price(89.0)
                .category(MenuItem.Category.BEVERAGE).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop")
                .restaurant(burger).build());

        // --- Restaurant 4: South Indian Delight ---
        Restaurant southIndian = restaurantRepository.save(Restaurant.builder()
                .name("South Indian Delight").description("Authentic South Indian Breakfast & Meals")
                .address("Behala, Kolkata").phone("9444444444")
                .cuisineType("South Indian")
                .imageUrl(
                        "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&w=400&h=300&fit=crop")
                .rating(4.6).deliveryTimeMinutes(30).deliveryFee(20.0)
                .minimumOrderAmount(80.0).open(true).active(true).build());

        menuItemRepository.save(MenuItem.builder().name("Masala Dosa")
                .description("Crispy dosa with spiced potato filling & chutneys").price(120.0)
                .category(MenuItem.Category.SOUTH_INDIAN).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&h=300&fit=crop")
                .restaurant(southIndian).build());
        menuItemRepository.save(MenuItem.builder().name("Idli Sambar (4 pcs)")
                .description("Steamed idlis with sambar and coconut chutney").price(80.0)
                .category(MenuItem.Category.BREAKFAST).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop")
                .restaurant(southIndian).build());
        menuItemRepository.save(MenuItem.builder().name("Vada (3 pcs)")
                .description("Crispy medu vada with sambar").price(70.0)
                .category(MenuItem.Category.SNACK).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop")
                .restaurant(southIndian).build());
        menuItemRepository.save(MenuItem.builder().name("Uttapam")
                .description("Thick pancake with tomato, onion & chilli toppings").price(110.0)
                .category(MenuItem.Category.SOUTH_INDIAN).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop")
                .restaurant(southIndian).build());
        menuItemRepository.save(MenuItem.builder().name("Filter Coffee")
                .description("Traditional South Indian filter coffee").price(40.0)
                .category(MenuItem.Category.BEVERAGE).vegetarian(true).available(true).active(true)
                .imageUrl("https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop")
                .restaurant(southIndian).build());
    }
}