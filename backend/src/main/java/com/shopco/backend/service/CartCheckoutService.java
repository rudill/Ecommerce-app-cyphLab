package com.shopco.backend.service;

import com.shopco.backend.dto.CartItemDto;
import com.shopco.backend.dto.CheckoutRequest;
import com.shopco.backend.dto.CheckoutResponse;
import com.shopco.backend.dto.PromoCodeResponse;
import com.shopco.backend.entity.Order;
import com.shopco.backend.entity.OrderItem;
import com.shopco.backend.entity.PromoCode;
import com.shopco.backend.repository.OrderRepository;
import com.shopco.backend.repository.PromoCodeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class CartCheckoutService {

    private static final int STANDARD_DELIVERY_FEE = 15;

    private final PromoCodeRepository promoCodeRepository;
    private final OrderRepository orderRepository;

    public CartCheckoutService(
            PromoCodeRepository promoCodeRepository,
            OrderRepository orderRepository
    ) {
        this.promoCodeRepository = promoCodeRepository;
        this.orderRepository = orderRepository;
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
        int computedSubtotal = request.items().stream()
                .mapToInt(item -> item.price() * item.quantity())
                .sum();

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
        int deliveryFee = request.items().isEmpty() ? 0 : STANDARD_DELIVERY_FEE;
        int total = Math.max(0, computedSubtotal - discountAmount + deliveryFee);

        String orderNumber = "SHP-" + ThreadLocalRandom.current().nextInt(100000, 999999);

        Order order = new Order();
        order.setOrderNumber(orderNumber);
        order.setPromoCode(appliedCode);
        order.setSubtotal(computedSubtotal);
        order.setDiscountAmount(discountAmount);
        order.setDeliveryFee(deliveryFee);
        order.setTotal(total);

        for (CartItemDto item : request.items()) {
            order.getItems().add(new OrderItem(
                    order,
                    item.productId(),
                    item.title(),
                    item.colorName(),
                    item.size(),
                    item.price(),
                    item.quantity()
            ));
        }

        orderRepository.save(order);
        return new CheckoutResponse(
                true,
                orderNumber,
                "Order placed successfully! Thank you for shopping with SHOP.CO."
        );
    }
}
