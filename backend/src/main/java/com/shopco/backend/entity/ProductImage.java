package com.shopco.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "product_images")
public class ProductImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(name = "image_key", nullable = false, length = 60)
    private String imageKey;

    @Column(name = "thumb_url", nullable = false, length = 500)
    private String thumbUrl;

    @Column(name = "full_url", nullable = false, length = 500)
    private String fullUrl;

    @Column(nullable = false, length = 200)
    private String alt;

    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;

    public ProductImage() {
    }

    public ProductImage(Product product, String imageKey, String thumbUrl, String fullUrl, String alt, Integer sortOrder) {
        this.product = product;
        this.imageKey = imageKey;
        this.thumbUrl = thumbUrl;
        this.fullUrl = fullUrl;
        this.alt = alt;
        this.sortOrder = sortOrder;
    }

    public Long getId() { return id; }
    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }
    public String getImageKey() { return imageKey; }
    public String getThumbUrl() { return thumbUrl; }
    public String getFullUrl() { return fullUrl; }
    public String getAlt() { return alt; }
    public Integer getSortOrder() { return sortOrder; }
}
