import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import MenuBar from "./components/Menubar/menuBar.jsx";
import DashBoard from "./pages/DashBoard/DashBoard.jsx";
import ManageCatagory from "./pages/ManageCategory/ManageCatagory.jsx";
import ManageItems from "./pages/ManageItems/ManageItems.jsx";
import Explore from "./pages/Explore/Explore.jsx";
import ManageUsers from "./pages/ManageUsers/ManageUsers.jsx";
import OrderHistory from "./pages/OrderHistory/OrderHistory.jsx";
import Login from "./pages/login/login.jsx";
import { Toaster } from "react-hot-toast";

const App = () => {
    const location = useLocation();

    return (
        <div>
            {/* Hide MenuBar on login page */}
            {location.pathname !== "/login" && <MenuBar />}
            <Toaster />

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashBoard />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/orders" element={<OrderHistory />} />
                <Route path="/category" element={<ManageCatagory />} />
                <Route path="/items" element={<ManageItems />} />
                <Route path="/users" element={<ManageUsers />} />
            </Routes>
        </div>
    );
};

export default App;
