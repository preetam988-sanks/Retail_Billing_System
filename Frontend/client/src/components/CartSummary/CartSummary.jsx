import React, { useContext, useState } from 'react'
import './CartSummary.css'
import { AppContext } from "../../context/AppContext.jsx";
import ReceiptPopup from "../ReceiptPopup/ReceiptPopup.jsx";
import { deleteOrder, createOrder } from "../../service/orderService.js";
import toast from "react-hot-toast";
import { createRazorpayOrder, verifyPayment } from "../../service/PaymentService.js";
import { AppConstants } from "../../Util/Constants.js";
import cartItems from "../CartItems/CartItems.jsx";

const CartSummary = ({ customerName, mobileNumber, setMobileNumber, setcustomerName }) => {
    const { cartItem, clearCart } = useContext(AppContext);
    const [orderDetails, setOrderDetails] = useState(null);
    const [showPopup, setShowPopup] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentDone, setPaymentDone] = useState(false);

    const totalAmount = cartItem.reduce((total, item) => total + item.price * item.quantity, 0);
    const tax = totalAmount * 0.1;
    const grandTotal = totalAmount + tax;

    const clearAll = () => {
        setcustomerName("");
        setMobileNumber("");
        clearCart();
        setOrderDetails(null);
        setPaymentDone(false);
    }

    const placeOrder = () => {
        toast.success("Order successfully placed!");
        setShowPopup(true);
        clearAll();
    }

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    }

    const deleteOrderOnFailure = async (orderId) => {
        try {
            await deleteOrder(orderId);
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong!");
        }
    }

    const completPayment = async (paymentMode) => {
        if (!customerName || !mobileNumber) {
            toast.error("Please fill out the customer Details!");
            return;
        }
        if (cartItem.length === 0) {
            toast.error("Your cart is empty!");
            return;
        }

        const orderData = {
            customerName,
            phoneNumber: mobileNumber,
            cartItems: cartItem.map(item => ({
                itemId: item.itemId,
                name: item.name,
                price: item.price.toString(),
                quantity: item.quantity
            })),
            subTotal: totalAmount,
            tax,
            grandTotal,
            paymentMethod: paymentMode.toUpperCase()
        }

        setIsProcessing(true);
        try {
            const response = await createOrder(orderData)
            if (response.status === 201 && paymentMode === 'cash') {
                toast.success("Your order has been SELECTED TO Pay ON DELIVERY");
                setOrderDetails(response.data);
                setPaymentDone(true);
            }
            else if (response.status === 201 && paymentMode === 'upi') {
                const razorpayLoaded = await loadRazorpayScript();
                if (!razorpayLoaded) {
                    toast.error('Unable to load Razorpay');
                    await deleteOrderOnFailure(response.data.orderId);
                    return;
                }
                const razorpayResponse = await createRazorpayOrder({ amount: grandTotal, currency: 'INR' });

                const options = {
                    key: AppConstants.RAZORPAY_KEY_ID,
                    amount: razorpayResponse.data.amount,
                    currency: razorpayResponse.data.currency,
                    order_id: razorpayResponse.data.order_id,
                    name: "MY RETAIL SHOP",
                    description: "ORDER PAYMENT",
                    handler: async function (response) {
                        await verifyPaymentHandler(response, orderData);
                    },
                    prefill: {
                        name: customerName,
                        contact: mobileNumber
                    },
                    theme: {
                        color: "#3399cc"
                    },
                    modal: {
                        ondismiss: async () => {
                            await deleteOrderOnFailure(response.data.order_id);
                            toast.error("Payment Cancelled");
                        }
                    }
                }
                const rzp = new window.Razorpay(options);
                rzp.on("payment.failed", async (response) => {
                    await deleteOrderOnFailure(razorpayResponse.data.order_id);
                    toast.error("Payment failed");
                    console.log(response.error.description);
                });
                rzp.open();
            }
        } catch (error) {
            console.log(error);
            toast.error("Payment Processing failed.");
        } finally {
            setIsProcessing(false);
        }
    }

    const verifyPaymentHandler = async (response, saveOrder) => {
        const paymentData = {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
            orderId: saveOrder.orderId,
        };
        try {
            const paymentResponse = await verifyPayment(paymentData);
            if (paymentResponse.status === 201) {
                toast.success("Your order has been successfully Verified");
                setOrderDetails({
                    ...saveOrder,
                    paymentDetails: {
                        razorpayOrderId: response.razorpay_order_id,
                        razorpayPaymentId: response.razorpay_payment_id,
                        razorpaySignature: response.razorpay_signature,
                    },
                });
                setPaymentDone(true);
            } else {
                toast.error("Payment processing failed");
            }
        } catch (error) {
            console.log(error);
            toast.error("Payment failed.");
        }
    }

    return (
        <div className="mt-2">
            <div className="cart-summary-details">
                <div className="d-flex justify-content-between mb-2">
                    <span className="text-light">Item:</span>
                    <span className="text-light">₹ {totalAmount.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                    <span className="text-light">Indian TAX(10%)</span>
                    <span className="text-light">₹ {tax.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-4">
                    <span className="text-light">Total</span>
                    <span className="text-light">₹ {grandTotal.toFixed(2)}</span>
                </div>
            </div>

            <div className="d-flex gap-3">
                <button className="btn btn-success flex-grow-1" onClick={() => completPayment('cash')} disabled={isProcessing}>
                    {isProcessing ? "Processing..." : "Cash"}
                </button>
                <button className="btn btn-primary flex-grow-1" onClick={() => completPayment('upi')} disabled={isProcessing}>
                    {isProcessing ? "Processing..." : "UPI"}
                </button>
            </div>

            <div className="d-flex gap-3 mt-2">
                <button className="btn btn-warning flex-grow-1"
                        onClick={placeOrder}
                        disabled={isProcessing || !paymentDone}>
                    Place Order
                </button>
            </div>

            {showPopup && <ReceiptPopup orderDetails={orderDetails} />}
        </div>
    )
}

export default CartSummary
