package com.shopco.backend.service;

import com.shopco.backend.dto.PaginatedProductsDto;
import com.shopco.backend.dto.ProductDetailDto;
import com.shopco.backend.dto.ProductDto;
import com.shopco.backend.entity.Product;
import com.shopco.backend.entity.ProductColor;
import com.shopco.backend.repository.ProductRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Set;

@Service
@Transactional(readOnly = true)
public class ProductService {

    private static final Set<String> SUBCATEGORY_SLUGS = Set.of(
            "t-shirts", "shorts", "shirts", "hoodie", "jeans"
    );

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<ProductDto> getNewArrivals() {
        return productRepository.findByCategoryOrderByCatalogOrderAsc("NEW_ARRIVALS")
                .stream()
                .map(this::toDto)
                .toList();
    }

    public List<ProductDto> getTopSelling() {
        return productRepository.findByCategoryOrderByCatalogOrderAsc("TOP_SELLING")
                .stream()
                .filter(p -> !"one-life-graphic-t-shirt".equals(p.getSlug()))
                .map(this::toDto)
                .toList();
    }

    public List<ProductDto> searchProducts(String query) {
        if (query == null || query.isBlank()) {
            return List.of();
        }
        return productRepository.searchByQuery(query.trim())
                .stream()
                .map(this::toDto)
                .toList();
    }

    public ProductDetailDto getProductBySlug(String slug) {
        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found: " + slug
                ));

        List<ProductDetailDto.BreadcrumbDto> breadcrumbs = List.of(
                new ProductDetailDto.BreadcrumbDto("Home", "/"),
                new ProductDetailDto.BreadcrumbDto("Shop", "/category/casual"),
                new ProductDetailDto.BreadcrumbDto("Men", "/category/casual"),
                new ProductDetailDto.BreadcrumbDto(
                        "one-life-graphic-t-shirt".equals(product.getSlug())
                                ? "T-shirts"
                                : product.getTitle(),
                        null
                )
        );

        List<ProductDetailDto.ProductGalleryImageDto> gallery = product.getGalleryImages()
                .stream()
                .map(img -> new ProductDetailDto.ProductGalleryImageDto(
                        img.getImageKey(),
                        img.getThumbUrl(),
                        img.getFullUrl(),
                        img.getAlt()
                ))
                .toList();

        List<ProductDetailDto.ProductColorDto> colors = product.getColors()
                .stream()
                .map(c -> new ProductDetailDto.ProductColorDto(c.getColorName(), c.getColorHex()))
                .toList();

        List<ProductDetailDto.ProductFaqDto> faqs = product.getFaqs()
                .stream()
                .map(f -> new ProductDetailDto.ProductFaqDto(f.getQuestion(), f.getAnswer()))
                .toList();

        return new ProductDetailDto(
                product.getId(),
                product.getSlug(),
                product.getTitle(),
                product.getPrice(),
                product.getOriginalPrice(),
                product.getDiscountPercentage(),
                product.getRating(),
                product.getImageUrl(),
                product.getCategory(),
                product.getDressStyle(),
                product.getDescription(),
                breadcrumbs,
                gallery,
                colors,
                new ArrayList<>(product.getSizes()),
                product.getDefaultSize(),
                product.getTotalReviewsCount(),
                new ArrayList<>(product.getDetailsList()),
                faqs
        );
    }

    public List<ProductDto> getRelatedProducts(String slug) {
        List<Product> related = productRepository.findByCategoryOrderByCatalogOrderAsc("RELATED")
                .stream()
                .filter(p -> !p.getSlug().equals(slug))
                .limit(4)
                .toList();

        if (related.size() == 4) {
            return related.stream().map(this::toDto).toList();
        }

        List<Product> combined = new ArrayList<>(related);
        for (Product p : productRepository.findAllByOrderByCatalogOrderAsc()) {
            if (combined.size() >= 4) {
                break;
            }
            if (!p.getSlug().equals(slug) && combined.stream().noneMatch(c -> c.getId().equals(p.getId()))) {
                combined.add(p);
            }
        }
        return combined.stream().map(this::toDto).toList();
    }

    public PaginatedProductsDto getCategoryProducts(
            String categorySlug,
            String subCategory,
            Integer minPrice,
            Integer maxPrice,
            String colorHex,
            String size,
            String dressStyle,
            String sortBy,
            int page,
            int pageSize
    ) {
        String slug = categorySlug == null ? "casual" : categorySlug.trim().toLowerCase();
        int safePageSize = Math.max(1, Math.min(pageSize, 50));
        int safeRequestedPage = Math.max(1, page);

        List<Product> all = productRepository.findAllByOrderByCatalogOrderAsc();
        List<Product> pool = switch (slug) {
            case "new-arrivals" -> all.stream().filter(p -> "NEW_ARRIVALS".equals(p.getCategory())).toList();
            case "top-selling" -> all.stream().filter(p -> "TOP_SELLING".equals(p.getCategory())).toList();
            case "on-sale" -> all.stream().filter(p -> p.getDiscountPercentage() != null).toList();
            case "formal" -> all.stream().filter(p -> "FORMAL".equals(p.getDressStyle()) || "Shirts".equalsIgnoreCase(p.getSubCategory())).toList();
            case "party" -> all.stream().filter(p -> p.getPrice() >= 145).toList();
            case "gym" -> all.stream().filter(p -> "T-shirts".equalsIgnoreCase(p.getSubCategory()) || "Shorts".equalsIgnoreCase(p.getSubCategory())).toList();
            default -> {
                if (SUBCATEGORY_SLUGS.contains(slug)) {
                    yield all.stream().filter(p -> p.getSubCategory().equalsIgnoreCase(slug)).toList();
                }
                yield all;
            }
        };

        List<Product> filtered = new ArrayList<>(pool);
        if (subCategory != null && !subCategory.isBlank()) {
            filtered.removeIf(p -> !p.getSubCategory().equalsIgnoreCase(subCategory.trim()));
        }
        if (minPrice != null) {
            filtered.removeIf(p -> p.getPrice() < minPrice);
        }
        if (maxPrice != null) {
            filtered.removeIf(p -> p.getPrice() > maxPrice);
        }
        if (colorHex != null && !colorHex.isBlank()) {
            String hex = colorHex.trim().toUpperCase();
            filtered.removeIf(p -> p.getColors().stream().noneMatch(c -> c.getColorHex().equalsIgnoreCase(hex)));
        }
        if (size != null && !size.isBlank()) {
            String targetSize = size.trim();
            filtered.removeIf(p -> p.getSizes().stream().noneMatch(s -> s.equalsIgnoreCase(targetSize)));
        }
        if (dressStyle != null && !dressStyle.isBlank()) {
            String style = dressStyle.trim().toUpperCase();
            filtered.removeIf(p -> switch (style) {
                case "CASUAL" -> !"CASUAL".equals(p.getDressStyle());
                case "FORMAL" -> !("FORMAL".equals(p.getDressStyle()) || "Shirts".equalsIgnoreCase(p.getSubCategory()));
                case "PARTY" -> p.getPrice() < 145;
                case "GYM" -> !("T-shirts".equalsIgnoreCase(p.getSubCategory()) || "Shorts".equalsIgnoreCase(p.getSubCategory()));
                default -> false;
            });
        }

        String sort = sortBy == null ? "popular" : sortBy.trim().toLowerCase();
        switch (sort) {
            case "price_asc" -> filtered.sort(Comparator.comparingInt(Product::getPrice));
            case "price_desc" -> filtered.sort(Comparator.comparingInt(Product::getPrice).reversed());
            case "rating" -> filtered.sort(Comparator.comparingDouble(Product::getRating).reversed());
            default -> filtered.sort(Comparator.comparingInt(Product::getCatalogOrder));
        }

        int totalItems = filtered.size();
        int totalPages = Math.max(1, (int) Math.ceil((double) totalItems / safePageSize));
        int currentPage = Math.min(safeRequestedPage, totalPages);
        int start = (currentPage - 1) * safePageSize;
        int end = Math.min(start + safePageSize, totalItems);

        List<ProductDto> pageItems = filtered.subList(start, end)
                .stream()
                .map(this::toDto)
                .toList();

        return new PaginatedProductsDto(
                pageItems,
                totalItems,
                totalItems == 0 ? 0 : start + 1,
                end,
                totalItems,
                currentPage,
                totalPages
        );
    }

    private ProductDto toDto(Product product) {
        List<String> colorHexes = product.getColors()
                .stream()
                .map(ProductColor::getColorHex)
                .toList();

        return new ProductDto(
                product.getId(),
                product.getSlug(),
                product.getTitle(),
                product.getPrice(),
                product.getOriginalPrice(),
                product.getDiscountPercentage(),
                product.getRating(),
                product.getImageUrl(),
                product.getCategory(),
                product.getDressStyle(),
                product.getSubCategory(),
                colorHexes,
                new ArrayList<>(product.getSizes())
        );
    }
}
