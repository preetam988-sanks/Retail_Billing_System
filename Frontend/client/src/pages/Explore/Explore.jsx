import React, {useContext, useState} from 'react'
import './explore.css'
import {AppContext} from "../../context/AppContext.jsx";
import DisplayCatagory from "../../components/displayCatagory/displayCatagory.jsx";
import DisplayItems from "../../components/DisplayItems/DisplayItems.jsx";
import CustomerForm from "../../components/CustomerForm/CustomerForm.jsx";
import CartItems from "../../components/CartItems/CartItems.jsx";
import CartSummary from "../../components/CartSummary/CartSummary.jsx";
const Explore = () => {
    const { catagories }=useContext(AppContext);
    const[selectedCatagories,setSelectedCatagories]=useState("");
    const[customerName, setCustomerName]=useState("");
    const[mobileNumber, setMobileNumber]=useState("");
    return (
        <div className="explore-container text-light">
            <div className="left-column">
                <div className="first-row" style={{overflowY:'auto'}}>
                    <DisplayCatagory catagories={catagories}
                    selectedCatagory={selectedCatagories}
                    setSelectedCatagory={setSelectedCatagories}/>
                </div>
                <hr className="horzontal-line"></hr>
                <div className="second-row" style={{overflowY:'auto'}}>
                    <DisplayItems selectedCatagory={selectedCatagories}/>
                </div>
            </div>
            <div className="right-column d-flex d-flex-column">
                <div className="customer-form-container">
                    <CustomerForm customerName={customerName}
                                   mobileNumber={mobileNumber}
                                   setMobileNumber={setMobileNumber}
                                    setcustomerName={setCustomerName}/>
                </div>
                <hr className="my-3 text-light"/>
                <div className="cart-items-container" style={{height:'55%',overflowY:'auto'}}>
                    <CartItems/>
                </div>
                <div className="cart-summary-container" style={{height:'30%'}}>
                    <CartSummary
                        customerName={customerName}
                        mobileNumber={mobileNumber}
                        setMobileNumber={setMobileNumber}
                        setcustomerName={setCustomerName}/>
                </div>
            </div>
        </div>
    )
}
export default Explore
