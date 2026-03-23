package com.housing.platform.controller;

import com.housing.platform.entity.Property;
import com.housing.platform.repository.PropertyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/properties")
@CrossOrigin(origins = "http://localhost:5173")
public class PropertyController {

    @Autowired
    private PropertyRepository propertyRepository;

    @GetMapping
    public List<Property> getProperties(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) java.math.BigDecimal minPrice,
            @RequestParam(required = false) java.math.BigDecimal maxPrice) {
        
        if (type != null && minPrice != null && maxPrice != null) {
            return propertyRepository.findByTypeAndPriceBetween(type, minPrice, maxPrice);
        } else if (minPrice != null && maxPrice != null) {
            return propertyRepository.findByPriceBetween(minPrice, maxPrice);
        } else if (type != null) {
            return propertyRepository.findByType(type);
        }
        return propertyRepository.findAll();
    }

    @PostMapping
    public Property createProperty(@RequestBody Property property) {
        return propertyRepository.save(property);
    }
}
