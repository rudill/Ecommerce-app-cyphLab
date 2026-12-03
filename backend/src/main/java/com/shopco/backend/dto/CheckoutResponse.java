package com.shopco.backend.dto;

public record CheckoutResponse(
        boolean success,
        String orderNumber,
        String message
) {
}
