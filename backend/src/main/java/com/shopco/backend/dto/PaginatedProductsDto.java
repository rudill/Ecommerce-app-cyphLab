package com.shopco.backend.dto;

import java.util.List;

public record PaginatedProductsDto(
        List<ProductDto> items,
        int totalItems,
        int showingStart,
        int showingEnd,
        int totalCatalogCount,
        int page,
        int totalPages
) {
}
