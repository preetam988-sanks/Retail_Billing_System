package com.myapp.retail.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.sql.Timestamp;
@Entity
@Table(name="tbl_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class ItemEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true,nullable = false)
    private String itemId;

    private String itemName;
    @Column(precision = 10,scale = 2)

    private BigDecimal itemPrice;
    private String description;
    @CreationTimestamp
    @Column(updatable = false)
    private Timestamp createdAt;
    @UpdateTimestamp
    private Timestamp updatedAt;
    @Column(length=1000)
    private String imgUrl;
    @ManyToOne
    @JoinColumn(name="catagory_id",nullable = false)
    @OnDelete(action = OnDeleteAction.RESTRICT)
    private CatagoryEntity catagory;
}
