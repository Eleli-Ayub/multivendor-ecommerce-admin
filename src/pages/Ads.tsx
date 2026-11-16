import Sidebar from "../components/constants/Sidebar";
import Products from "../components/Ads";
import { useEffect } from "react";
const admin = localStorage.getItem("admin");

const ProductsPage = () => {
  useEffect(() => {}, [admin]);
  return (
    <div className="admin-shell flex">
      <Sidebar />
      <div className="admin-content">
        <Products />
      </div>
    </div>
  );
};

export default ProductsPage;
