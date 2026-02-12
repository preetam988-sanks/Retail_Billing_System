import React, {useEffect, useState} from 'react'
import {fetchDashboard} from "../../service/DahshnoardService.js";
import toast from "react-hot-toast";
import './Dashboard.css'

const DashBoard = () => {
    const[data,setData]=useState(null);
    const[loading,setLoading]=useState(true);
    useEffect(()=>{
        const loadData=async()=>{
               try{
                   const response=await fetchDashboard();
                   setData(response.data);
               }
               catch(error){
                   console.log(error);
                   toast.error("Unable to view Data");
               }finally
               {
                   setLoading(false);
               }
        }
        loadData();
    },[])
    if(loading){
        return <div className="loading">Loading Dashboard</div>;
    }
    if(!data){
        return <div className="error">Failed To load the Dashboard...</div>
    }
    return (
        <div className="dashboard-wrapper">
            <div className="dashboard-container">
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon">
                            <i className="bi bi-currency-rupee">
                            </i>
                        </div>
                        <div className="stat-content">
                            <h3>Today's Sales</h3>
                            <p>₹{data.todaySales.toFixed(2)}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">
                            <i className="bi bi-cart-fill"></i>
                        </div>
                        <div className="stat-content">
                            <h3>
                                Today's Orders
                            </h3>
                            <p>{data.todayOrderCount}</p>
                        </div>
                    </div>
                </div>
                <div className="recent-orders-card">
                    <h3 className="recent-orders-title">
                        <i className="bi bi-clock-history"></i>
                        Recent Orders
                    </h3>
                    <div className="orders-table-container">
                        <table className="orders-table">
                            <thead className="orders-table-head">
                            <tr>
                                <th>Order Id</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Payment</th>
                                <th>Status</th>
                                <th>Time</th>
                            </tr>
                            </thead>
                            <tbody>
                            {data.recentOrders.map((order)=>(
                                <tr key={order.orderId}>
                                    <td>{order.orderId.substring(0,8)}...</td>
                                    <td>{order.customerName}</td>
                                    <td>₹{order.grandTotal.toFixed(2)}</td>
                                    <td>
                                        <span className={`payment-method ${order.paymentMethod.toLowerCase()}`}>
                                            {order.paymentMethod}
                                        </span>
                                    </td>
                                    <td><span className={`status-badge ${order.paymentDetails.status.toLocaleLowerCase()}`}>
                                        {order.paymentDetails.status}
                                    </span>
                                    </td>
                                    <td>
                                        {new Date(order.createdAt).toLocaleDateString([],{
                                            hour: '2-digit',
                                            minute:'2-digit',
                                        })}
                                    </td>

                                </tr>
                                )
                            )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default DashBoard
