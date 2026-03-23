package com.housing.platform.service;

import org.springframework.stereotype.Service;
import java.util.logging.Logger;

@Service
public class NotificationService {
    private static final Logger logger = Logger.getLogger(NotificationService.class.getName());

    public void sendBookingNotification(String targetUser, String propertyName) {
        logger.info("REAL-TIME NOTIFICATION: User " + targetUser + " has a new booking request for " + propertyName);
    }

    public void sendVerificationSuccess(String username) {
        logger.info("REAL-TIME NOTIFICATION: User " + username + " is now verified!");
    }
}
