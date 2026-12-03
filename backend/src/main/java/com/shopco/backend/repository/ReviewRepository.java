package com.shopco.backend.repository;

import com.shopco.backend.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByFeaturedTrueOrderByIdAsc();

    List<Review> findByProduct_SlugOrderByIsoDateDescIdDesc(String slug);
}
