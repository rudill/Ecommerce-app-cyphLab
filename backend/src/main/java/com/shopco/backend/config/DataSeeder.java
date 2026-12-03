package com.shopco.backend.config;

import com.shopco.backend.entity.Product;
import com.shopco.backend.entity.ProductColor;
import com.shopco.backend.entity.ProductFaq;
import com.shopco.backend.entity.ProductImage;
import com.shopco.backend.entity.PromoCode;
import com.shopco.backend.entity.Review;
import com.shopco.backend.repository.ProductRepository;
import com.shopco.backend.repository.PromoCodeRepository;
import com.shopco.backend.repository.ReviewRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final ReviewRepository reviewRepository;
    private final PromoCodeRepository promoCodeRepository;

    public DataSeeder(
            ProductRepository productRepository,
            ReviewRepository reviewRepository,
            PromoCodeRepository promoCodeRepository
    ) {
        this.productRepository = productRepository;
        this.reviewRepository = reviewRepository;
        this.promoCodeRepository = promoCodeRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seedProductsAndReviews();
        seedPromoCodes();
    }

    private void seedProductsAndReviews() {
        if (productRepository.count() > 0) {
            return;
        }

        List<String> standardSizes = List.of("Small", "Medium", "Large", "X-Large");
        List<String> standardDetails = List.of(
                "100% combed ring-spun organic cotton (240 GSM heavyweight jersey)",
                "Relaxed drop-shoulder silhouette with ribbed crew neckline",
                "Pre-shrunk and enzyme-washed for a soft, lived-in handfeel",
                "Machine wash cold inside out; tumble dry low"
        );

        Product tapeTshirt = createProduct(
                "t-shirt-with-tape-details", "T-shirt with Tape Details",
                120, null, null, 4.5, "/images/product-tape-tshirt.png",
                "NEW_ARRIVALS", "CASUAL", "T-shirts", 1,
                List.of("#000000", "#FFFFFF"), standardSizes, standardDetails
        );
        Product skinnyJeans = createProduct(
                "skinny-fit-jeans", "Skinny Fit Jeans",
                240, 260, 20, 3.5, "/images/product-skinny-jeans.png",
                "NEW_ARRIVALS", "CASUAL", "Jeans", 2,
                List.of("#063AF5", "#000000"), List.of("Small", "Medium", "Large", "X-Large", "XX-Large"), standardDetails
        );
        Product checkeredShirt = createProduct(
                "checkered-shirt", "Checkered Shirt",
                180, null, null, 4.5, "/images/product-checkered-shirt.png",
                "NEW_ARRIVALS", "CASUAL", "Shirts", 3,
                List.of("#F50606", "#063AF5", "#FFFFFF"), standardSizes, standardDetails
        );
        Product sleeveStripedTshirt = createProduct(
                "sleeve-striped-t-shirt", "Sleeve Striped T-shirt",
                130, 160, 30, 4.5, "/images/product-sleeve-striped-tshirt.png",
                "NEW_ARRIVALS", "CASUAL", "T-shirts", 4,
                List.of("#F57906", "#000000"), List.of("X-Small", "Small", "Medium", "Large", "X-Large"), standardDetails
        );

        Product verticalStripedShirt = createProduct(
                "vertical-striped-shirt", "Vertical Striped Shirt",
                212, 232, 20, 5.0, "/images/product-vertical-striped-shirt.png",
                "TOP_SELLING", "FORMAL", "Shirts", 5,
                List.of("#00C12B", "#000000"), List.of("Medium", "Large", "X-Large", "XX-Large", "3X-Large"), standardDetails
        );
        Product courageTshirt = createProduct(
                "courage-graphic-t-shirt", "Courage Graphic T-shirt",
                145, null, null, 4.0, "/images/product-courage-tshirt.png",
                "TOP_SELLING", "CASUAL", "T-shirts", 6,
                List.of("#F57906", "#06CAF5", "#F5DD06"), List.of("Small", "Medium", "Large", "X-Large", "4X-Large"), standardDetails
        );
        Product bermudaShorts = createProduct(
                "loose-fit-bermuda-shorts", "Loose Fit Bermuda Shorts",
                80, null, null, 3.0, "/images/product-bermuda-shorts.png",
                "TOP_SELLING", "CASUAL", "Shorts", 7,
                List.of("#063AF5", "#06CAF5"), standardSizes, standardDetails
        );
        Product fadedJeans = createProduct(
                "faded-skinny-jeans", "Faded Skinny Jeans",
                210, null, null, 4.5, "/images/product-faded-jeans.png",
                "TOP_SELLING", "CASUAL", "Jeans", 8,
                List.of("#000000", "#063AF5"), standardSizes, standardDetails
        );

        Product poloContrastTrims = createProduct(
                "polo-with-contrast-trims", "Polo with Contrast Trims",
                212, 242, 20, 4.0, "/images/product-polo-contrast-trims.png",
                "RELATED", "CASUAL", "T-shirts", 9,
                List.of("#063AF5", "#06CAF5", "#FFFFFF"), List.of("Medium", "Large", "X-Large"), standardDetails
        );
        Product gradientGraphicTshirt = createProduct(
                "gradient-graphic-t-shirt", "Gradient Graphic T-shirt",
                145, null, null, 3.5, "/images/product-gradient-graphic-tshirt.png",
                "RELATED", "CASUAL", "T-shirts", 10,
                List.of("#FFFFFF", "#F506A4", "#06CAF5"), standardSizes, standardDetails
        );
        Product poloTippingDetails = createProduct(
                "polo-with-tipping-details", "Polo with Tipping Details",
                180, null, null, 4.5, "/images/product-polo-tipping-details.png",
                "RELATED", "FORMAL", "T-shirts", 11,
                List.of("#F50606", "#000000", "#FFFFFF"), List.of("Medium", "Large", "X-Large", "XX-Large"), standardDetails
        );
        Product blackStripedTshirt = createProduct(
                "black-striped-t-shirt", "Black Striped T-shirt",
                120, 150, 30, 5.0, "/images/product-black-striped-tshirt.png",
                "RELATED", "CASUAL", "T-shirts", 12,
                List.of("#000000", "#FFFFFF", "#063AF5"), List.of("XX-Small", "X-Small", "Small", "Medium", "Large"), standardDetails
        );

        Product oneLife = new Product();
        oneLife.setSlug("one-life-graphic-t-shirt");
        oneLife.setTitle("One Life Graphic T-shirt");
        oneLife.setDescription(
                "This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style."
        );
        oneLife.setPrice(260);
        oneLife.setOriginalPrice(300);
        oneLife.setDiscountPercentage(40);
        oneLife.setRating(4.5);
        oneLife.setImageUrl("/images/pdp-one-life-main.png");
        oneLife.setCategory("TOP_SELLING");
        oneLife.setDressStyle("CASUAL");
        oneLife.setSubCategory("T-shirts");
        oneLife.setDefaultSize("Large");
        oneLife.setTotalReviewsCount(451);
        oneLife.setCatalogOrder(13);
        oneLife.setSizes(standardSizes);
        oneLife.setDetailsList(List.of(
                "100% combed ring-spun organic cotton (240 GSM heavyweight jersey)",
                "Relaxed drop-shoulder silhouette with ribbed crew neckline",
                "High-density puff and water-based screen print artwork on front and back",
                "Pre-shrunk and enzyme-washed for a soft, lived-in handfeel",
                "Machine wash cold inside out; tumble dry low"
        ));
        oneLife.getGalleryImages().add(new ProductImage(oneLife, "front", "/images/pdp-one-life-thumb-1.png", "/images/pdp-one-life-main.png", "One Life Graphic T-shirt front view", 0));
        oneLife.getGalleryImages().add(new ProductImage(oneLife, "back", "/images/pdp-one-life-thumb-2.png", "/images/pdp-one-life-thumb-2.png", "One Life Graphic T-shirt back print view", 1));
        oneLife.getGalleryImages().add(new ProductImage(oneLife, "model", "/images/pdp-one-life-thumb-3.png", "/images/pdp-one-life-thumb-3.png", "Model wearing One Life Graphic T-shirt", 2));
        oneLife.getColors().add(new ProductColor(oneLife, "Olive", "#4F4631", 0));
        oneLife.getColors().add(new ProductColor(oneLife, "Forest Green", "#314F4A", 1));
        oneLife.getColors().add(new ProductColor(oneLife, "Navy", "#31344F", 2));
        oneLife.getFaqs().add(new ProductFaq(oneLife, "How does the sizing fit?", "This tee features a slightly relaxed modern streetwear fit. Order your usual size for a clean drape, or size down if you prefer a closer trim.", 0));
        oneLife.getFaqs().add(new ProductFaq(oneLife, "Will the graphic print fade after washing?", "No. We use cured water-based and puff inks designed to stay crisp wash after wash when laundered cold inside out.", 1));
        oneLife.getFaqs().add(new ProductFaq(oneLife, "What is your return and exchange policy?", "Unworn items with original tags may be returned or exchanged within 30 days of delivery with free return shipping.", 2));

        productRepository.saveAll(List.of(
                tapeTshirt, skinnyJeans, checkeredShirt, sleeveStripedTshirt,
                verticalStripedShirt, courageTshirt, bermudaShorts, fadedJeans,
                poloContrastTrims, gradientGraphicTshirt, poloTippingDetails, blackStripedTshirt,
                oneLife
        ));

        // Featured Homepage Reviews
        reviewRepository.saveAll(List.of(
                createReview(null, "Sarah M.", 5.0, true, "\"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.”", true, "Posted on August 10, 2023", LocalDate.of(2023, 8, 10)),
                createReview(null, "Alex K.", 5.0, true, "\"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.”", true, "Posted on August 11, 2023", LocalDate.of(2023, 8, 11)),
                createReview(null, "James L.", 5.0, true, "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.”", true, "Posted on August 12, 2023", LocalDate.of(2023, 8, 12)),
                createReview(null, "Mooen", 5.0, true, "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.”", true, "Posted on August 13, 2023", LocalDate.of(2023, 8, 13)),
                createReview(null, "Elena R.", 5.0, true, "\"The fabric quality and tailored fit on every order have made Shop.co my go-to storefront. Shipping was fast and the sizing guide was spot on.”", true, "Posted on August 14, 2023", LocalDate.of(2023, 8, 14))
        ));

        // Product Detail Reviews for One Life Graphic T-shirt
        reviewRepository.saveAll(List.of(
                createReview(oneLife, "Samantha D.", 4.5, false, "\"I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt.\"", true, "Posted on August 14, 2023", LocalDate.of(2023, 8, 14)),
                createReview(oneLife, "Alex M.", 4.0, false, "\"The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.\"", true, "Posted on August 15, 2023", LocalDate.of(2023, 8, 15)),
                createReview(oneLife, "Ethan R.", 3.5, false, "\"This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt.\"", true, "Posted on August 16, 2023", LocalDate.of(2023, 8, 16)),
                createReview(oneLife, "Olivia P.", 4.0, false, "\"As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out.\"", true, "Posted on August 17, 2023", LocalDate.of(2023, 8, 17)),
                createReview(oneLife, "Liam K.", 4.0, false, "\"This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.\"", true, "Posted on August 18, 2023", LocalDate.of(2023, 8, 18)),
                createReview(oneLife, "Ava H.", 4.5, false, "\"I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.\"", true, "Posted on August 19, 2023", LocalDate.of(2023, 8, 19)),
                createReview(oneLife, "Noah B.", 5.0, false, "\"Heavyweight cotton feels substantial without being stiff. The olive tone pairs effortlessly with black denim and cargos.\"", true, "Posted on August 21, 2023", LocalDate.of(2023, 8, 21)),
                createReview(oneLife, "Maya T.", 4.5, false, "\"Bought the Large for an oversized look and it drapes cleanly right out of the package. Stitching and collar ribbing are super solid.\"", true, "Posted on August 23, 2023", LocalDate.of(2023, 8, 23))
        ));
    }

    private void seedPromoCodes() {
        if (promoCodeRepository.count() > 0) {
            return;
        }
        promoCodeRepository.saveAll(List.of(
                new PromoCode("SAVE20", 0.20, true),
                new PromoCode("SHOP20", 0.20, true),
                new PromoCode("SAVE30", 0.30, true),
                new PromoCode("WELCOME10", 0.10, true)
        ));
    }

    private Product createProduct(
            String slug,
            String title,
            Integer price,
            Integer originalPrice,
            Integer discountPercentage,
            Double rating,
            String imageUrl,
            String category,
            String dressStyle,
            String subCategory,
            Integer catalogOrder,
            List<String> colorHexes,
            List<String> sizes,
            List<String> detailsList
    ) {
        Product p = new Product();
        p.setSlug(slug);
        p.setTitle(title);
        p.setDescription(title + " is crafted from premium breathable materials, tailored for all-day comfort and effortless everyday styling.");
        p.setPrice(price);
        p.setOriginalPrice(originalPrice);
        p.setDiscountPercentage(discountPercentage);
        p.setRating(rating);
        p.setImageUrl(imageUrl);
        p.setCategory(category);
        p.setDressStyle(dressStyle);
        p.setSubCategory(subCategory);
        p.setDefaultSize("Large");
        p.setTotalReviewsCount(451);
        p.setCatalogOrder(catalogOrder);
        p.setSizes(sizes);
        p.setDetailsList(detailsList);

        p.getGalleryImages().add(new ProductImage(p, "main", imageUrl, imageUrl, title + " front view", 0));
        p.getGalleryImages().add(new ProductImage(p, "detail", imageUrl, imageUrl, title + " studio detail", 1));
        p.getGalleryImages().add(new ProductImage(p, "fit", imageUrl, imageUrl, title + " styled look", 2));

        for (int i = 0; i < colorHexes.size(); i++) {
            p.getColors().add(new ProductColor(p, colorNameForHex(colorHexes.get(i)), colorHexes.get(i), i));
        }
        p.getFaqs().add(new ProductFaq(p, "How does the sizing fit?", "True to size with a modern relaxed drape.", 0));
        p.getFaqs().add(new ProductFaq(p, "What is your return policy?", "30-day free returns and exchanges on unworn items.", 1));
        return p;
    }

    private String colorNameForHex(String hex) {
        return switch (hex.toUpperCase()) {
            case "#000000" -> "Black";
            case "#FFFFFF" -> "White";
            case "#063AF5" -> "Blue";
            case "#F50606" -> "Red";
            case "#00C12B" -> "Green";
            case "#F57906" -> "Orange";
            case "#06CAF5" -> "Cyan";
            case "#F5DD06" -> "Yellow";
            case "#F506A4" -> "Pink";
            default -> "Classic";
        };
    }

    private Review createReview(
            Product product,
            String customerName,
            Double rating,
            boolean featured,
            String comment,
            boolean verified,
            String postedAt,
            LocalDate isoDate
    ) {
        Review r = new Review();
        r.setProduct(product);
        r.setCustomerName(customerName);
        r.setRating(rating);
        r.setFeatured(featured);
        r.setComment(comment);
        r.setVerified(verified);
        r.setPostedAt(postedAt);
        r.setIsoDate(isoDate);
        return r;
    }
}
