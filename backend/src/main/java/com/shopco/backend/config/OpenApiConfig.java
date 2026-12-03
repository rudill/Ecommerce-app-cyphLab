package com.shopco.backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI shopCoOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("SHOP.CO E-Commerce API")
                        .version("v1")
                        .description("REST API for the SHOP.CO Next.js storefront (products, categories, reviews, newsletter, promo codes, and orders).")
                        .contact(new Contact().name("SHOP.CO Engineering")));
    }
}
