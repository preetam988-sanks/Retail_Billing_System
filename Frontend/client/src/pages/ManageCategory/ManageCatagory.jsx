import React from 'react'
import './ManageCatagory.css'

import CatagoryForm from "../../components/CatagoryForm/CatagoryForm.jsx";
import CatagoryList from "../../components/CatagoryList/catagoryList.jsx";
const ManageCatagory = () => {
    return (
        <div className="catagory-container text-light">
            <div className="left-column">
                <CatagoryForm />
            </div>
            <div className="right-column">
                <CatagoryList />
            </div>
        </div>

    )
}
export default ManageCatagory
