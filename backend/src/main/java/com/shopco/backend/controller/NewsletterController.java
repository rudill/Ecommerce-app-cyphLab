package com.shopco.backend.controller;

import com.shopco.backend.dto.NewsletterRequest;
import com.shopco.backend.dto.NewsletterResponse;
import com.shopco.backend.service.NewsletterService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/newsletter")
@Tag(name = "Newsletter", description = "Newsletter subscription endpoints")
public class NewsletterController {

    private final NewsletterService newsletterService;

    public NewsletterController(NewsletterService newsletterService) {
        this.newsletterService = newsletterService;
    }

    @Operation(summary = "Subscribe to newsletter", description = "Registers an email address for promotional offers.")
    @PostMapping("/subscribe")
    public NewsletterResponse subscribe(@Valid @RequestBody NewsletterRequest request) {
        return newsletterService.subscribe(request);
    }
}
