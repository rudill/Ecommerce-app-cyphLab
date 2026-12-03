package com.shopco.backend.dto;

public record NewsletterResponse(
        boolean subscribed,
        String message
) {
}
