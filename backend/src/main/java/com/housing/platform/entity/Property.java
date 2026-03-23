package com.housing.platform.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "properties")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Property {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String location;
    private String type; // PG, Flat, Room
    private BigDecimal price;
    @Builder.Default
    private boolean available = true;

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;

    private String imageUrl;
    private boolean verified;
}
