// import React from "react";
import Sidebar from "../components/constants/Sidebar";
import Categories from "../components/Categories";

const CategoriesPage = () => {
  return (
    <div className="admin-shell flex">
      <Sidebar />
      <div className="admin-content">
        <Categories />
      </div>
    </div>
  );
};

export default CategoriesPage;
