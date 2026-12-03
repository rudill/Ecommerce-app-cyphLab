package com.shopco.backend.dto;

import java.util.List;

public record ProductDto(
        Long id,
        String slug,
        String title,
        Integer price,
        Integer originalPrice,
        Integer discountPercentage,
        Double rating,
        String imageUrl,
        String category,
        String dressStyle,
        String subCategory,
        List<String> colorHexes,
        List<String> sizes
) {
}
