package com.shopco.backend.dto;

public record ProductReviewDto(
        Long id,
        String customerName,
        Double rating,
        Boolean verified,
        String comment,
        String postedAt,
        String isoDate
) {
}
