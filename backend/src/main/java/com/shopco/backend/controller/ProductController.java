package com.shopco.backend.controller;

import com.shopco.backend.dto.CreateReviewRequest;
import com.shopco.backend.dto.PaginatedProductsDto;
import com.shopco.backend.dto.ProductDetailDto;
import com.shopco.backend.dto.ProductDto;
import com.shopco.backend.dto.ProductReviewDto;
import com.shopco.backend.service.ProductService;
import com.shopco.backend.service.ReviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@Tag(name = "Products", description = "Catalog browsing, search, product details, and product reviews")
public class ProductController {

    private final ProductService productService;
    private final ReviewService reviewService;

    public ProductController(ProductService productService, ReviewService reviewService) {
        this.productService = productService;
        this.reviewService = reviewService;
    }

    @Operation(summary = "Get new arrivals", description = "Returns the featured New Arrivals products for the homepage.")
    @GetMapping("/new-arrivals")
    public List<ProductDto> getNewArrivals() {
        return productService.getNewArrivals();
    }

    @Operation(summary = "Get top selling products", description = "Returns the featured Top Selling products for the homepage.")
    @GetMapping("/top-selling")
    public List<ProductDto> getTopSelling() {
        return productService.getTopSelling();
    }

    @Operation(summary = "Search products", description = "Searches products by title, dress style, category, or subcategory.")
    @GetMapping("/search")
    public List<ProductDto> searchProducts(@RequestParam(name = "q", defaultValue = "") String query) {
        return productService.searchProducts(query);
    }

    @Operation(summary = "Browse category catalog", description = "Returns filtered, sorted, and paginated products for category pages.")
    @GetMapping
    public PaginatedProductsDto getCategoryProducts(
            @RequestParam(name = "category", defaultValue = "casual") String category,
            @RequestParam(name = "subCategory", required = false) String subCategory,
            @RequestParam(name = "minPrice", required = false) Integer minPrice,
            @RequestParam(name = "maxPrice", required = false) Integer maxPrice,
            @RequestParam(name = "color", required = false) String color,
            @RequestParam(name = "size", required = false) String size,
            @RequestParam(name = "dressStyle", required = false) String dressStyle,
            @RequestParam(name = "sortBy", defaultValue = "popular") String sortBy,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "pageSize", defaultValue = "9") int pageSize
    ) {
        return productService.getCategoryProducts(
                category, subCategory, minPrice, maxPrice, color, size, dressStyle, sortBy, page, pageSize
        );
    }

    @Operation(summary = "Get product detail by slug", description = "Returns full product details including gallery images, color swatches, sizes, specs, and FAQs.")
    @GetMapping("/{slug}")
    public ProductDetailDto getProductBySlug(@PathVariable String slug) {
        return productService.getProductBySlug(slug);
    }

    @Operation(summary = "Get related products", description = "Returns up to 4 related products for the 'You Might Also Like' section.")
    @GetMapping("/{slug}/related")
    public List<ProductDto> getRelatedProducts(@PathVariable String slug) {
        return productService.getRelatedProducts(slug);
    }

    @Operation(summary = "Get product reviews", description = "Returns customer reviews for a product.")
    @GetMapping("/{slug}/reviews")
    public List<ProductReviewDto> getProductReviews(@PathVariable String slug) {
        return reviewService.getReviewsForProduct(slug);
    }

    @Operation(summary = "Submit product review", description = "Persists a new customer review for a product.")
    @PostMapping("/{slug}/reviews")
    @ResponseStatus(HttpStatus.CREATED)
    public ProductReviewDto createProductReview(
            @PathVariable String slug,
            @Valid @RequestBody CreateReviewRequest request
    ) {
        return reviewService.addReview(slug, request);
    }
}
