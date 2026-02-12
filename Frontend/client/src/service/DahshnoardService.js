import axios from 'axios'

export const fetchDashboard=async()=>{
     return await axios.get("http://localhost:9090/api/v1.0/dashboard",{
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
}