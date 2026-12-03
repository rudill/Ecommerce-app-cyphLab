package com.shopco.backend.controller;

import com.shopco.backend.dto.ReviewDto;
import com.shopco.backend.service.ReviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/reviews")
@Tag(name = "Reviews", description = "Featured homepage customer testimonials")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @Operation(summary = "Get featured reviews", description = "Returns featured verified reviews displayed on the homepage.")
    @GetMapping("/featured")
    public List<ReviewDto> getFeaturedReviews() {
        return reviewService.getFeaturedReviews();
    }
}
