package com.housing.platform.repository;

import com.housing.platform.entity.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.math.BigDecimal;

public interface PropertyRepository extends JpaRepository<Property, Long> {
    List<Property> findByLocationContainingIgnoreCase(String location);
    List<Property> findByType(String type);
    List<Property> findByPriceBetween(BigDecimal min, BigDecimal max);
    List<Property> findByTypeAndPriceBetween(String type, BigDecimal min, BigDecimal max);
}
