package com.shopco.backend.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 150)
    private String slug;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private Integer price;

    @Column(name = "original_price")
    private Integer originalPrice;

    @Column(name = "discount_percentage")
    private Integer discountPercentage;

    @Column(nullable = false)
    private Double rating = 0.0;

    @Column(name = "image_url", nullable = false, length = 500)
    private String imageUrl;

    @Column(nullable = false, length = 50)
    private String category; // NEW_ARRIVALS | TOP_SELLING | RELATED

    @Column(name = "dress_style", nullable = false, length = 50)
    private String dressStyle; // CASUAL | FORMAL | PARTY | GYM

    @Column(name = "sub_category", nullable = false, length = 50)
    private String subCategory; // T-shirts | Shorts | Shirts | Hoodie | Jeans

    @Column(name = "default_size", nullable = false, length = 30)
    private String defaultSize = "Large";

    @Column(name = "total_reviews_count", nullable = false)
    private Integer totalReviewsCount = 451;

    @Column(name = "catalog_order", nullable = false)
    private Integer catalogOrder = 0;

    @Column(name = "created_at", nullable = false)
    private OffsetDateTime createdAt = OffsetDateTime.now();

    @ElementCollection
    @CollectionTable(name = "product_sizes", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "size_label", nullable = false, length = 30)
    private List<String> sizes = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "product_details", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "detail_text", nullable = false, length = 500)
    private List<String> detailsList = new ArrayList<>();

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("sortOrder ASC")
    private List<ProductImage> galleryImages = new ArrayList<>();

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("sortOrder ASC")
    private List<ProductColor> colors = new ArrayList<>();

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("sortOrder ASC")
    private List<ProductFaq> faqs = new ArrayList<>();

    public Product() {
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Integer getPrice() { return price; }
    public void setPrice(Integer price) { this.price = price; }

    public Integer getOriginalPrice() { return originalPrice; }
    public void setOriginalPrice(Integer originalPrice) { this.originalPrice = originalPrice; }

    public Integer getDiscountPercentage() { return discountPercentage; }
    public void setDiscountPercentage(Integer discountPercentage) { this.discountPercentage = discountPercentage; }

    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDressStyle() { return dressStyle; }
    public void setDressStyle(String dressStyle) { this.dressStyle = dressStyle; }

    public String getSubCategory() { return subCategory; }
    public void setSubCategory(String subCategory) { this.subCategory = subCategory; }

    public String getDefaultSize() { return defaultSize; }
    public void setDefaultSize(String defaultSize) { this.defaultSize = defaultSize; }

    public Integer getTotalReviewsCount() { return totalReviewsCount; }
    public void setTotalReviewsCount(Integer totalReviewsCount) { this.totalReviewsCount = totalReviewsCount; }

    public Integer getCatalogOrder() { return catalogOrder; }
    public void setCatalogOrder(Integer catalogOrder) { this.catalogOrder = catalogOrder; }

    public OffsetDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }

    public List<String> getSizes() { return sizes; }
    public void setSizes(List<String> sizes) { this.sizes = sizes; }

    public List<String> getDetailsList() { return detailsList; }
    public void setDetailsList(List<String> detailsList) { this.detailsList = detailsList; }

    public List<ProductImage> getGalleryImages() { return galleryImages; }
    public void setGalleryImages(List<ProductImage> galleryImages) { this.galleryImages = galleryImages; }

    public List<ProductColor> getColors() { return colors; }
    public void setColors(List<ProductColor> colors) { this.colors = colors; }

    public List<ProductFaq> getFaqs() { return faqs; }
    public void setFaqs(List<ProductFaq> faqs) { this.faqs = faqs; }
}
