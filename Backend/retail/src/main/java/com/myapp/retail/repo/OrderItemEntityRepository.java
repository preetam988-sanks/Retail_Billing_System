package com.myapp.retail.repo;

import com.myapp.retail.entity.orderItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemEntityRepository extends JpaRepository<orderItemEntity, Long> {

}
