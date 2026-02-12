import React, {useEffect, useState} from 'react'
import'./ManageUsers.css'
import UserForm from "../../components/userForm/UserForm.jsx";
import UserList from "../../components/UserList/UserList.jsx";
import toast from "react-hot-toast";
import {getUser} from "../../service/UserService.js";

const ManageUsers = () => {
    const [users,setUsers] = useState([]);
    const[loading,setLoading] = useState(false);

    useEffect(()=>{
         async function loadUsers(){
                try{
                 setLoading(true);
                const response= await getUser();
                setUsers(response.data);
             }
             catch(error){
                 console.log(error);
                 toast.error("Unable to load users.");
             }
             finally{
                 setLoading(false);
             }
         }
         loadUsers();
    },[])
    return (
        <div className="users-container text-light">
            <div className="left-column">
               <UserForm setUsers={setUsers}/>
            </div>
            <div className="right-column">
               <UserList users={users} setUsers={setUsers}/>
            </div>
        </div>

    )
}
export default ManageUsers
