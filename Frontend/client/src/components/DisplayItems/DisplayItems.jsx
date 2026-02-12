import React, {useContext, useState} from 'react'
import './DisplayItems.css'
import {AppContext} from "../../context/AppContext.jsx";
import Item from "../Item/Item.jsx";
import SearchBox from "../SearchBox/searchBox.jsx";

const DisplayItems = ({selectedCatagory}) => {
    const {itemsData}=useContext(AppContext);
    const[searchText,setSearchText]=useState("");
    const filterdItems=itemsData.filter(item=>{
        // return item.name.toLowerCase().includes(searchText.toLowerCase());
        if(!selectedCatagory) return true;
            return item.catagoryId === selectedCatagory;
    }).filter(item=>item.name.toLowerCase().includes(searchText.toLowerCase()));
    return (
        <div className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className=""></div>
                <div>
                    <SearchBox onSearch={setSearchText}/>
                </div>
            </div>
            <div className="row g-3">
                {filterdItems.map((item, index) => (
                    <div key={index} className="col-md-4 col-sm-6">
                        <Item
                         itemName={item.name}
                        itemPrice={item.price}
                        itemImage={item.imgUrl}
                        itemId={item.id}
                        />
                    </div>
                ))}

            </div>
        </div>
    )
}
export default DisplayItems
