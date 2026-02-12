import React from 'react'
import './ManageItems.css'
import UserForm from "../../components/userForm/UserForm.jsx";
import ItemList from "../../components/itemList/itemList.jsx";
import ItemForm from "../../components/itemForm/itemForm.jsx";

const ManageItems = () => {
    return (
        <div className="items-container text-light">
            <div className="left-column">
               <ItemForm/>
            </div>
            <div className="right-column">
                <ItemList />
            </div>
        </div>

    )
}
export default ManageItems
