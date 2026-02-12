import React, { useContext, useEffect, useState } from 'react';
import { assets } from "../../assets/assets.js";
import { AppContext } from "../../context/AppContext.jsx";
import { addItem } from "../../service/ItemService.js";
import { toast } from "react-hot-toast";

const ItemForm = () => {
    const { catagories } = useContext(AppContext);
    const [formData, setFormData] = useState({
        name: '',
        catagoryId: '',
        price: '',
        description: '',
    });

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        console.log("Fetched categories:", catagories);
    }, [catagories]);

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const onImageChange = (e) => {
        const file = e.target.files[0];
        if (file) setImage(file);
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                name: formData.name,
                price: formData.price,
                description: formData.description,
                catagoryId: formData.catagoryId,
            };

            const form = new FormData();
            form.append("item", JSON.stringify(payload));
            if (image) form.append("file", image);

            console.log("Submitting to backend:", payload);
            const response = await addItem(form);

            if (response.status === 201) {
                toast.success("Item added successfully!");
                setFormData({
                    name: '',
                    catagoryId: '',
                    price: '',
                    description: ''
                });
                setImage(null);
            } else {
                toast.error("Unexpected error occurred.");
            }
        } catch (error) {
            console.error("Submission failed:", error?.response?.data || error);
            toast.error("Failed to add item.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="item-form-container" style={{ height: '100%', overflowY: 'auto', overflowX: 'hidden' }}>
            <div className="mx-2 mt-2">
                <div className="row">
                    <div className="card col-md-8 form-container">
                        <div className="card-body">
                            <form onSubmit={onSubmitHandler} encType="multipart/form-data">
                                <div className="mb-3">
                                    <label htmlFor="image" className="form-label d-block">
                                        <img
                                            src={image ? URL.createObjectURL(image) : assets.upload}
                                            alt="preview"
                                            width={48}
                                            height={48}
                                            style={{ cursor: 'pointer' }}
                                        />
                                    </label>
                                    <input
                                        type="file"
                                        name="image"
                                        id="image"
                                        className="form-control"
                                        onChange={onImageChange}
                                        hidden
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        placeholder="Item Name"
                                        onChange={onChangeHandler}
                                        value={formData.name}
                                        required
                                    />
                                </div>

                                <div className="mb-3">


                                    <label htmlFor="catagoryId" className="form-label">Category</label>

                                    <select
                                        name="catagoryId"
                                        className="form-control"
                                        onChange={onChangeHandler}
                                        value={formData.catagoryId}
                                        required
                                    >
                                        <option value="">---Select Category----</option>
                                        {catagories.map((catagory, index) => (
                                            <option key={index} value={catagory.catagoryId}>
                                                {catagory.name}
                                            </option>
                                        ))}
                                    </select>

                                </div>

                                <div className="mb-3">
                                    <label htmlFor="price" className="form-label">Price</label>
                                    <input
                                        type="number"
                                        name="price"
                                        className="form-control"
                                        placeholder="₹200"
                                        onChange={onChangeHandler}
                                        value={formData.price}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="description" className="form-label">Description</label>
                                    <textarea
                                        rows="5"
                                        className="form-control"
                                        name="description"
                                        placeholder="Write content here"
                                        onChange={onChangeHandler}
                                        value={formData.description}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {loading ? "Saving..." : "Save"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemForm;
