package com.shopco.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record CheckoutRequest(
        @NotEmpty(message = "Cart cannot be empty")
        List<@Valid CartItemDto> items,
        String promoCode,
        Integer subtotal,
        Integer discountAmount,
        Integer deliveryFee,
        Integer total
) {
}
