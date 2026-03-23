package com.housing.platform.controller;

import com.housing.platform.entity.Review;
import com.housing.platform.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @GetMapping("/property/{propertyId}")
    public List<Review> getReviewsByProperty(@PathVariable Long propertyId) {
        return reviewRepository.findByPropertyId(propertyId);
    }

    @PostMapping
    public Review addReview(@RequestBody Review review) {
        review.setCreatedAt(LocalDateTime.now());
        return reviewRepository.save(review);
    }
}
