import { useContext, useEffect, useState } from "react";
import { SketchPicker } from "react-color";
import { assets } from "../../assets/assets.js";
import toast from "react-hot-toast";
import { AppContext } from "../../context/AppContext.jsx";
import { addCatagory } from "../../service/CatagoryService.js";
import './catagoryForm.css';

const CatagoryForm = () => {
    const { catagories, setCatagories } = useContext(AppContext);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name: "",
        description: "",
        bgColor: "#2da"
    });

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        if (!image) {
            toast.error("Please select an image for the category.");
            return;
        }

        setLoading(true);

        const formData = new FormData();
        formData.append("catagory", JSON.stringify(data));
        formData.append("file", image);

        try {
            const response = await addCatagory(formData);
            if (response.status === 201) {
                setCatagories([...catagories, response.data]);
                toast.success("Category added successfully.");
                setData({
                    name: "",
                    description: "",
                    bgColor: "#2da"
                });
                setImage(false);
            }
        } catch (error) {
            toast.error("Error adding category.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-2 mt-3">
            <div className="row">
                <div className="card col-md-12 form-container shadow-sm">
                    <div className="card-body">
                        <form onSubmit={onSubmitHandler}>
                            <div className="mb-4 text-center">
                                <label htmlFor="image" className="form-label cursor-pointer">
                                    <img
                                        src={image ? URL.createObjectURL(image) : assets.upload}
                                        alt="Upload"
                                        width={64}
                                        height={64}
                                        className="rounded-circle border"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </label>
                                <input
                                    type="file"
                                    name="image"
                                    id="image"
                                    className="form-control"
                                    hidden
                                    onChange={(e) => setImage(e.target.files[0])}
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    className="form-control"
                                    placeholder="Category Name"
                                    onChange={onChangeHandler}
                                    value={data.name}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="description" className="form-label">Description</label>
                                <textarea
                                    rows="4"
                                    className="form-control"
                                    id="description"
                                    name="description"
                                    placeholder="Write category description here"
                                    onChange={onChangeHandler}
                                    value={data.description}
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label mb-2">Background Color</label>
                                <div className="color-picker-wrapper">
                                    <SketchPicker
                                        color={data.bgColor}
                                        onChange={(color) =>
                                            setData((prev) => ({
                                                ...prev,
                                                bgColor: color.hex
                                            }))
                                        }
                                        width="25%"
                                        height="25%"
                                    />
                                </div>
                            </div>


                            <div className="mb-3">
                                <div
                                    style={{
                                        height: '40px',
                                        backgroundColor: data.bgColor,
                                        border: '1px solid #ccc',
                                        borderRadius: '6px'
                                    }}
                                ></div>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-success w-100"
                                disabled={loading}
                            >
                                {loading ? "Adding..." : "Add Category"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CatagoryForm;
