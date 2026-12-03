package com.shopco.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "promo_codes")
public class PromoCode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(name = "discount_rate", nullable = false)
    private Double discountRate;

    @Column(nullable = false)
    private Boolean active = true;

    public PromoCode() {
    }

    public PromoCode(String code, Double discountRate, Boolean active) {
        this.code = code;
        this.discountRate = discountRate;
        this.active = active;
    }

    public Long getId() { return id; }
    public String getCode() { return code; }
    public Double getDiscountRate() { return discountRate; }
    public Boolean getActive() { return active; }
}
