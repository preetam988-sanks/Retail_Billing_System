package com.myapp.retail.repo;

import com.myapp.retail.entity.ItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ItemRepo extends JpaRepository<ItemEntity,Long> {
     Optional<ItemEntity> findByItemId(String id);
     Integer countByCatagoryId(Long id);
}
