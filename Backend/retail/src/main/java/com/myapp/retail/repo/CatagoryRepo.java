package com.myapp.retail.repo;

import com.myapp.retail.entity.CatagoryEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CatagoryRepo extends JpaRepository<CatagoryEntity,Long> {
   Optional<CatagoryEntity> findByCatagoryId(String catagoryId);
}
