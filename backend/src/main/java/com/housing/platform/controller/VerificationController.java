package com.housing.platform.controller;

import com.housing.platform.entity.User;
import com.housing.platform.entity.Property;
import com.housing.platform.repository.UserRepository;
import com.housing.platform.repository.PropertyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/verify")
@CrossOrigin(origins = "*")
public class VerificationController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PropertyRepository propertyRepository;

    @PostMapping("/user/{id}")
    public User verifyUser(@PathVariable Long id) {
        User user = userRepository.findById(id).orElseThrow();
        user.setVerified(true);
        return userRepository.save(user);
    }

    @PostMapping("/property/{id}")
    public Property verifyProperty(@PathVariable Long id) {
        Property property = propertyRepository.findById(id).orElseThrow();
        property.setVerified(true);
        return propertyRepository.save(property);
    }
}
