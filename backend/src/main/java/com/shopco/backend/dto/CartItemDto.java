package com.shopco.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CartItemDto(
        @NotNull Long productId,
        String slug,
        @NotBlank String title,
        @NotNull @Min(0) Integer price,
        String imageUrl,
        @NotBlank String colorName,
        String colorHex,
        @NotBlank String size,
        @NotNull @Min(1) Integer quantity
) {
}
