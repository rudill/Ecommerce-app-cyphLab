package com.shopco.backend.controller;

import com.shopco.backend.dto.CheckoutRequest;
import com.shopco.backend.dto.CheckoutResponse;
import com.shopco.backend.dto.PromoCodeRequest;
import com.shopco.backend.dto.PromoCodeResponse;
import com.shopco.backend.service.CartCheckoutService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Cart & Orders", description = "Promo code validation and order checkout")
public class CartOrderController {

    private final CartCheckoutService cartCheckoutService;

    public CartOrderController(CartCheckoutService cartCheckoutService) {
        this.cartCheckoutService = cartCheckoutService;
    }

    @Operation(summary = "Validate promo code", description = "Validates a promo code (e.g. SAVE20, SAVE30, WELCOME10) and returns its discount rate.")
    @PostMapping("/cart/promo")
    public PromoCodeResponse validatePromo(@RequestBody PromoCodeRequest request) {
        return cartCheckoutService.validatePromoCode(request.code());
    }

    @Operation(summary = "Place checkout order", description = "Validates totals, applies optional promo discount, and persists an order with items.")
    @PostMapping("/orders/checkout")
    @ResponseStatus(HttpStatus.CREATED)
    public CheckoutResponse checkout(@Valid @RequestBody CheckoutRequest request) {
        return cartCheckoutService.placeOrder(request);
    }
}
