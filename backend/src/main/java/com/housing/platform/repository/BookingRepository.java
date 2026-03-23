package com.housing.platform.repository;

import com.housing.platform.entity.Booking;
import com.housing.platform.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findBySeeker(User seeker);
    List<Booking> findByProperty_Owner(User owner);
    Long countByPropertyId(Long propertyId);
}
