import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext.jsx";
import './catagoryList.css';
import { deleteCatagory } from "../../service/CatagoryService.js";
import toast from "react-hot-toast";

const CatagoryList = () => {
    const { catagories, setCatagories } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCatagories = catagories.filter((catagory) =>
        catagory.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const deleteByCatagoryId = async (catagoryId) => {
        try {
            const response = await deleteCatagory(catagoryId);
            if (response.status === 204) {
                setCatagories(prev =>
                    prev.filter(c => c.catagoryId !== catagoryId)
                );
                toast.success('Category deleted successfully.');
            } else {
                toast.error('Unable to delete the category.');
            }
        } catch (error) {
            console.log(error);
            toast.error('An error occurred while deleting.');
        }
    };


    return (
        <div className="category-list-container" style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
            <div className="row pe-2">
                <div className="input-group mb-3">
                    <input
                        type="text"
                        name="keyword"
                        id="KeyWord"
                        placeholder="Search By Keyword"
                        className="form-control"
                        onChange={(e) => setSearchTerm(e.target.value)}
                        value={searchTerm}
                    />
                    <span className="input-group-text bg-warning">
                        <i className="bi bi-search"></i>
                    </span>
                </div>
            </div>
            <div className="row g-3 pe-2">
                {filteredCatagories.map((catagory, index) => (
                    <div key={index} className="col-12">
                        <div className="card p-3 border-0 shadow" style={{ backgroundColor: catagory.bgColor }}>
                            <div className="d-flex align-items-center">
                                <div className="me-3">
                                    <img src={catagory.imgUrl} alt={catagory.name} className="catagory-image" />
                                </div>
                                <div className="flex-grow-1">
                                    <h5 className="mb-1 text-white">{catagory.name}</h5>
                                    <p className="mb-0 text-white">{catagory.items} items</p>
                                </div>
                                <div>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteByCatagoryId(catagory.catagoryId)}
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CatagoryList;
