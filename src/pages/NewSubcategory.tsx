// import React from "react";
import Sidebar from "../components/constants/Sidebar";
import SubcategoryForm from "../components/subcategoriesForm";

const NewSubcategory = () => {
  return (
    <div className="admin-shell flex">
      <Sidebar />
      <div className="admin-content">
        <SubcategoryForm />
      </div>
    </div>
  );
};

export default NewSubcategory;
