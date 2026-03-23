package com.housing.platform.controller;

import com.housing.platform.entity.SavedProperty;
import com.housing.platform.repository.SavedPropertyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/saved")
@CrossOrigin(origins = "*")
public class SavedPropertyController {

    @Autowired
    private SavedPropertyRepository savedPropertyRepository;

    @GetMapping("/user/{userId}")
    public List<SavedProperty> getSavedProperties(@PathVariable Long userId) {
        return savedPropertyRepository.findByUserId(userId);
    }

    @PostMapping
    public SavedProperty saveProperty(@RequestBody SavedProperty savedProperty) {
        savedProperty.setSavedAt(LocalDateTime.now());
        return savedPropertyRepository.save(savedProperty);
    }

    @DeleteMapping("/user/{userId}/property/{propertyId}")
    public void unsaveProperty(@PathVariable Long userId, @PathVariable Long propertyId) {
        savedPropertyRepository.deleteByUserIdAndPropertyId(userId, propertyId);
    }
}
