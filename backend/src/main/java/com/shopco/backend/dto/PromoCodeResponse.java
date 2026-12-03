package com.shopco.backend.dto;

public record PromoCodeResponse(
        boolean valid,
        String code,
        double discountRate,
        String message
) {
}
