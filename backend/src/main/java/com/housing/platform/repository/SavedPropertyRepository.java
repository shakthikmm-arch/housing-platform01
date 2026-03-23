package com.housing.platform.repository;

import com.housing.platform.entity.SavedProperty;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SavedPropertyRepository extends JpaRepository<SavedProperty, Long> {
    List<SavedProperty> findByUserId(Long userId);
    void deleteByUserIdAndPropertyId(Long userId, Long propertyId);
    boolean existsByUserIdAndPropertyId(Long userId, Long propertyId);
    Long countByPropertyId(Long propertyId);
}
