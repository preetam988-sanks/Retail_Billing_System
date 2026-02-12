import './Item.css'
import React, {useContext} from 'react'
import {AppContext} from "../../context/AppContext.jsx";



const Item = ({itemName,itemPrice,itemImage,itemId}) => {
    const{addToCart}=useContext(AppContext);
    const handleAddToCart = () => {
        addToCart({
            name:itemName,
            price:itemPrice,
            quantity:1,
            itemId:itemId,
        });
    }
    return (
        <div className="p-3 bg-dark rounded shadow-sh h-100 d-flex align-items-center item-card">
            <div style={{position:"relative", marginRight:"15px"}}>
                <img src={itemImage} alt={itemName} className="item-image"/>
            </div>
            <div className="flex-grow ms-2">
                <h6 className="mb-1 text-light">{itemName}</h6>
                <p className="mb-0 fw-bold textlight">₹{itemPrice}</p>
            </div>
            <div className="d-flex flex-column justify-content-between align-items-center ms-1"
            style={{height:'100%'}}>
                <i className="bi bi-cart-plus fs-4 text-warning"></i>

                    <button className="btn btn-success btn-sm" onClick={handleAddToCart}>
                        <i className="bi bi-plus"></i>
                    </button>

            </div>
        </div>
    )
}
export default Item
