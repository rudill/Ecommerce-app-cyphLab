package com.shopco.backend.repository;

import com.shopco.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long> {

    Optional<Product> findBySlug(String slug);

    List<Product> findByCategoryOrderByCatalogOrderAsc(String category);

    List<Product> findAllByOrderByCatalogOrderAsc();

    @Query("""
            SELECT p FROM Product p
            WHERE LOWER(p.title) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(p.dressStyle) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(p.category) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(p.subCategory) LIKE LOWER(CONCAT('%', :q, '%'))
            ORDER BY p.catalogOrder ASC
            """)
    List<Product> searchByQuery(@Param("q") String q);
}
