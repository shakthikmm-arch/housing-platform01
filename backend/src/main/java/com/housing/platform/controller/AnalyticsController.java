package com.housing.platform.controller;

import com.housing.platform.repository.BookingRepository;
import com.housing.platform.repository.SavedPropertyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "*")
public class AnalyticsController {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private SavedPropertyRepository savedPropertyRepository;

    @GetMapping("/owner/{ownerId}")
    public Map<String, Long> getOwnerAnalytics(@PathVariable Long ownerId) {
        // In real app, filter counts by owner's properties
        long totalBookings = bookingRepository.count();
        long totalSaves = savedPropertyRepository.count();
        
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalBookings", totalBookings);
        stats.put("totalSaves", totalSaves);
        return stats;
    }
}
