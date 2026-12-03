package com.shopco.backend.dto;

public record ReviewDto(
        Long id,
        String customerName,
        Double rating,
        Boolean verified,
        String comment
) {
}
