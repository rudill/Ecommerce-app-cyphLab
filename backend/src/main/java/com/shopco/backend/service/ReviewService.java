package com.shopco.backend.service;

import com.shopco.backend.dto.CreateReviewRequest;
import com.shopco.backend.dto.ProductReviewDto;
import com.shopco.backend.dto.ReviewDto;
import com.shopco.backend.entity.Product;
import com.shopco.backend.entity.Review;
import com.shopco.backend.repository.ProductRepository;
import com.shopco.backend.repository.ReviewRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;

@Service
@Transactional(readOnly = true)
public class ReviewService {

    private static final DateTimeFormatter DISPLAY_DATE =
            DateTimeFormatter.ofPattern("MMMM d, yyyy", Locale.ENGLISH);

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;

    public ReviewService(ReviewRepository reviewRepository, ProductRepository productRepository) {
        this.reviewRepository = reviewRepository;
        this.productRepository = productRepository;
    }

    public List<ReviewDto> getFeaturedReviews() {
        return reviewRepository.findByFeaturedTrueOrderByIdAsc()
                .stream()
                .map(r -> new ReviewDto(
                        r.getId(),
                        r.getCustomerName(),
                        r.getRating(),
                        r.getVerified(),
                        r.getComment()
                ))
                .toList();
    }

    public List<ProductReviewDto> getReviewsForProduct(String slug) {
        List<Review> productReviews = reviewRepository.findByProduct_SlugOrderByIsoDateDescIdDesc(slug);
        if (productReviews.isEmpty()) {
            productReviews = reviewRepository.findByProduct_SlugOrderByIsoDateDescIdDesc("one-life-graphic-t-shirt");
        }
        return productReviews.stream().map(this::toProductReviewDto).toList();
    }

    @Transactional
    public ProductReviewDto addReview(String slug, CreateReviewRequest request) {
        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found: " + slug
                ));

        LocalDate today = LocalDate.now();
        String trimmedComment = request.comment().trim();
        String quoted = trimmedComment.startsWith("\"") ? trimmedComment : "\"" + trimmedComment + "\"";

        Review review = new Review();
        review.setProduct(product);
        review.setCustomerName(request.customerName().trim());
        review.setRating(request.rating());
        review.setVerified(true);
        review.setFeatured(false);
        review.setComment(quoted);
        review.setIsoDate(today);
        review.setPostedAt("Posted on " + today.format(DISPLAY_DATE));

        Review saved = reviewRepository.save(review);
        product.setTotalReviewsCount(product.getTotalReviewsCount() + 1);
        productRepository.save(product);

        return toProductReviewDto(saved);
    }

    private ProductReviewDto toProductReviewDto(Review r) {
        return new ProductReviewDto(
                r.getId(),
                r.getCustomerName(),
                r.getRating(),
                r.getVerified(),
                r.getComment(),
                r.getPostedAt(),
                r.getIsoDate().toString()
        );
    }
}
