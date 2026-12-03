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
@Table(name = "product_faqs")
public class ProductFaq {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(nullable = false, length = 300)
    private String question;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String answer;

    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;

    public ProductFaq() {
    }

    public ProductFaq(Product product, String question, String answer, Integer sortOrder) {
        this.product = product;
        this.question = question;
        this.answer = answer;
        this.sortOrder = sortOrder;
    }

    public Long getId() { return id; }
    public Product getProduct() { return product; }
    public String getQuestion() { return question; }
    public String getAnswer() { return answer; }
    public Integer getSortOrder() { return sortOrder; }
}
