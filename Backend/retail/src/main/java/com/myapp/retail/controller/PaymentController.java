package com.myapp.retail.controller;

import com.myapp.retail.io.OrderResponse;
import com.myapp.retail.io.PaymentRequest;
import com.myapp.retail.io.PaymentVerificationRequest;
import com.myapp.retail.io.RazorPayOrderResponse;
import com.myapp.retail.service.OrderService;
import com.myapp.retail.service.RazorPayService;
import com.razorpay.RazorpayException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/payments")
@RequiredArgsConstructor
public class PaymentController {
    private final RazorPayService razorPayService;
    private final OrderService orderService;

    @PostMapping("/create_order")
    @ResponseStatus(HttpStatus.CREATED)
    public RazorPayOrderResponse createRazorPayOrder(@RequestBody PaymentRequest request) throws RazorpayException {
        return razorPayService.createOrder(request.getAmount(), request.getCurrency());
    }
    @PostMapping("/verify")
    public OrderResponse verifyPayments(@RequestBody PaymentVerificationRequest request){
       return orderService.verifyPayment(request);
    }

}
