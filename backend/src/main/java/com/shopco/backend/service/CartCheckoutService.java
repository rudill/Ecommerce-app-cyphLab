package com.shopco.backend.service;

import com.shopco.backend.dto.CartItemDto;
import com.shopco.backend.dto.CheckoutRequest;
import com.shopco.backend.dto.CheckoutResponse;
import com.shopco.backend.dto.PromoCodeResponse;
import com.shopco.backend.entity.Order;
import com.shopco.backend.entity.OrderItem;
import com.shopco.backend.entity.Product;
import com.shopco.backend.entity.PromoCode;
import com.shopco.backend.repository.OrderRepository;
import com.shopco.backend.repository.ProductRepository;
import com.shopco.backend.repository.PromoCodeRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class CartCheckoutService {

    private static final int STANDARD_DELIVERY_FEE = 15;

    private final PromoCodeRepository promoCodeRepository;
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public CartCheckoutService(
            PromoCodeRepository promoCodeRepository,
            OrderRepository orderRepository,
            ProductRepository productRepository
    ) {
        this.promoCodeRepository = promoCodeRepository;
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    @Transactional(readOnly = true)
    public PromoCodeResponse validatePromoCode(String rawCode) {
        if (rawCode == null || rawCode.isBlank()) {
            return new PromoCodeResponse(false, "", 0.0, "Please enter a promo code.");
        }

        String normalized = rawCode.trim().toUpperCase();
        Optional<PromoCode> found = promoCodeRepository.findByCodeIgnoreCaseAndActiveTrue(normalized);
        if (found.isEmpty()) {
            return new PromoCodeResponse(
                    false,
                    normalized,
                    0.0,
                    "Invalid promo code. Try SAVE20, SAVE30, or WELCOME10."
            );
        }

        double rate = found.get().getDiscountRate();
        int percent = (int) Math.round(rate * 100);
        return new PromoCodeResponse(
                true,
                found.get().getCode(),
                rate,
                "Promo code " + found.get().getCode() + " (-" + percent + "%) applied!"
        );
    }

    @Transactional
    public CheckoutResponse placeOrder(CheckoutRequest request) {
        int computedSubtotal = 0;
        List<OrderItem> resolvedItems = new ArrayList<>();

        Order order = new Order();

        for (CartItemDto item : request.items()) {
            Product product = resolveProduct(item);
            int unitPrice = product.getPrice();
            computedSubtotal += unitPrice * item.quantity();

            resolvedItems.add(new OrderItem(
                    order,
                    product.getId(),
                    product.getTitle(),
                    item.colorName(),
                    item.size(),
                    unitPrice,
                    item.quantity()
            ));
        }

        double discountRate = 0.20;
        String appliedCode = null;
        if (request.promoCode() != null && !request.promoCode().isBlank()) {
            Optional<PromoCode> promo = promoCodeRepository.findByCodeIgnoreCaseAndActiveTrue(
                    request.promoCode().trim()
            );
            if (promo.isPresent()) {
                discountRate = promo.get().getDiscountRate();
                appliedCode = promo.get().getCode();
            }
        }

        int discountAmount = (int) Math.round(computedSubtotal * discountRate);
        int deliveryFee = resolvedItems.isEmpty() ? 0 : STANDARD_DELIVERY_FEE;
        int total = Math.max(0, computedSubtotal - discountAmount + deliveryFee);

        String orderNumber = generateUniqueOrderNumber();

        order.setOrderNumber(orderNumber);
        order.setPromoCode(appliedCode);
        order.setSubtotal(computedSubtotal);
        order.setDiscountAmount(discountAmount);
        order.setDeliveryFee(deliveryFee);
        order.setTotal(total);
        order.getItems().addAll(resolvedItems);

        orderRepository.save(order);
        return new CheckoutResponse(
                true,
                orderNumber,
                "Order placed successfully! Thank you for shopping with SHOP.CO."
        );
    }

    private Product resolveProduct(CartItemDto item) {
        Optional<Product> matched = (item.slug() != null && !item.slug().isBlank())
                ? productRepository.findBySlug(item.slug().trim())
                : productRepository.findById(item.productId());

        return matched.orElseThrow(() -> new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Unknown product in cart: " + (item.slug() != null && !item.slug().isBlank()
                        ? item.slug()
                        : item.productId())
        ));
    }

    private String generateUniqueOrderNumber() {
        for (int attempt = 0; attempt < 10; attempt++) {
            String candidate = "SHP-" + ThreadLocalRandom.current().nextInt(100000, 999999);
            if (orderRepository.findByOrderNumber(candidate).isEmpty()) {
                return candidate;
            }
        }
        return "SHP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
