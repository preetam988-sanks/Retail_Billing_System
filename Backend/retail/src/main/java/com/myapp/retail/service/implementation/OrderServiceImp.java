package com.myapp.retail.service.implementation;

import com.myapp.retail.entity.OrderEntity;
import com.myapp.retail.entity.orderItemEntity;
import com.myapp.retail.io.*;
import com.myapp.retail.repo.OrderEntityRepository;
import com.myapp.retail.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class  OrderServiceImp implements OrderService {
    private final OrderEntityRepository orderEntityRepository;

    @Override
    public OrderResponse createOrder(OrderRequest request) {
        OrderEntity newOrder=convertToOrderEntity(request);
        PaymentDetails paymentDetails=new  PaymentDetails();
        paymentDetails.setStatus(newOrder.getPaymentMethod()== PaymentMethod.CASH?
                PaymentDetails.PaymentStatus.COMPLETED:PaymentDetails.PaymentStatus.PENDING
                );
        newOrder.setPaymentDetails(paymentDetails);
        List<orderItemEntity> orderItems= request.getCartItems().stream()
                .map(this::convertToOrderItemEntity)
                .collect(Collectors.toList());
        newOrder.setItems(orderItems);

newOrder=orderEntityRepository.save(newOrder);
 return convertToResponse(newOrder);
    }

    private OrderEntity convertToOrderEntity(OrderRequest request) {
       return OrderEntity.builder()
                .customerName(request.getCustomerName())
                .phoneNumber(request.getPhoneNumber())
                .subTotal(request.getSubTotal())
                .tax(request.getTax())
                .grandTotal(request.getGrandTotal())
                .paymentMethod(PaymentMethod.valueOf(request.getPaymentMethod()))
                .build();
    }

    private orderItemEntity     convertToOrderItemEntity(OrderRequest.OrderItemRequest request) {
        return orderItemEntity.builder()
                .itemId(request.getItemId())
                .name(request.getName())
                .price(Double.valueOf(request.getPrice()))
                .quantity(request.getQuantity())
                .build();
    }

    private OrderResponse convertToResponse(OrderEntity newOrder) {
         return OrderResponse.builder()
                .orderId(newOrder.getOrderId())
                .customerName(newOrder.getCustomerName())
                .phoneNumber(newOrder.getPhoneNumber())
                .subTotal(newOrder.getSubTotal())
                .tax(newOrder.getTax())
                .grandTotal(newOrder.getGrandTotal())
                .paymentMethod(newOrder.getPaymentMethod())
                .items(newOrder.getItems().stream()
                        .map(this::convertToItemResponse)
                        .collect(Collectors.toList()))
                 .paymentDetails(newOrder.getPaymentDetails())
                 .createdAt(newOrder.getCreatedAt())
                 .build();


    }

    private OrderResponse.OrderItemResponse convertToItemResponse(orderItemEntity request) {
       return OrderResponse.OrderItemResponse.builder()
                .itemId(request.getItemId())
                .name(request.getName())
                .price(String.valueOf(request.getPrice()))
                .quantity(request.getQuantity())
                .build();
    }

    @Override
    public void deleteOrder(String orderId) {
       OrderEntity existinOrderEntity= orderEntityRepository.findByOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("Order Not Found"));
          orderEntityRepository.delete(existinOrderEntity);
    }

    @Override
    public List<OrderResponse> getLatestOrders() {
        return orderEntityRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public OrderResponse verifyPayment(PaymentVerificationRequest request) {
       OrderEntity existingOrder=orderEntityRepository.findByOrderId(request.getOrderId())
               .orElseThrow(() -> new RuntimeException("Order Not Found"));
       if(!varifyRazorpaySignature(request.getRazorpayOrderId(),
               request.getRazorpayPaymentId(),
               request.getRazorpaySignature())){
       throw new RuntimeException("Payment varification failed");
       }
       PaymentDetails paymentDetails=existingOrder.getPaymentDetails();
       paymentDetails.setRazorpayOrderId(request.getRazorpayOrderId());
       paymentDetails.setRazorPaymentId( request.getRazorpayPaymentId());
       paymentDetails.setRazorpaySignature(request.getRazorpaySignature());
       paymentDetails.setStatus(PaymentDetails.PaymentStatus.COMPLETED);

       existingOrder=orderEntityRepository.save(existingOrder);
       return convertToResponse(existingOrder);

    }

    @Override
    public Double sumSalesByDate(LocalDate date) {
         return orderEntityRepository.sumSalesByDate(date);
    }

    @Override
    public Long countBYOrderDate(LocalDate date) {
        return orderEntityRepository.countByOrderDate(date);
    }

    @Override
    public List<OrderResponse> findRecentOrders() {
        return orderEntityRepository.findRecentOrders(PageRequest.of(0,5))
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    private boolean varifyRazorpaySignature(String razorpayOrderId, String razorpayPaymentId, String razorpaySignature) {
        return true;
    }
}
