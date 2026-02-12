import axios from 'axios';
export const addCatagory=async(catagory)=>{
    return await axios.post('http://localhost:9090/api/v1.0/admin/catagories',catagory,{headers:{'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}
export const deleteCatagory=async(catagoryId)=>{
    return await axios.delete(`http://localhost:9090/api/v1.0/admin/catagories/${catagoryId}`,{headers:{'Authorization': `Bearer ${localStorage.getItem('token')}`}});

}
export const fetchCatagory = async () => {
    const token = localStorage.getItem("token");
    console.log("Fetching categories with token:", token);
    return await axios.get("http://localhost:9090/api/v1.0/catagories", {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        },
    });
};