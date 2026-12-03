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
@Table(name = "order_items")
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    @Column(name = "product_id", nullable = false)
    private Long productId;

    @Column(name = "product_title", nullable = false, length = 200)
    private String productTitle;

    @Column(name = "color_name", nullable = false, length = 60)
    private String colorName;

    @Column(name = "size_label", nullable = false, length = 30)
    private String sizeLabel;

    @Column(name = "unit_price", nullable = false)
    private Integer unitPrice;

    @Column(nullable = false)
    private Integer quantity;

    public OrderItem() {
    }

    public OrderItem(
            Order order,
            Long productId,
            String productTitle,
            String colorName,
            String sizeLabel,
            Integer unitPrice,
            Integer quantity
    ) {
        this.order = order;
        this.productId = productId;
        this.productTitle = productTitle;
        this.colorName = colorName;
        this.sizeLabel = sizeLabel;
        this.unitPrice = unitPrice;
        this.quantity = quantity;
    }

    public Long getId() { return id; }
    public Order getOrder() { return order; }
    public Long getProductId() { return productId; }
    public String getProductTitle() { return productTitle; }
    public String getColorName() { return colorName; }
    public String getSizeLabel() { return sizeLabel; }
    public Integer getUnitPrice() { return unitPrice; }
    public Integer getQuantity() { return quantity; }
}
