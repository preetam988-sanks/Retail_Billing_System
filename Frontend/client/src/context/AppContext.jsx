import { createContext, useEffect, useState } from "react";
import { fetchCatagory } from "../service/CatagoryService.js";
import { fetchItem } from "../service/ItemService.js";


export const AppContext = createContext(null);

export const AppContextProvider = (props) => {
    const [catagories, setCatagories] = useState([]);
    const [itemsData, setItemsData] = useState([]);
    const[cartItem, setCartItem] = useState([]);
    const [auth,setAuth] = useState({
        token: localStorage.getItem("token") || null,
        role: localStorage.getItem("role") || null,
    });
    const removeFromCart=(itemId)=>{
         setCartItem(cartItem.filter(item=>item.itemId !== item.id));
    }
    const updateCart=(itemName,newQuantity)=>{
     setCartItem(cartItem.map(item=>item.itemId === item.id ? {...item,quantity:newQuantity}:item));

    }
     const addToCart= (item)=>{
         const existingItems=cartItem.find(cartItem => cartItem.name === item.name);
         if(existingItems){
             setCartItem(cartItem.map(cartItem=>cartItem.name===item.name?{...cartItem,quantity:cartItem.quantity+1}:cartItem.quantity+1));
         }else{
             setCartItem([...cartItem,{...item,quantity:1}]);
         }

     }

    useEffect(() => {
        async function loadData() {
            if(localStorage.getItem("token") && localStorage.getItem("role") ){
                setAuthData(
                    localStorage.getItem("token"),
                    localStorage.getItem("role")
                )
            }

            if (!auth.token) return;
            try {
                const response = await fetchCatagory();
                const itemsResponse = await fetchItem();
                setCatagories(response.data);
                setItemsData(itemsResponse.data);
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            }
        }
        loadData();
    }, [auth.token]);

    const setAuthData = (token, role) => {
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);
        setAuth({ token, role });
    };
    const clearCart=()=>{
        setCartItem([]);
    }

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setAuth({ token: null, role: null });
    };

    const contextValue = {
        catagories,
        setCatagories,
        auth,
        setAuthData,
        logout,
        itemsData,
        setItemsData,
        addToCart,
        cartItem,
        updateCart,
        removeFromCart,
        clearCart
    };

    return (
        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>
    );
};
