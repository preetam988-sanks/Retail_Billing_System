package com.myapp.retail.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@Table(name="tbl_order_items")
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class orderItemEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(length = 100,unique = true)
    private String itemId;
    private String name;
    private Double price;
    private Integer quantity;
}
