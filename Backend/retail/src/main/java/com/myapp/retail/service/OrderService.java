package com.myapp.retail.service;

import com.myapp.retail.io.OrderRequest;
import com.myapp.retail.io.OrderResponse;
import com.myapp.retail.io.PaymentVerificationRequest;
import org.springframework.data.domain.Pageable;



import java.time.LocalDate;
import java.util.List;

public interface OrderService {
    OrderResponse createOrder(OrderRequest request);
    void deleteOrder(String orderId);
    List<OrderResponse> getLatestOrders();

     OrderResponse verifyPayment(PaymentVerificationRequest request);

    Double sumSalesByDate(LocalDate date);
    Long countBYOrderDate(LocalDate date);

    List<OrderResponse>findRecentOrders();
}
