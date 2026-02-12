import React from 'react'
import './displayCatagory.css'
import catagory from "../Catagory/Catagory.jsx";
import Catagory from "../Catagory/Catagory.jsx";

const DisplayCatagory = ({selectedCatagory,setSelectedCatagory,  catagories}) => {
    return (
        <div className="row g-3" style={{width:'100%' , margin:0}}>
            {catagories.map(catagory =>(
                <div key={catagory.catagoryId} className="col-md-3 col-sm-6" style={{padding:'0 10px'}}>
                    <Catagory
                      catagoryName={catagory.name}
                       imgUrl={catagory.imgUrl}
                      numberOfItems={catagory.items}
                      bgColor={catagory.bgColor}
                      isSelected={selectedCatagory===catagory.catagoryId}
                      onClick={()=>setSelectedCatagory(catagory.catagoryId)}

                    />

                </div>

            ))}
        </div>
    )
}
export default DisplayCatagory
