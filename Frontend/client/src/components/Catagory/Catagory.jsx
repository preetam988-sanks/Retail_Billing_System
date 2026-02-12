import React from 'react';
import './Catagory.css';

const Catagory = ({ catagoryName, imgUrl, numberOfItems, bgColor,isSelected,onClick }) => {
    return (
        <div
            className="d-flex align-items-center p-3 rounded-gap-1 position-relative catagory-hover"
            style={{ backgroundColor: bgColor, cursor: 'pointer' }}
            onClick={onClick}
        >
            <div style={{ marginRight: '15px' }}>
                <img src={imgUrl} alt={catagoryName} className="catagory-image" />
            </div>
            <div>
                <h6 className="text-white mb-0">{catagoryName}</h6>
                <p className="text-white mb-0">{numberOfItems} items</p>
            </div>
            {isSelected && <div className="active-catagory"></div>}
        </div>
    );
};

export default Catagory;
