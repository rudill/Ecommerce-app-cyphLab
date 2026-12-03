package com.shopco.backend.service;

import com.shopco.backend.dto.NewsletterRequest;
import com.shopco.backend.dto.NewsletterResponse;
import com.shopco.backend.entity.NewsletterSubscriber;
import com.shopco.backend.repository.NewsletterSubscriberRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class NewsletterService {

    private final NewsletterSubscriberRepository subscriberRepository;

    public NewsletterService(NewsletterSubscriberRepository subscriberRepository) {
        this.subscriberRepository = subscriberRepository;
    }

    @Transactional
    public NewsletterResponse subscribe(NewsletterRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        if (subscriberRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            return new NewsletterResponse(true, "You are already subscribed to our latest offers!");
        }

        subscriberRepository.save(new NewsletterSubscriber(normalizedEmail));
        return new NewsletterResponse(true, "Thanks for subscribing! Your 20% offer updates are on the way.");
    }
}
