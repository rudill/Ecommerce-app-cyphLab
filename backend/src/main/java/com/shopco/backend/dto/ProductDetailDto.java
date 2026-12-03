package com.shopco.backend.dto;

import java.util.List;

public record ProductDetailDto(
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
        String description,
        List<BreadcrumbDto> breadcrumbs,
        List<ProductGalleryImageDto> galleryImages,
        List<ProductColorDto> colors,
        List<String> sizes,
        String defaultSize,
        Integer totalReviewsCount,
        List<String> detailsList,
        List<ProductFaqDto> faqs
) {
    public record BreadcrumbDto(String label, String href) {}
    public record ProductGalleryImageDto(String id, String thumbUrl, String fullUrl, String alt) {}
    public record ProductColorDto(String name, String hex) {}
    public record ProductFaqDto(String question, String answer) {}
}
