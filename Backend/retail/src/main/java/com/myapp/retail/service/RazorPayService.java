package com.myapp.retail.service;

import com.myapp.retail.io.RazorPayOrderResponse;
import com.razorpay.RazorpayException;

public interface RazorPayService {
    RazorPayOrderResponse createOrder(Double amount, String currency) throws RazorpayException;
}
