package com.shopco.backend;

import com.jayway.jsonpath.JsonPath;
import com.shopco.backend.entity.Order;
import com.shopco.backend.repository.OrderRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import static org.hamcrest.Matchers.emptyOrNullString;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.startsWith;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("test")
class ShopCoApiIntegrationTests {

    @Autowired
    private WebApplicationContext webApplicationContext;

    @Autowired
    private OrderRepository orderRepository;

    private MockMvc mockMvc;

    @BeforeEach
    void setup() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    @Test
    void homepageEndpointsReturnSeededCatalogAndReviews() throws Exception {
        mockMvc.perform(get("/api/v1/products/new-arrivals"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(4)))
                .andExpect(jsonPath("$[0].slug", is("t-shirt-with-tape-details")));

        mockMvc.perform(get("/api/v1/products/top-selling"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(4)))
                .andExpect(jsonPath("$[0].slug", is("vertical-striped-shirt")));

        mockMvc.perform(get("/api/v1/reviews/featured"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)))
                .andExpect(jsonPath("$[0].customerName", is("Sarah M.")));
    }

    @Test
    void categoryAndSearchEndpointsFilterAndSortProducts() throws Exception {
        mockMvc.perform(get("/api/v1/products/search").param("q", "Jeans"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));

        mockMvc.perform(get("/api/v1/products")
                        .param("category", "casual")
                        .param("subCategory", "T-shirts")
                        .param("sortBy", "price_asc")
                        .param("page", "1")
                        .param("pageSize", "9"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items[0].price", is(120)))
                .andExpect(jsonPath("$.page", is(1)));
    }

    @Test
    void productDetailRelatedAndReviewsEndpointsWorkEndToEnd() throws Exception {
        mockMvc.perform(get("/api/v1/products/one-life-graphic-t-shirt"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title", is("One Life Graphic T-shirt")))
                .andExpect(jsonPath("$.discountPercentage", is(40)))
                .andExpect(jsonPath("$.colors", hasSize(3)))
                .andExpect(jsonPath("$.galleryImages", hasSize(3)));

        mockMvc.perform(get("/api/v1/products/one-life-graphic-t-shirt/related"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(4)));

        mockMvc.perform(get("/api/v1/products/one-life-graphic-t-shirt/reviews"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(8)))
                .andExpect(jsonPath("$[0].customerName", is("Maya T.")));

        mockMvc.perform(post("/api/v1/products/one-life-graphic-t-shirt/reviews")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "customerName": "Jordan P.",
                                  "rating": 5.0,
                                  "comment": "Crisp heavyweight fabric and clean fit."
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.customerName", is("Jordan P.")))
                .andExpect(jsonPath("$.verified", is(true)));

        mockMvc.perform(get("/api/v1/products/one-life-graphic-t-shirt/reviews"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].customerName", is("Jordan P.")));
    }

    @Test
    void newsletterPromoAndCheckoutEndpointsPersistCorrectly() throws Exception {
        mockMvc.perform(post("/api/v1/newsletter/subscribe")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                { "email": "shopper@example.com" }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.subscribed", is(true)));

        mockMvc.perform(post("/api/v1/cart/promo")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                { "code": "SAVE20" }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.valid", is(true)))
                .andExpect(jsonPath("$.discountRate", is(0.2)));

        mockMvc.perform(post("/api/v1/orders/checkout")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "items": [
                                    {
                                      "productId": 1,
                                      "slug": "gradient-graphic-t-shirt",
                                      "title": "Gradient Graphic T-shirt",
                                      "price": 145,
                                      "imageUrl": "/images/product-gradient-graphic-tshirt.png",
                                      "colorName": "White",
                                      "colorHex": "#FFFFFF",
                                      "size": "Large",
                                      "quantity": 1
                                    }
                                  ],
                                  "promoCode": "SAVE20"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success", is(true)))
                .andExpect(jsonPath("$.orderNumber", startsWith("SHP-")));
    }

    @Test
    void openApiAndSwaggerUiEndpointsAreServed() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.info.title", is("SHOP.CO E-Commerce API")))
                .andExpect(jsonPath("$.info.version", is("v1")));

        mockMvc.perform(get("/swagger-ui/index.html"))
                .andExpect(status().isOk());
    }

    @Test
    @Transactional
    void checkoutEnforcesAuthoritativeDatabasePrices() throws Exception {
        MvcResult result = mockMvc.perform(post("/api/v1/orders/checkout")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "items": [
                                    {
                                      "productId": 9999,
                                      "slug": "gradient-graphic-t-shirt",
                                      "title": "Tampered Title",
                                      "price": 1,
                                      "imageUrl": "/images/product-gradient-graphic-tshirt.png",
                                      "colorName": "White",
                                      "colorHex": "#FFFFFF",
                                      "size": "Large",
                                      "quantity": 2
                                    }
                                  ],
                                  "promoCode": "SAVE20"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success", is(true)))
                .andExpect(jsonPath("$.orderNumber", startsWith("SHP-")))
                .andReturn();

        String responseJson = result.getResponse().getContentAsString();
        String orderNumber = JsonPath.read(responseJson, "$.orderNumber");

        Order savedOrder = orderRepository.findByOrderNumber(orderNumber).orElseThrow();
        assertEquals(290, savedOrder.getSubtotal());
        assertEquals(58, savedOrder.getDiscountAmount());
        assertEquals(15, savedOrder.getDeliveryFee());
        assertEquals(247, savedOrder.getTotal());
        assertTrue(!savedOrder.getItems().isEmpty());
        assertEquals(145, savedOrder.getItems().get(0).getUnitPrice());

        mockMvc.perform(post("/api/v1/orders/checkout")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "items": [
                                    {
                                      "productId": 999999,
                                      "slug": "non-existent-item",
                                      "title": "Ghost Item",
                                      "price": 10,
                                      "imageUrl": "/images/none.png",
                                      "colorName": "Black",
                                      "colorHex": "#000000",
                                      "size": "Large",
                                      "quantity": 1
                                    }
                                  ],
                                  "promoCode": ""
                                }
                                """))
                .andExpect(status().isBadRequest());
    }

    @Test
    void errorResponsesUseConsistentStructuredJson() throws Exception {
        mockMvc.perform(get("/api/v1/products/does-not-exist-slug"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status", is(404)))
                .andExpect(jsonPath("$.message", not(emptyOrNullString())))
                .andExpect(jsonPath("$.error", not(emptyOrNullString())));

        mockMvc.perform(post("/api/v1/orders/checkout")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{bad json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.message", is("Malformed JSON request body")));
    }
}
