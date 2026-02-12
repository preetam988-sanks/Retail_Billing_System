package com.myapp.retail.service.implementation;

import com.myapp.retail.io.OrderResponse;
import com.myapp.retail.io.RazorPayOrderResponse;
import com.myapp.retail.service.RazorPayService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@Service

@NoArgsConstructor
public class RazorPayServiceImpl implements RazorPayService {
    @Value("${razorpay.key.id}")
    private String razorpayKeyId;
    @Value("${razorpay.key.secret}")
    private String razorPayKeySecret;
    @Override
    public RazorPayOrderResponse createOrder(Double amount, String currency) throws RazorpayException {
        RazorpayClient razorPayClient=new RazorpayClient(razorpayKeyId,razorPayKeySecret);
        JSONObject OrderRequest = new JSONObject();
        OrderRequest.put("amount",amount*100);
        OrderRequest.put("currency",currency);
        OrderRequest.put("receipt","order_rcpid"+System.currentTimeMillis());
        OrderRequest.put("payment_capture",1);
        Order order=razorPayClient.orders.create(OrderRequest);
        return convertToResponse(order);
    }

    private RazorPayOrderResponse convertToResponse(Order order) {
       return RazorPayOrderResponse.builder()
                .id(order.get("id"))
                .entity(order.get("entity"))
                .amount(order.get("currency"))
                .status(order.get("status"))
                .created_At(order.get("created_at"))
                .receipt(order.get("receipt"))
                .build();
    }

}
