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
@Table(name = "product_colors")
public class ProductColor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(name = "color_name", nullable = false, length = 60)
    private String colorName;

    @Column(name = "color_hex", nullable = false, length = 16)
    private String colorHex;

    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;

    public ProductColor() {
    }

    public ProductColor(Product product, String colorName, String colorHex, Integer sortOrder) {
        this.product = product;
        this.colorName = colorName;
        this.colorHex = colorHex;
        this.sortOrder = sortOrder;
    }

    public Long getId() { return id; }
    public Product getProduct() { return product; }
    public String getColorName() { return colorName; }
    public String getColorHex() { return colorHex; }
    public Integer getSortOrder() { return sortOrder; }
}
